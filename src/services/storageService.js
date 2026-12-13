import { INITIAL_QUESTIONS } from '../data/initialQuestionBank';

const KEYS = {
  THEME: 'plh_theme',
  COMPLETED_CHAPTERS: 'plh_completed_chapters',
  BOOKMARKS: 'plh_bookmarks',
  NOTES: 'plh_notes',
  QUESTIONS: 'plh_questions',
  QUESTION_STATS: 'plh_question_stats',
  SESSIONS: 'plh_sessions',
  IMPORTED_FILES: 'plh_imported_files',
  CHAT_HISTORY: 'plh_ai_chat_history',
  SETTINGS: 'plh_settings'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Gagal menyimpan ke localStorage:', err);
  }
}

export const StorageService = {
  getTheme() {
    return localStorage.getItem(KEYS.THEME) || 'light';
  },
  setTheme(theme) {
    localStorage.setItem(KEYS.THEME, theme);
  },

  getCompletedChapters() {
    return readJSON(KEYS.COMPLETED_CHAPTERS, []);
  },
  toggleChapterComplete(chapterId) {
    const current = this.getCompletedChapters();
    const updated = current.includes(chapterId)
      ? current.filter((id) => id !== chapterId)
      : [...current, chapterId];
    writeJSON(KEYS.COMPLETED_CHAPTERS, updated);
    return updated;
  },

  getBookmarks() {
    return readJSON(KEYS.BOOKMARKS, []);
  },
  toggleBookmark(chapterId) {
    const current = this.getBookmarks();
    const updated = current.includes(chapterId)
      ? current.filter((id) => id !== chapterId)
      : [...current, chapterId];
    writeJSON(KEYS.BOOKMARKS, updated);
    return updated;
  },

  getNotes() {
    return readJSON(KEYS.NOTES, {});
  },
  saveNote(chapterId, text) {
    const notes = this.getNotes();
    notes[chapterId] = text;
    writeJSON(KEYS.NOTES, notes);
    return notes;
  },

  getQuestions() {
    const stored = readJSON(KEYS.QUESTIONS, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      writeJSON(KEYS.QUESTIONS, INITIAL_QUESTIONS);
      return INITIAL_QUESTIONS;
    }
    return stored;
  },
  saveQuestions(questions) {
    writeJSON(KEYS.QUESTIONS, questions);
    return questions;
  },

  getQuestionStats() {
    return readJSON(KEYS.QUESTION_STATS, {});
  },
  recordQuestionAttempt(questionId, isCorrect, errorType = null) {
    const stats = this.getQuestionStats();
    const prev = stats[questionId] || {
      attempts: 0,
      correctCount: 0,
      wrongCount: 0,
      favorite: false,
      needsRepeat: false,
      everWrong: false,
      lastErrorType: null,
      history: []
    };
    const next = {
      ...prev,
      attempts: prev.attempts + 1,
      correctCount: prev.correctCount + (isCorrect ? 1 : 0),
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      everWrong: prev.everWrong || !isCorrect,
      needsRepeat: !isCorrect,
      lastErrorType: isCorrect ? prev.lastErrorType : errorType || 'Kesalahan Konsep / Perhitungan',
      lastAttemptAt: new Date().toISOString(),
      history: [...prev.history, { at: new Date().toISOString(), correct: isCorrect }]
    };
    stats[questionId] = next;
    writeJSON(KEYS.QUESTION_STATS, stats);
    return stats;
  },
  toggleQuestionFavorite(questionId) {
    const stats = this.getQuestionStats();
    const prev = stats[questionId] || { attempts: 0, correctCount: 0, wrongCount: 0, history: [] };
    stats[questionId] = { ...prev, favorite: !prev.favorite };
    writeJSON(KEYS.QUESTION_STATS, stats);
    return stats;
  },
  updateQuestionErrorType(questionId, errorType) {
    const stats = this.getQuestionStats();
    if (!stats[questionId]) return stats;
    stats[questionId].lastErrorType = errorType;
    writeJSON(KEYS.QUESTION_STATS, stats);
    return stats;
  },

  getSessions() {
    return readJSON(KEYS.SESSIONS, []);
  },
  addSession(session) {
    const sessions = this.getSessions();
    const updated = [{ id: 'ses-' + Date.now(), createdAt: new Date().toISOString(), ...session }, ...sessions];
    writeJSON(KEYS.SESSIONS, updated);
    return updated;
  },

  getImportedFiles() {
    return readJSON(KEYS.IMPORTED_FILES, []);
  },
  saveImportedFiles(filesList) {
    writeJSON(KEYS.IMPORTED_FILES, filesList);
    return filesList;
  },

  getChatHistory() {
    return readJSON(KEYS.CHAT_HISTORY, []);
  },
  saveChatHistory(messages) {
    writeJSON(KEYS.CHAT_HISTORY, messages);
    return messages;
  },

  getSettings() {
    return readJSON(KEYS.SETTINGS, {
      googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
      googleApiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
      aiProxyUrl: import.meta.env.VITE_AI_BACKEND_PROXY_URL || '',
      firebaseConfigJson: ''
    });
  },
  saveSettings(settings) {
    writeJSON(KEYS.SETTINGS, settings);
    return settings;
  },

  exportSafeBackup() {
    // Strip any session secrets before exporting JSON backup
    return {
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
      completedChapters: this.getCompletedChapters(),
      bookmarks: this.getBookmarks(),
      notes: this.getNotes(),
      questions: this.getQuestions(),
      questionStats: this.getQuestionStats(),
      sessions: this.getSessions(),
      importedFiles: this.getImportedFiles()
    };
  },

  importBackup(data) {
    if (!data || typeof data !== 'object') throw new Error('Format JSON backup tidak valid.');
    if (Array.isArray(data.completedChapters)) writeJSON(KEYS.COMPLETED_CHAPTERS, data.completedChapters);
    if (Array.isArray(data.bookmarks)) writeJSON(KEYS.BOOKMARKS, data.bookmarks);
    if (data.notes && typeof data.notes === 'object') writeJSON(KEYS.NOTES, data.notes);
    if (Array.isArray(data.questions)) writeJSON(KEYS.QUESTIONS, data.questions);
    if (data.questionStats && typeof data.questionStats === 'object') writeJSON(KEYS.QUESTION_STATS, data.questionStats);
    if (Array.isArray(data.sessions)) writeJSON(KEYS.SESSIONS, data.sessions);
    if (Array.isArray(data.importedFiles)) writeJSON(KEYS.IMPORTED_FILES, data.importedFiles);
  }
};
