import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

export const CloudSyncService = {
  getFirebaseConfig(customJson = '') {
    if (customJson && customJson.trim()) {
      return JSON.parse(customJson);
    }
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!apiKey) return null;
    return {
      apiKey,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    };
  },

  init(customJson = '') {
    const cfg = this.getFirebaseConfig(customJson);
    if (!cfg || !cfg.apiKey) {
      throw new Error('Konfigurasi Firebase belum tersedia. Isi melalui .env.local atau Settings.');
    }
    const app = getApps().length > 0 ? getApps()[0] : initializeApp(cfg);
    return { auth: getAuth(app), db: getFirestore(app) };
  },

  async signInWithGoogle(customJson = '') {
    const { auth } = this.init(customJson);
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  },

  async logout(customJson = '') {
    const { auth } = this.init(customJson);
    await signOut(auth);
  },

  async pushBackupToCloud(uid, payload, customJson = '') {
    const { db } = this.init(customJson);
    await setDoc(doc(db, 'probability_hub_users', uid), {
      ...payload,
      syncedAt: new Date().toISOString()
    });
  },

  async pullBackupFromCloud(uid, customJson = '') {
    const { db } = this.init(customJson);
    const snap = await getDoc(doc(db, 'probability_hub_users', uid));
    return snap.exists() ? snap.data() : null;
  }
};
