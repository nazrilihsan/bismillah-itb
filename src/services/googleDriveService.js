const TOKEN_SESSION_KEY = 'plh_gdrive_access_token';
const SCOPES = 'https://www.googleapis.com/auth/drive.readonly https://www.googleapis.com/auth/drive.file';

export const GoogleDriveService = {
  getAccessToken() {
    return sessionStorage.getItem(TOKEN_SESSION_KEY) || '';
  },

  isConnected() {
    return Boolean(this.getAccessToken());
  },

  connect(clientId) {
    return new Promise((resolve, reject) => {
      if (!clientId) {
        reject(new Error('Google OAuth Client ID belum diisi. Konfigurasikan di halaman Settings atau file .env.local.'));
        return;
      }
      if (!window.google || !window.google.accounts || !window.google.accounts.oauth2) {
        reject(new Error('Google Identity Services SDK belum termuat. Periksa koneksi internet Anda.'));
        return;
      }
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: SCOPES,
        callback: (response) => {
          if (response.error) {
            reject(new Error(`OAuth Error: ${response.error}`));
            return;
          }
          sessionStorage.setItem(TOKEN_SESSION_KEY, response.access_token);
          resolve(response.access_token);
        }
      });
      tokenClient.requestAccessToken({ prompt: 'consent' });
    });
  },

  disconnect() {
    const token = this.getAccessToken();
    if (token && window.google?.accounts?.oauth2) {
      window.google.accounts.oauth2.revoke(token, () => {});
    }
    sessionStorage.removeItem(TOKEN_SESSION_KEY);
  },

  async listFiles(folderId = 'root') {
    const token = this.getAccessToken();
    if (!token) throw new Error('Belum terhubung ke Google Drive.');
    const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
    const fields = encodeURIComponent('files(id, name, mimeType, size, modifiedTime)');
    const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=50`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) {
      if (res.status === 401) this.disconnect();
      throw new Error(`Gagal memuat file Google Drive (HTTP ${res.status}).`);
    }
    const data = await res.json();
    return data.files || [];
  },

  async downloadFileAsBlob(fileMeta) {
    const token = this.getAccessToken();
    if (!token) throw new Error('Token OAuth tidak aktif.');
    let url = `https://www.googleapis.com/drive/v3/files/${fileMeta.id}?alt=media`;
    let fileName = fileMeta.name;

    // Handle Google Docs / Sheets native export
    if (fileMeta.mimeType === 'application/vnd.google-apps.document') {
      url = `https://www.googleapis.com/drive/v3/files/${fileMeta.id}/export?mimeType=application/vnd.openxmlformats-officedocument.wordprocessingml.document`;
      fileName = `${fileMeta.name}.docx`;
    } else if (fileMeta.mimeType === 'application/vnd.google-apps.spreadsheet') {
      url = `https://www.googleapis.com/drive/v3/files/${fileMeta.id}/export?mimeType=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
      fileName = `${fileMeta.name}.xlsx`;
    }

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error(`Gagal mengunduh file ${fileMeta.name} (HTTP ${res.status}).`);
    const blob = await res.blob();
    return new File([blob], fileName, { type: blob.type });
  }
};
