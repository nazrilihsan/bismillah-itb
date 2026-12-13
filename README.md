# PROBABILITY LEARNING HUB

Platform pembelajaran matematika interaktif khusus materi **Peluang** berbasis **React 18 + Vite + Tailwind CSS + KaTeX**.

## Fitur Utama

1. **Dashboard & Learning Roadmap**: Jalur belajar sistematis 12 bab dari nol hingga penalaran HOTS dengan pelacakan progres aktual.
2. **Buku Materi Digital Interaktif (`src/data/curriculumData.js`)**: Setiap bab memuat tujuan pembelajaran, prasyarat dari nol, penjelasan konseptual, analogi kehidupan sehari-hari, penurunan rumus dengan KaTeX, contoh soal 3 tingkat (Sederhana, Menengah, Lanjut), kesalahan umum, rangkuman, serta catatan pribadi.
3. **Laboratorium Simulasi Visualisasi (`src/components/InteractiveLab.jsx`)**:
   - Simulasi Pelemparan Koin (1–4 koin, perbandingan peluang teoretis vs frekuensi relatif empiris).
   - Simulasi Pelemparan Dadu 6 Sisi (1–2 dadu dengan grafik distribusi).
   - Simulasi Pengambilan Bola dari Kotak (*Dengan Pengembalian* vs *Tanpa Pengembalian*).
   - Diagram Pohon Peluang interaktif dengan verifikasi total probabilitas daun $= 1$.
4. **Question Bank, Practice Mode, Exam Mode & Review Mode**:
   - Bank soal terverifikasi dengan pembahasan 7 langkah.
   - Mode Latihan dengan petunjuk konsep tanpa membocorkan jawaban.
   - Mode Ujian dengan timer hitung mundur dan pengumpulan otomatis.
5. **Integrasi Google Drive OAuth 2.0 & Multi-Format Parser (`src/services/googleDriveService.js`, `src/services/soalParserEngine.js`)**:
   - Mendukung impor file `.pdf` (PDF.js), `.docx` (Mammoth), `.xlsx`/`.csv` (SheetJS), `.png`/`.jpg` (Tesseract OCR), dan `.txt` melalui *Import Review Workspace* sebelum masuk ke bank soal.
6. **AI Math Tutor (`src/services/aiTutorService.js`)**:
   - Mendukung *Hint Mode*, *Guided Mode*, dan *Full Explanation* melalui backend proxy yang aman maupun kunci sesi Gemini API.
7. **Evaluation, Mastery System & Cloud Sync (`src/services/analyticsEngine.js`, `src/services/cloudSyncService.js`)**:
   - Sistem penguasaan multi-faktor (bukan berdasarkan satu kali latihan), pelacakan kesalahan, ekspor laporan CSV, backup JSON, serta sinkronisasi Firebase Firestore.

---

## Struktur Folder Proyek

```text
probability-learning-hub/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── .env.example
├── .gitignore
├── README.md
├── public/
│   └── _redirects
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components/
    │   ├── MathText.jsx
    │   └── InteractiveLab.jsx
    ├── data/
    │   ├── curriculumData.js
    │   └── initialQuestionBank.js
    └── services/
        ├── storageService.js
        ├── mathVerificationEngine.js
        ├── soalParserEngine.js
        ├── googleDriveService.js
        ├── aiTutorService.js
        ├── analyticsEngine.js
        └── cloudSyncService.js
```

---

## Cara Menjalankan Proyek di Lokal

1. **Ekstrak arsip ZIP** dan masuk ke direktori proyek:
   ```bash
   cd probability-learning-hub
   ```
2. **Instal seluruh dependensi**:
   ```bash
   npm install
   ```
3. **Siapkan konfigurasi environment**:
   ```bash
   cp .env.example .env.local
   ```
   *(Opsional)* Isi variabel `VITE_GOOGLE_CLIENT_ID`, `VITE_AI_BACKEND_PROXY_URL`, atau konfigurasi `VITE_FIREBASE_*` di `.env.local` (atau langsung melalui halaman **Settings & Audit** di dalam aplikasi).
4. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` di browser Anda.

---

## Cara Build & Deploy ke Hosting Eksternal (Vercel / Netlify / VPS)

1. Jalankan perintah build produksi:
   ```bash
   npm run build
   ```
   Hasil kompilasi siap pakai akan berada di folder `dist/`.
2. **Deploy ke Vercel**:
   - Hubungkan repositori proyek ke Vercel; konfigurasi routing SPA sudah disiapkan pada `vercel.json`.
3. **Deploy ke Netlify**:
   - Unggah folder `dist/` atau hubungkan Git; rule fallback SPA sudah disiapkan pada `public/_redirects`.
4. **Penting untuk Keamanan Produksi**:
   - Daftarkan domain hosting produksi Anda pada **Authorized JavaScript Origins** di Google Cloud Console jika menggunakan fitur *Connect Google Drive*.
   - Gunakan `VITE_AI_BACKEND_PROXY_URL` agar kunci API Gemini tersimpan di server backend Anda dan tidak terekspos di sisi klien.
