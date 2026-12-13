const GEMINI_SESSION_KEY = 'plh_gemini_session_key';

export const AITutorService = {
  getSessionApiKey() {
    return sessionStorage.getItem(GEMINI_SESSION_KEY) || import.meta.env.VITE_GEMINI_API_KEY || '';
  },
  setSessionApiKey(key) {
    if (key) sessionStorage.setItem(GEMINI_SESSION_KEY, key.trim());
    else sessionStorage.removeItem(GEMINI_SESSION_KEY);
  },

  buildSystemPrompt({ mode, activeChapter, activeQuestion, learnerSummary }) {
    const modeInstructions = {
      hint: 'MODE PETUNJUK (HINT MODE): Berikan petunjuk konseptual Socratic secara bertahap. DILARANG membocorkan jawaban akhir atau angka final secara langsung.',
      guided: 'MODE TERBIMBING (GUIDED MODE): Bimbing siswa langkah demi langkah. Jelaskan satu tahap logis lalu ajukan pertanyaan kecil untuk memancing pemahaman siswa.',
      full: 'MODE PEMBAHASAN LENGKAP (FULL EXPLANATION): Berikan pembahasan 6 tahap: (1) Diketahui, (2) Ditanyakan, (3) Konsep Relevan, (4) Strategi Penyelesaian, (5) Langkah Perhitungan Matematis dengan LaTeX ($...$ / $$...$$), (6) Verifikasi Hasil Akhir.'
    };

    return [
      'Anda adalah AI Math Tutor profesional khusus materi Matematika: Peluang berbahasa Indonesia.',
      'Utamakan pemahaman konsep dari nol, analogi kehidupan sehari-hari, dan ketepatan perhitungan matematis. Gunakan notasi LaTeX ($...$ atau $$...$$).',
      modeInstructions[mode] || modeInstructions.guided,
      activeChapter ? `Bab yang sedang dipelajari siswa: Bab ${activeChapter.number} - ${activeChapter.title}.` : '',
      activeQuestion
        ? `Soal yang sedang dibuka siswa: "${activeQuestion.question}" | Pilihan: ${activeQuestion.options.join(' ; ')}`
        : '',
      learnerSummary
        ? `Data progres aktual siswa: ${learnerSummary}`
        : 'Siswa belum memiliki riwayat latihan tersimpan.'
    ]
      .filter(Boolean)
      .join('\n');
  },

  async sendMessage({ prompt, history = [], mode = 'guided', activeChapter = null, activeQuestion = null, learnerSummary = '', proxyUrl = '' }) {
    const cleanProxy = (proxyUrl || import.meta.env.VITE_AI_BACKEND_PROXY_URL || '').trim();
    const sessionKey = this.getSessionApiKey();

    if (!cleanProxy && !sessionKey) {
      throw new Error(
        'AI Tutor belum dikonfigurasi. Masukkan URL Backend Proxy (direkomendasikan) atau Gemini API Key sesi di panel konfigurasi AI Tutor.'
      );
    }

    const systemInstruction = this.buildSystemPrompt({ mode, activeChapter, activeQuestion, learnerSummary });

    // Option 1: Secure Backend Proxy (Recommended for Production)
    if (cleanProxy) {
      const res = await fetch(cleanProxy, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemInstruction, prompt, history })
      });
      if (!res.ok) throw new Error(`Backend Proxy AI merespons dengan error HTTP ${res.status}.`);
      const data = await res.json();
      return data.reply || data.text || 'Respons kosong dari backend proxy.';
    }

    // Option 2: Direct Gemini API via Session Key (Development / Personal Use)
    const contents = [
      ...history.slice(-8).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      { role: 'user', parts: [{ text: prompt }] }
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(sessionKey)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: { temperature: 0.3 }
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Gemini API Error (${res.status}): ${errBody.slice(0, 180)}`);
    }

    const json = await res.json();
    const reply = json?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n');
    if (!reply) throw new Error('Model tidak mengembalikan teks jawaban.');
    return reply;
  }
};
