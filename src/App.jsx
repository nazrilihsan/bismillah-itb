import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  BookOpen,
  Database,
  HardDrive,
  Target,
  Timer,
  Bot,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Bookmark,
  Star,
  AlertTriangle,
  Sparkles,
  Download,
  Upload,
  ShieldCheck
} from 'lucide-react';
import { CURRICULUM_CHAPTERS } from './data/curriculumData';
import { StorageService } from './services/storageService';
import { AnalyticsEngine } from './services/analyticsEngine';
import { MathVerificationEngine } from './services/mathVerificationEngine';
import { SoalParserEngine } from './services/soalParserEngine';
import { GoogleDriveService } from './services/googleDriveService';
import { AITutorService } from './services/aiTutorService';
import { CloudSyncService } from './services/cloudSyncService';
import MathText from './components/MathText';
import InteractiveLab from './components/InteractiveLab';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { to: '/materi', label: 'Materi Pembelajaran', icon: BookOpen },
  { to: '/question-bank', label: 'Question Bank', icon: Database },
  { to: '/google-drive', label: 'Google Drive Library', icon: HardDrive },
  { to: '/practice', label: 'Practice Center', icon: Target },
  { to: '/exam', label: 'Exam Center', icon: Timer },
  { to: '/ai-tutor', label: 'AI Tutor', icon: Bot },
  { to: '/analytics', label: 'Progress & Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings & Audit', icon: Settings }
];

function AppShell() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => StorageService.getTheme());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedChapters, setCompletedChapters] = useState(() => StorageService.getCompletedChapters());
  const [bookmarks, setBookmarks] = useState(() => StorageService.getBookmarks());
  const [notes, setNotes] = useState(() => StorageService.getNotes());
  const [questions, setQuestions] = useState(() => StorageService.getQuestions());
  const [questionStats, setQuestionStats] = useState(() => StorageService.getQuestionStats());
  const [sessions, setSessions] = useState(() => StorageService.getSessions());
  const [importedFiles, setImportedFiles] = useState(() => StorageService.getImportedFiles());
  const [settings, setSettings] = useState(() => StorageService.getSettings());

  // Cross-page contextual state for AI Tutor & Materi
  const [selectedChapterId, setSelectedChapterId] = useState('bab-01');
  const [tutorContextQuestion, setTutorContextQuestion] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    StorageService.setTheme(theme);
  }, [theme]);

  const overview = useMemo(
    () => AnalyticsEngine.computeOverview(questions, questionStats, completedChapters, sessions),
    [questions, questionStats, completedChapters, sessions]
  );

  const openTutorWithContext = (chapterId, questionObj = null) => {
    if (chapterId) setSelectedChapterId(chapterId);
    setTutorContextQuestion(questionObj);
    navigate('/ai-tutor');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shrink-0">
        <div className="flex items-center gap-2.5 px-2 py-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold">
            P
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight">PROBABILITY</div>
            <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">LEARNING HUB</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Topbar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
          <div className="font-extrabold text-sm">PROBABILITY LEARNING HUB</div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                      isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 dark:text-slate-300'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  overview={overview}
                  onOpenChapter={(id) => {
                    setSelectedChapterId(id);
                    navigate('/materi');
                  }}
                />
              }
            />
            <Route
              path="/roadmap"
              element={
                <RoadmapPage
                  chapterAnalytics={overview.chapterAnalytics}
                  onSelectChapter={(id) => {
                    setSelectedChapterId(id);
                    navigate('/materi');
                  }}
                />
              }
            />
            <Route
              path="/materi"
              element={
                <MateriPage
                  selectedChapterId={selectedChapterId}
                  setSelectedChapterId={setSelectedChapterId}
                  completedChapters={completedChapters}
                  onToggleComplete={(id) => setCompletedChapters(StorageService.toggleChapterComplete(id))}
                  bookmarks={bookmarks}
                  onToggleBookmark={(id) => setBookmarks(StorageService.toggleBookmark(id))}
                  notes={notes}
                  onSaveNote={(id, txt) => setNotes(StorageService.saveNote(id, txt))}
                  onAskTutor={(id) => openTutorWithContext(id, null)}
                />
              }
            />
            <Route
              path="/question-bank"
              element={
                <QuestionBankPage
                  questions={questions}
                  setQuestions={(next) => setQuestions(StorageService.saveQuestions(next))}
                  questionStats={questionStats}
                  onToggleFavorite={(id) => setQuestionStats(StorageService.toggleQuestionFavorite(id))}
                  onAskTutor={(q) => openTutorWithContext(q.chapterId, q)}
                />
              }
            />
            <Route
              path="/google-drive"
              element={
                <GoogleDrivePage
                  settings={settings}
                  questions={questions}
                  setQuestions={(next) => setQuestions(StorageService.saveQuestions(next))}
                  importedFiles={importedFiles}
                  setImportedFiles={(next) => setImportedFiles(StorageService.saveImportedFiles(next))}
                />
              }
            />
            <Route
              path="/practice"
              element={
                <PracticePage
                  questions={questions}
                  questionStats={questionStats}
                  onRecordAttempt={(qid, ok, err) =>
                    setQuestionStats(StorageService.recordQuestionAttempt(qid, ok, err))
                  }
                  onAddSession={(ses) => setSessions(StorageService.addSession(ses))}
                />
              }
            />
            <Route
              path="/exam"
              element={
                <ExamPage
                  questions={questions}
                  onRecordAttempt={(qid, ok, err) =>
                    setQuestionStats(StorageService.recordQuestionAttempt(qid, ok, err))
                  }
                  onAddSession={(ses) => setSessions(StorageService.addSession(ses))}
                />
              }
            />
            <Route
              path="/ai-tutor"
              element={
                <AITutorPage
                  settings={settings}
                  selectedChapterId={selectedChapterId}
                  tutorContextQuestion={tutorContextQuestion}
                  overview={overview}
                />
              }
            />
            <Route
              path="/analytics"
              element={
                <AnalyticsPage
                  overview={overview}
                  questions={questions}
                  questionStats={questionStats}
                  sessions={sessions}
                  onUpdateErrorType={(qid, et) =>
                    setQuestionStats(StorageService.updateQuestionErrorType(qid, et))
                  }
                />
              }
            />
            <Route
              path="/settings"
              element={
                <SettingsPage
                  settings={settings}
                  onSaveSettings={(next) => setSettings(StorageService.saveSettings(next))}
                  onRestoreBackup={(data) => {
                    StorageService.importBackup(data);
                    setCompletedChapters(StorageService.getCompletedChapters());
                    setBookmarks(StorageService.getBookmarks());
                    setNotes(StorageService.getNotes());
                    setQuestions(StorageService.getQuestions());
                    setQuestionStats(StorageService.getQuestionStats());
                    setSessions(StorageService.getSessions());
                  }}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

/* ================= PAGE 1: DASHBOARD ================= */
function DashboardPage({ overview, onOpenChapter }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Dashboard Pembelajaran Peluang</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Seluruh metrik dihitung langsung dari riwayat pengerjaan dan belajar aktual Anda.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500">Materi Selesai</div>
          <div className="text-2xl font-extrabold mt-1">
            {overview.completedChaptersCount} / {overview.totalChaptersCount}
          </div>
          <div className="text-xs text-indigo-600 mt-1">
            {Math.round((overview.completedChaptersCount / overview.totalChaptersCount) * 100)}% kurikulum
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500">Total Soal Dikerjakan</div>
          <div className="text-2xl font-extrabold mt-1">{overview.totalAttempts}</div>
          <div className="text-xs text-slate-500 mt-1">
            Benar: {overview.totalCorrect} · Salah: {overview.totalWrong}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500">Akurasi Keseluruhan</div>
          <div className="text-2xl font-extrabold mt-1 text-emerald-600">{overview.accuracy}%</div>
          <div className="text-xs text-slate-500 mt-1">Target mastery: ≥ 85%</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500">Subbab Dikuasai</div>
          <div className="text-2xl font-extrabold mt-1 text-indigo-600">{overview.masteredChapters.length}</div>
          <div className="text-xs text-amber-600 mt-1">Perlu pengulangan: {overview.weakChapters.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base">Rekomendasi Belajar Cerdas (Smart Review)</h2>
          {overview.recommendations.slice(0, 4).map((rec, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60"
            >
              <div>
                <span
                  className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded mb-1 ${
                    rec.priority === 'Tinggi'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                      : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                  }`}
                >
                  Prioritas {rec.priority}
                </span>
                <div className="text-sm font-semibold">{rec.title}</div>
                <div className="text-xs text-slate-500">{rec.reason}</div>
              </div>
              <button
                onClick={() => onOpenChapter(rec.chapterId)}
                className="shrink-0 rounded-xl bg-indigo-600 text-white px-3 py-1.5 text-xs font-semibold"
              >
                Buka
              </button>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base">Status Penguasaan per Subbab</h2>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {overview.chapterAnalytics.map((ch) => (
              <div key={ch.chapterId} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="font-medium truncate pr-2">
                  Bab {ch.number}. {ch.title}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono">{ch.accuracy === null ? '-' : `${ch.accuracy}%`}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold">
                    {ch.masteryStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= PAGE 2: LEARNING ROADMAP ================= */
function RoadmapPage({ chapterAnalytics, onSelectChapter }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Learning Roadmap (12 Bab Sistematis)</h1>
        <p className="text-sm text-slate-500">Ikuti urutan kurikulum dari fondasi konsep dasar hingga penalaran HOTS.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CURRICULUM_CHAPTERS.map((ch) => {
          const stat = chapterAnalytics.find((c) => c.chapterId === ch.id);
          return (
            <div
              key={ch.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">BAB {String(ch.number).padStart(2, '0')}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold">
                    {stat?.masteryStatus || 'Belum dipelajari'}
                  </span>
                </div>
                <h3 className="font-bold text-base mb-1">{ch.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{ch.objectives[0]}</p>
              </div>
              <button
                onClick={() => onSelectChapter(ch.id)}
                className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white py-2 text-xs font-semibold"
              >
                Pelajari Bab Ini
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= PAGE 3: MATERI & SIMULASI INTERAKTIF ================= */
function MateriPage({
  selectedChapterId,
  setSelectedChapterId,
  completedChapters,
  onToggleComplete,
  bookmarks,
  onToggleBookmark,
  notes,
  onSaveNote,
  onAskTutor
}) {
  const chapterIndex = CURRICULUM_CHAPTERS.findIndex((c) => c.id === selectedChapterId);
  const chapter = CURRICULUM_CHAPTERS[chapterIndex >= 0 ? chapterIndex : 0];
  const isCompleted = completedChapters.includes(chapter.id);
  const isBookmarked = bookmarks.includes(chapter.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={chapter.id}
          onChange={(e) => setSelectedChapterId(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm font-semibold max-w-full"
        >
          {CURRICULUM_CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>
              Bab {ch.number}: {ch.title} ({ch.level})
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onToggleBookmark(chapter.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border ${
              isBookmarked
                ? 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            {isBookmarked ? 'Tersimpan' : 'Bookmark'}
          </button>
          <button
            onClick={() => onToggleComplete(chapter.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold ${
              isCompleted
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Materi Selesai' : 'Tandai Selesai'}
          </button>
          <button
            onClick={() => onAskTutor(chapter.id)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
          >
            <Bot className="w-4 h-4" /> Tanya AI Tutor
          </button>
        </div>
      </div>

      {/* Main Digital Textbook Content */}
      <article className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 leading-relaxed">
        <div>
          <span className="text-xs font-bold uppercase text-indigo-600">
            Bab {chapter.number} · Tingkat {chapter.level} · Estimasi {chapter.estimatedMinutes} Menit
          </span>
          <h1 className="text-2xl font-extrabold mt-1">{chapter.title}</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Tujuan Pembelajaran</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {chapter.objectives.map((obj, idx) => (
                <li key={idx}><MathText text={obj} /></li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Prasyarat Pengetahuan</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {chapter.prerequisites.map((pre, idx) => (
                <li key={idx}><MathText text={pre} /></li>
              ))}
            </ul>
          </div>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">1. Penjelasan Konsep dari Nol</h2>
          <p className="text-sm"><MathText text={chapter.fromZeroExplanation} /></p>
        </section>

        <section className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 space-y-1">
          <h2 className="text-sm font-bold text-indigo-700 dark:text-indigo-300">2. Intuisi & Analogi Kehidupan Sehari-hari</h2>
          <p className="text-sm"><MathText text={chapter.analogy} /></p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold">3. Mengapa Rumus Ini Bekerja & Penurunan Konsep</h2>
          <p className="text-sm"><MathText text={chapter.whyFormulaWorks} /></p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {chapter.formulas.map((f, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{f.name}</div>
                <div className="my-2"><MathText text={`$$${f.latex}$$`} /></div>
                <div className="text-xs text-slate-500"><MathText text={f.notes} /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold">4. Contoh Soal Bertingkat & Pembahasan Langkah demi Langkah</h2>
          {chapter.examples.map((ex, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                Level {ex.level}
              </span>
              <p className="text-sm font-semibold"><MathText text={ex.problem} /></p>
              <ol className="list-decimal pl-5 text-sm space-y-1 text-slate-700 dark:text-slate-300">
                {ex.steps.map((st, sIdx) => (
                  <li key={sIdx}><MathText text={st} /></li>
                ))}
              </ol>
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Jawaban Akhir: <MathText text={ex.answer} />
              </div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <h3 className="text-sm font-bold text-rose-700 dark:text-rose-300 mb-2">Kesalahan Umum yang Harus Dihindari</h3>
            <ul className="list-disc pl-5 text-xs space-y-1">
              {chapter.commonMistakes.map((m, idx) => (
                <li key={idx}><MathText text={m} /></li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-2">Rangkuman Inti Bab</h3>
            <p className="text-xs"><MathText text={chapter.summary} /></p>
          </div>
        </div>

        {/* Personal Notes */}
        <div className="pt-2">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Catatan Pribadi Bab Ini</label>
          <textarea
            rows={3}
            value={notes[chapter.id] || ''}
            onChange={(e) => onSaveNote(chapter.id, e.target.value)}
            placeholder="Tulis catatan pemahaman atau rumus penting pribadi Anda di sini..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent p-3 text-sm"
          />
        </div>

        {/* Prev/Next Navigation */}
        <div className="flex justify-between pt-2">
          <button
            disabled={chapterIndex <= 0}
            onClick={() => setSelectedChapterId(CURRICULUM_CHAPTERS[chapterIndex - 1].id)}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
          >
            ← Bab Sebelumnya
          </button>
          <button
            disabled={chapterIndex >= CURRICULUM_CHAPTERS.length - 1}
            onClick={() => setSelectedChapterId(CURRICULUM_CHAPTERS[chapterIndex + 1].id)}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40"
          >
            Bab Berikutnya →
          </button>
        </div>
      </article>

      {/* Interactive Simulation Laboratory */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Laboratorium Simulasi Visualisasi Peluang</h2>
        <InteractiveLab />
      </section>
    </div>
  );
}

/* ================= PAGE 4: QUESTION BANK ================= */
function QuestionBankPage({ questions, setQuestions, questionStats, onToggleFavorite, onAskTutor }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = questions.filter((q) => {
    const st = questionStats[q.id];
    if (categoryFilter !== 'ALL' && q.category !== categoryFilter) return false;
    if (difficultyFilter !== 'ALL' && q.difficulty !== difficultyFilter) return false;
    if (statusFilter === 'FAVORITE' && !st?.favorite) return false;
    if (statusFilter === 'WRONG' && !st?.everWrong) return false;
    if (statusFilter === 'UNATTEMPTED' && (st?.attempts || 0) > 0) return false;
    if (search && !q.question.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const deleteQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Question Bank Peluang ({questions.length} Soal)</h1>
          <p className="text-xs text-slate-500">Dilengkapi validasi kunci jawaban, filter subbab, favorit, dan analisis AI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari kata kunci soal..."
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="ALL">Semua Subbab</option>
          {[...new Set(questions.map((q) => q.category))].map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="ALL">Semua Kesulitan</option>
          <option value="Mudah">Mudah</option>
          <option value="Sedang">Sedang</option>
          <option value="Sulit">Sulit</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="ALL">Semua Status</option>
          <option value="UNATTEMPTED">Belum Dikerjakan</option>
          <option value="WRONG">Pernah Salah</option>
          <option value="FAVORITE">Soal Favorit</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((q) => {
          const st = questionStats[q.id];
          const isOpen = expandedId === q.id;
          return (
            <div key={q.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 font-semibold">
                    {q.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{q.difficulty}</span>
                  <span className="text-slate-400">Sumber: {q.source}</span>
                  {!q.verified && (
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                      Perlu Verifikasi Kunci
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleFavorite(q.id)}
                    className={`p-1.5 rounded-lg ${st?.favorite ? 'text-amber-500' : 'text-slate-400'}`}
                    title="Favorit"
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                  <button
                    onClick={() => onAskTutor(q)}
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-semibold"
                  >
                    Tanya AI
                  </button>
                  <button
                    onClick={() => deleteQuestion(q.id)}
                    className="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    Hapus
                  </button>
                </div>
              </div>

              <p className="text-sm font-medium"><MathText text={q.question} /></p>
              {q.imageDataUrl && <img src={q.imageDataUrl} alt="Ilustrasi soal" className="max-h-48 rounded-xl border" />}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {q.options.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border ${
                      isOpen && idx === q.correctIndex
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 font-semibold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <span className="font-bold mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                    <MathText text={opt} />
                  </div>
                ))}
              </div>

              <button
                onClick={() => setExpandedId(isOpen ? null : q.id)}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400"
              >
                {isOpen ? 'Sembunyikan Pembahasan ▲' : 'Lihat Kunci & Pembahasan ▼'}
              </button>

              {isOpen && q.explanation && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1.5">
                  <div><strong>Diketahui:</strong> <MathText text={q.explanation.known || '-'} /></div>
                  <div><strong>Konsep & Rumus:</strong> <MathText text={`${q.explanation.concept || ''} — ${q.explanation.formula || ''}`} /></div>
                  <div><strong>Langkah Penyelesaian:</strong></div>
                  <ol className="list-decimal pl-5 space-y-1">
                    {(q.explanation.steps || []).map((s, i) => (
                      <li key={i}><MathText text={s} /></li>
                    ))}
                  </ol>
                  <div className="font-bold text-emerald-600">Jawaban Akhir: <MathText text={q.explanation.finalAnswer || ''} /></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= PAGE 5: GOOGLE DRIVE INTEGRATION & IMPORT REVIEW ================= */
function GoogleDrivePage({ settings, questions, setQuestions, importedFiles, setImportedFiles }) {
  const [connected, setConnected] = useState(() => GoogleDriveService.isConnected());
  const [driveFiles, setDriveFiles] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [stagingItems, setStagingItems] = useState([]);

  const handleConnectDrive = async () => {
    setErrorMsg('');
    try {
      await GoogleDriveService.connect(settings.googleClientId);
      setConnected(true);
      const list = await GoogleDriveService.listFiles('root');
      setDriveFiles(list);
      setStatusMsg(`Terhubung ke Google Drive. Ditemukan ${list.length} item.`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDisconnect = () => {
    GoogleDriveService.disconnect();
    setConnected(false);
    setDriveFiles([]);
    setStatusMsg('Koneksi Google Drive diputus.');
  };

  const handleImportDriveFile = async (fileMeta) => {
    setErrorMsg('');
    try {
      const realFile = await GoogleDriveService.downloadFileAsBlob(fileMeta);
      const parsed = await SoalParserEngine.parseFile(realFile, setStatusMsg);
      setStagingItems(parsed);
      setStatusMsg(`Berhasil mengekstrak ${parsed.length} butir soal dari ${fileMeta.name}. Periksa sebelum menyimpan.`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleLocalUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    try {
      const parsed = await SoalParserEngine.parseFile(file, setStatusMsg);
      setStagingItems(parsed);
      setStatusMsg(`Berhasil mengekstrak ${parsed.length} butir soal dari ${file.name}.`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const approveStagingToBank = () => {
    if (stagingItems.length === 0) return;
    const existingTexts = new Set(questions.map((q) => q.question.trim().toLowerCase()));
    const newOnes = stagingItems
      .filter((item) => !existingTexts.has(item.question.trim().toLowerCase()))
      .map((item, idx) => ({
        id: `q-imp-${Date.now()}-${idx}`,
        chapterId: CURRICULUM_CHAPTERS.find((c) => c.title.includes(item.category))?.id || 'bab-12',
        category: item.category,
        difficulty: item.difficulty,
        question: item.question,
        options: item.options,
        correctIndex: item.correctIndex,
        verified: item.verified,
        source: item.source,
        imageDataUrl: item.imageDataUrl,
        explanation: {
          known: 'Diekstrak dari dokumen sumber.',
          asked: 'Sesuai pertanyaan.',
          concept: item.category,
          formula: '-',
          steps: [item.explanationText],
          finalAnswer: `Opsi ${String.fromCharCode(65 + item.correctIndex)}`,
          distractors: '-'
        }
      }));

    setQuestions([...newOnes, ...questions]);
    setImportedFiles([
      { name: stagingItems[0].source, count: newOnes.length, importedAt: new Date().toISOString() },
      ...importedFiles
    ]);
    setStagingItems([]);
    setStatusMsg(`${newOnes.length} soal baru berhasil disimpan ke Question Bank (duplikat dilewati otomatis).`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Google Drive Library & Import Verifikasi</h1>
        <p className="text-xs text-slate-500">
          Mendukung OAuth 2.0 Google Drive API v3 serta ekstraksi file PDF, DOCX, XLSX, PNG/JPG (OCR), dan TXT.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 text-rose-700 dark:text-rose-300 text-xs">
          {errorMsg}
        </div>
      )}
      {statusMsg && (
        <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 text-indigo-700 dark:text-indigo-300 text-xs">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base">1. Koneksi Google Drive (OAuth 2.0)</h2>
          <p className="text-xs text-slate-500">
            Menggunakan scope akses minimum (drive.readonly & drive.file). Token disimpan sementara di sessionStorage.
          </p>
          {!connected ? (
            <button
              onClick={handleConnectDrive}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-semibold"
            >
              Connect Google Drive
            </button>
          ) : (
            <button
              onClick={handleDisconnect}
              className="rounded-xl bg-rose-600 text-white px-4 py-2 text-xs font-semibold"
            >
              Disconnect Google Drive
            </button>
          )}

          {driveFiles.length > 0 && (
            <div className="space-y-1.5 max-h-56 overflow-y-auto pt-2">
              {driveFiles.map((f) => (
                <div key={f.id} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <span className="truncate pr-2">{f.name}</span>
                  <button
                    onClick={() => handleImportDriveFile(f)}
                    className="shrink-0 px-2.5 py-1 rounded bg-indigo-600 text-white font-semibold"
                  >
                    Ekstrak
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base">2. Impor Dokumen Soal Langsung</h2>
          <p className="text-xs text-slate-500">
            Pilih file .pdf, .docx, .xlsx, .csv, .png, .jpg, atau .txt dari perangkat Anda untuk diuji parser-nya.
          </p>
          <input
            type="file"
            accept=".pdf,.docx,.xlsx,.xls,.csv,.png,.jpg,.jpeg,.txt"
            onChange={handleLocalUpload}
            className="block w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-600 file:text-white file:font-semibold"
          />
        </div>
      </div>

      {/* Import Review & Verification Workspace */}
      {stagingItems.length > 0 && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-500 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-base">Workspace Preview & Verifikasi Hasil Ekstraksi ({stagingItems.length} Soal)</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setStagingItems([])}
                className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
              >
                Batalkan
              </button>
              <button
                onClick={approveStagingToBank}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
              >
                Setujui & Simpan ke Question Bank
              </button>
            </div>
          </div>

          {stagingItems.map((item, idx) => (
            <div key={item.tempId} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold">Butir #{idx + 1}</span>
                {item.needsManualCheck && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                    Perlu Pemeriksaan Manual
                  </span>
                )}
              </div>
              <textarea
                rows={2}
                value={item.question}
                onChange={(e) => {
                  const copy = [...stagingItems];
                  copy[idx].question = e.target.value;
                  setStagingItems(copy);
                }}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={item.correctIndex}
                  onChange={(e) => {
                    const copy = [...stagingItems];
                    copy[idx].correctIndex = Number(e.target.value);
                    copy[idx].verified = true;
                    copy[idx].needsManualCheck = false;
                    setStagingItems(copy);
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
                >
                  {[0, 1, 2, 3, 4].map((oIdx) => (
                    <option key={oIdx} value={oIdx}>
                      Kunci: Opsi {String.fromCharCode(65 + oIdx)}
                    </option>
                  ))}
                </select>
                <select
                  value={item.difficulty}
                  onChange={(e) => {
                    const copy = [...stagingItems];
                    copy[idx].difficulty = e.target.value;
                    setStagingItems(copy);
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
                >
                  <option value="Mudah">Mudah</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Sulit">Sulit</option>
                </select>
                <input
                  type="text"
                  value={item.category}
                  onChange={(e) => {
                    const copy = [...stagingItems];
                    copy[idx].category = e.target.value;
                    setStagingItems(copy);
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= PAGE 6: PRACTICE MODE ================= */
function PracticePage({ questions, questionStats, onRecordAttempt, onAddSession }) {
  const [category, setCategory] = useState('ALL');
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [activeSet, setActiveSet] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [startedAt, setStartedAt] = useState(0);

  const startPractice = () => {
    let pool = [...questions];
    if (category !== 'ALL') pool = pool.filter((q) => q.category === category);
    if (onlyWrong) pool = pool.filter((q) => questionStats[q.id]?.everWrong);
    if (pool.length === 0) return;
    setActiveSet(pool);
    setCurrentIndex(0);
    setAnswers({});
    setShowHint(false);
    setFinished(false);
    setStartedAt(Date.now());
  };

  const finishPractice = () => {
    let correct = 0;
    activeSet.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen !== undefined) {
        const isCorrect = chosen === q.correctIndex;
        if (isCorrect) correct++;
        onRecordAttempt(q.id, isCorrect);
      }
    });
    const durationSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    onAddSession({
      mode: 'Practice Mode',
      totalQuestions: activeSet.length,
      correctCount: correct,
      durationSeconds
    });
    setFinished(true);
  };

  if (activeSet.length === 0) {
    return (
      <div className="max-w-xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <h1 className="text-xl font-extrabold">Practice Center — Latihan Adaptif</h1>
        <div>
          <label className="block text-xs font-semibold mb-1">Pilih Subbab</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
          >
            <option value="ALL" className="dark:bg-slate-900">Semua Subbab ({questions.length} soal)</option>
            {[...new Set(questions.map((q) => q.category))].map((cat) => (
              <option key={cat} value={cat} className="dark:bg-slate-900">{cat}</option>
            ))}
          </select>
        </div>
        <label className="flex items-center gap-2 text-xs font-medium">
          <input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} />
          Fokus hanya pada soal yang pernah dijawab salah (Review Mode)
        </label>
        <button
          onClick={startPractice}
          className="w-full rounded-xl bg-indigo-600 text-white py-2.5 text-sm font-semibold"
        >
          Mulai Sesi Latihan
        </button>
      </div>
    );
  }

  if (finished) {
    const score = activeSet.filter((q) => answers[q.id] === q.correctIndex).length;
    return (
      <div className="space-y-5">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold">Hasil Sesi Latihan</h1>
            <p className="text-sm text-slate-500">
              Skor: {score} / {activeSet.length} ({Math.round((score / activeSet.length) * 100)}%)
            </p>
          </div>
          <button
            onClick={() => setActiveSet([])}
            className="rounded-xl bg-indigo-600 text-white px-4 py-2 text-xs font-semibold"
          >
            Latihan Baru
          </button>
        </div>
        {activeSet.map((q, idx) => (
          <div key={q.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-bold">Soal #{idx + 1}: <MathText text={q.question} /></div>
            <div>
              Jawaban Anda: {answers[q.id] !== undefined ? String.fromCharCode(65 + answers[q.id]) : 'Kosong'} · Kunci:{' '}
              <strong>{String.fromCharCode(65 + q.correctIndex)}</strong>
            </div>
            <div className="text-slate-600 dark:text-slate-300">
              <MathText text={q.explanation?.finalAnswer || ''} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const currentQ = activeSet[currentIndex];
  return (
    <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-indigo-600">
          Soal {currentIndex + 1} dari {activeSet.length} · {currentQ.category}
        </span>
        <button
          onClick={() => setShowHint(!showHint)}
          className="px-3 py-1 rounded-lg bg-amber-100 text-amber-800 font-semibold"
        >
          {showHint ? 'Tutup Petunjuk' : 'Petunjuk Konsep'}
        </button>
      </div>

      {showHint && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-xs">
          <strong>Konsep & Rumus Relevan:</strong> <MathText text={`${currentQ.explanation?.concept} — ${currentQ.explanation?.formula}`} />
        </div>
      )}

      <p className="text-base font-semibold"><MathText text={currentQ.question} /></p>

      <div className="space-y-2">
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => setAnswers({ ...answers, [currentQ.id]: idx })}
            className={`w-full text-left p-3.5 rounded-xl border text-sm transition ${
              answers[currentQ.id] === idx
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 font-semibold'
                : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
            }`}
          >
            <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
            <MathText text={opt} />
          </button>
        ))}
      </div>

      <div className="flex justify-between pt-2">
        <button
          disabled={currentIndex === 0}
          onClick={() => {
            setCurrentIndex(currentIndex - 1);
            setShowHint(false);
          }}
          className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold disabled:opacity-40"
        >
          ← Sebelumnya
        </button>
        {currentIndex < activeSet.length - 1 ? (
          <button
            onClick={() => {
              setCurrentIndex(currentIndex + 1);
              setShowHint(false);
            }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
          >
            Berikutnya →
          </button>
        ) : (
          <button
            onClick={finishPractice}
            className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
          >
            Selesai & Lihat Nilai
          </button>
        )}
      </div>
    </div>
  );
}

/* ================= PAGE 7: EXAM MODE WITH TIMER ================= */
function ExamPage({ questions, onRecordAttempt, onAddSession }) {
  const [durationMin, setDurationMin] = useState(15);
  const [questionLimit, setQuestionLimit] = useState(10);
  const [examQuestions, setExamQuestions] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const startExam = () => {
    const picked = [...questions].slice(0, Math.min(questionLimit, questions.length));
    setExamQuestions(picked);
    setSecondsLeft(durationMin * 60);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
  };

  const submitExam = () => {
    if (submitted) return;
    let correct = 0;
    examQuestions.forEach((q) => {
      const ans = answers[q.id];
      if (ans !== undefined) {
        const ok = ans === q.correctIndex;
        if (ok) correct++;
        onRecordAttempt(q.id, ok);
      }
    });
    onAddSession({
      mode: 'Exam Mode',
      totalQuestions: examQuestions.length,
      correctCount: correct,
      durationSeconds: durationMin * 60 - secondsLeft
    });
    setSubmitted(true);
  };

  useEffect(() => {
    if (examQuestions.length === 0 || submitted) return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [examQuestions.length, secondsLeft, submitted]);

  if (examQuestions.length === 0) {
    return (
      <div className="max-w-xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <h1 className="text-xl font-extrabold">Exam Center — Simulasi Ujian Berwaktu</h1>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Jumlah Soal</label>
            <input
              type="number"
              min={3}
              max={30}
              value={questionLimit}
              onChange={(e) => setQuestionLimit(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Durasi (Menit)</label>
            <input
              type="number"
              min={5}
              max={90}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
            />
          </div>
        </div>
        <button onClick={startExam} className="w-full rounded-xl bg-indigo-600 text-white py-2.5 text-sm font-semibold">
          Mulai Ujian Sekarang
        </button>
      </div>
    );
  }

  if (submitted) {
    const correct = examQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const score = Math.round((correct / examQuestions.length) * 100);
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <h1 className="text-2xl font-extrabold">Hasil Ujian Akhir: {score} / 100</h1>
        <p className="text-sm">
          Benar: {correct} · Salah/Kosong: {examQuestions.length - correct}
        </p>
        <button onClick={() => setExamQuestions([])} className="rounded-xl bg-indigo-600 text-white px-4 py-2 text-xs font-semibold">
          Kembali ke Pengaturan Ujian
        </button>
      </div>
    );
  }

  const q = examQuestions[currentIdx];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <span className="text-sm font-bold">Soal #{currentIdx + 1} / {examQuestions.length}</span>
        <span className={`font-mono font-extrabold px-3 py-1 rounded-lg ${secondsLeft <= 60 ? 'bg-rose-600 text-white' : 'bg-indigo-100 text-indigo-800'}`}>
          Sisa Waktu: {mins}:{secs}
        </span>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <p className="text-base font-semibold"><MathText text={q.question} /></p>
        <div className="space-y-2">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => setAnswers({ ...answers, [q.id]: idx })}
              className={`w-full text-left p-3 rounded-xl border text-sm ${
                answers[q.id] === idx ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 font-semibold' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <strong>{String.fromCharCode(65 + idx)}.</strong> <MathText text={opt} />
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-3">
          {examQuestions.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIdx(idx)}
              className={`w-8 h-8 rounded-lg text-xs font-bold ${
                idx === currentIdx
                  ? 'bg-indigo-600 text-white'
                  : answers[item.id] !== undefined
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
        <button onClick={submitExam} className="rounded-xl bg-emerald-600 text-white px-5 py-2 text-xs font-semibold">
          Kumpulkan Jawaban Ujian
        </button>
      </div>
    </div>
  );
}

/* ================= PAGE 8: AI MATH TUTOR ================= */
function AITutorPage({ settings, selectedChapterId, tutorContextQuestion, overview }) {
  const [messages, setMessages] = useState(() => StorageService.getChatHistory());
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('guided');
  const [sessionKey, setSessionKey] = useState(() => AITutorService.getSessionApiKey());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const activeChapter = CURRICULUM_CHAPTERS.find((c) => c.id === selectedChapterId) || CURRICULUM_CHAPTERS[0];

  const handleSend = async (customPrompt = null) => {
    const promptText = (customPrompt || input).trim();
    if (!promptText || loading) return;
    setError('');
    const nextHistory = [...messages, { role: 'user', content: promptText }];
    setMessages(nextHistory);
    StorageService.saveChatHistory(nextHistory);
    if (!customPrompt) setInput('');
    setLoading(true);

    try {
      const learnerSummary = `Materi selesai: ${overview.completedChaptersCount}/12, Soal dikerjakan: ${overview.totalAttempts}, Akurasi: ${overview.accuracy}%.`;
      const reply = await AITutorService.sendMessage({
        prompt: promptText,
        history: nextHistory,
        mode,
        activeChapter,
        activeQuestion: tutorContextQuestion,
        learnerSummary,
        proxyUrl: settings.aiProxyUrl
      });
      const updated = [...nextHistory, { role: 'assistant', content: reply }];
      setMessages(updated);
      StorageService.saveChatHistory(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">AI Math Tutor — Peluang</h1>
          <p className="text-xs text-slate-500">
            Konteks aktif: Bab {activeChapter.number} ({activeChapter.title})
            {tutorContextQuestion ? ' + 1 Soal Terpilih' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'hint', label: '1. Hint Mode' },
            { id: 'guided', label: '2. Guided Mode' },
            { id: 'full', label: '3. Full Explanation' }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                mode === m.id ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800'
              }`}
            >
              {m.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMessages([]);
              StorageService.saveChatHistory([]);
            }}
            className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
          >
            Reset Chat
          </button>
        </div>
      </div>

      {!settings.aiProxyUrl && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold">Konfigurasi Sesi Gemini API Key (jika belum memakai Backend Proxy):</span>
          <input
            type="password"
            value={sessionKey}
            onChange={(e) => {
              setSessionKey(e.target.value);
              AITutorService.setSessionApiKey(e.target.value);
            }}
            placeholder="AIzaSy..."
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
          />
        </div>
      )}

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          onClick={() => handleSend(`Jelaskan konsep "${activeChapter.title}" dari nol menggunakan analogi sehari-hari.`)}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100"
        >
          <Sparkles className="w-3.5 h-3.5 inline mr-1" /> Jelaskan dari Nol + Analogi
        </button>
        <button
          onClick={() => handleSend(`Ajarkan ulang materi prasyarat untuk memahami "${activeChapter.title}".`)}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100"
        >
          Ajarkan Prasyarat
        </button>
        <button
          onClick={() => handleSend(`Buatkan 1 soal latihan baru beserta pembahasan untuk "${activeChapter.title}".`)}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100"
        >
          Buat Soal Latihan Tambahan
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-xs">
          {error}
        </div>
      )}

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 min-h-[280px] max-h-[450px] overflow-y-auto space-y-3">
        {messages.length === 0 && (
          <div className="text-xs text-slate-400 text-center py-12">
            Belum ada percakapan. Ajukan pertanyaan konsep atau tempelkan pengerjaan soal Anda untuk dianalisis.
          </div>
        )}
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-2xl text-sm whitespace-pre-wrap ${
              m.role === 'user'
                ? 'bg-indigo-600 text-white ml-auto max-w-xl'
                : 'bg-slate-100 dark:bg-slate-800 mr-auto max-w-3xl'
            }`}
          >
            <MathText text={m.content} />
          </div>
        ))}
        {loading && <div className="text-xs text-indigo-600 animate-pulse">AI Tutor sedang memverifikasi langkah matematis...</div>}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Tulis pertanyaan peluang atau langkah jawaban Anda untuk dicek..."
          className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading}
          className="rounded-xl bg-indigo-600 text-white px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
        >
          Kirim
        </button>
      </div>
    </div>
  );
}

/* ================= PAGE 9: PROGRESS & ANALYTICS ================= */
function AnalyticsPage({ overview, questions, questionStats, sessions, onUpdateErrorType }) {
  const wrongQuestions = questions.filter((q) => questionStats[q.id]?.everWrong);

  const downloadCSV = () => {
    const csv = AnalyticsEngine.exportCSV(overview.chapterAnalytics);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `probability-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Evaluation & Mastery Analytics</h1>
          <p className="text-xs text-slate-500">Analisis penguasaan berbasis kombinasi akurasi, volume percobaan, dan konsistensi.</p>
        </div>
        <button
          onClick={downloadCSV}
          className="flex items-center gap-1.5 rounded-xl bg-indigo-600 text-white px-4 py-2 text-xs font-semibold"
        >
          <Download className="w-4 h-4" /> Ekspor Laporan CSV
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <h2 className="font-bold text-base mb-3">Analisis Penguasaan per Subbab</h2>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2 pr-3">Subbab</th>
              <th className="py-2 pr-3">Materi</th>
              <th className="py-2 pr-3">Percobaan</th>
              <th className="py-2 pr-3">Akurasi</th>
              <th className="py-2">Status Mastery</th>
            </tr>
          </thead>
          <tbody>
            {overview.chapterAnalytics.map((c) => (
              <tr key={c.chapterId} className="border-b border-slate-100 dark:border-slate-800/60">
                <td className="py-2.5 pr-3 font-semibold">Bab {c.number}. {c.title}</td>
                <td className="py-2.5 pr-3">{c.isMaterialDone ? 'Selesai' : 'Belum'}</td>
                <td className="py-2.5 pr-3">{c.attempts}</td>
                <td className="py-2.5 pr-3 font-mono">{c.accuracy === null ? '-' : `${c.accuracy}%`}</td>
                <td className="py-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold">
                    {c.masteryStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="font-bold text-base">Error Tracking & Klasifikasi Kesalahan ({wrongQuestions.length} Soal)</h2>
        {wrongQuestions.length === 0 ? (
          <p className="text-xs text-slate-500">Belum ada soal yang pernah salah tercatat.</p>
        ) : (
          wrongQuestions.map((q) => {
            const st = questionStats[q.id];
            return (
              <div key={q.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="max-w-xl">
                  <div className="font-semibold"><MathText text={q.question} /></div>
                  <div className="text-slate-500 mt-1">
                    Salah: {st.wrongCount}x · Benar: {st.correctCount}x · Status: {st.needsRepeat ? 'Masih Perlu Diulang' : 'Sudah Terkoreksi'}
                  </div>
                </div>
                <select
                  value={st.lastErrorType || ''}
                  onChange={(e) => onUpdateErrorType(q.id, e.target.value)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                >
                  <option value="Salah memahami soal">Salah memahami soal</option>
                  <option value="Salah menentukan ruang sampel">Salah menentukan ruang sampel</option>
                  <option value="Salah memilih rumus">Salah memilih rumus</option>
                  <option value="Salah melakukan operasi matematika">Salah operasi matematika</option>
                  <option value="Salah memahami konsep">Salah memahami konsep</option>
                  <option value="Kesalahan perhitungan">Kesalahan perhitungan</option>
                </select>
              </div>
            );
          })
        )}
      </div>

      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
        <h2 className="font-bold text-base">Riwayat Sesi Belajar ({sessions.length} Sesi)</h2>
        {sessions.map((s) => (
          <div key={s.id} className="flex justify-between text-xs py-2 border-b border-slate-100 dark:border-slate-800">
            <span>{new Date(s.createdAt).toLocaleString('id-ID')} — <strong>{s.mode}</strong></span>
            <span>Skor {s.correctCount}/{s.totalQuestions} ({s.durationSeconds} detik)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= PAGE 10: SETTINGS, CLOUD SYNC & SYSTEM AUDIT ================= */
function SettingsPage({ settings, onSaveSettings, onRestoreBackup }) {
  const [form, setForm] = useState(settings);
  const [cloudUser, setCloudUser] = useState(null);
  const [syncMsg, setSyncMsg] = useState('');
  const audit = useMemo(() => MathVerificationEngine.runAuditSuite(), []);

  const exportJson = () => {
    const data = StorageService.exportSafeBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `probability-learning-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  const handleRestoreFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      onRestoreBackup(parsed);
      setSyncMsg('Backup JSON berhasil dipulihkan!');
    } catch (err) {
      setSyncMsg('Gagal memulihkan JSON: ' + err.message);
    }
  };

  const handleCloudLogin = async () => {
    try {
      const user = await CloudSyncService.signInWithGoogle(form.firebaseConfigJson);
      setCloudUser(user);
      setSyncMsg(`Masuk Cloud sebagai ${user.email}`);
    } catch (err) {
      setSyncMsg(err.message);
    }
  };

  const handlePushCloud = async () => {
    if (!cloudUser) return;
    try {
      await CloudSyncService.pushBackupToCloud(cloudUser.uid, StorageService.exportSafeBackup(), form.firebaseConfigJson);
      setSyncMsg('Seluruh progres berhasil disinkronkan ke Cloud Firestore.');
    } catch (err) {
      setSyncMsg(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Settings, Cloud Persistence & Audit Matematis</h1>

      {syncMsg && (
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-xs text-indigo-700 dark:text-indigo-300">
          {syncMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <h2 className="font-bold text-base">Konfigurasi Integrasi Eksternal</h2>
          <div>
            <label className="font-semibold block mb-1">Google OAuth 2.0 Client ID</label>
            <input
              type="text"
              value={form.googleClientId}
              onChange={(e) => setForm({ ...form, googleClientId: e.target.value })}
              placeholder="xxx.apps.googleusercontent.com"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
            />
          </div>
          <div>
            <label className="font-semibold block mb-1">AI Tutor Backend Proxy URL (Direkomendasikan)</label>
            <input
              type="text"
              value={form.aiProxyUrl}
              onChange={(e) => setForm({ ...form, aiProxyUrl: e.target.value })}
              placeholder="https://api.domain-anda.com/tutor"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
            />
          </div>
          <div>
            <label className="font-semibold block mb-1">Firebase Web Config JSON (Opsional untuk Cloud Sync)</label>
            <textarea
              rows={3}
              value={form.firebaseConfigJson}
              onChange={(e) => setForm({ ...form, firebaseConfigJson: e.target.value })}
              placeholder='{"apiKey":"...","authDomain":"...","projectId":"..."}'
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent p-2 font-mono"
            />
          </div>
          <button
            onClick={() => {
              onSaveSettings(form);
              setSyncMsg('Konfigurasi disimpan.');
            }}
            className="rounded-xl bg-indigo-600 text-white px-4 py-2 font-semibold"
          >
            Simpan Konfigurasi
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
          <h2 className="font-bold text-base">Backup Lokal & Sinkronisasi Cloud</h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={exportJson} className="flex items-center gap-1.5 rounded-xl bg-slate-800 text-white px-4 py-2 font-semibold">
              <Download className="w-4 h-4" /> Unduh Backup JSON
            </button>
            <label className="flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 font-semibold cursor-pointer">
              <Upload className="w-4 h-4" /> Pulihkan JSON
              <input type="file" accept=".json" onChange={handleRestoreFile} className="hidden" />
            </label>
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-semibold">Cloud Firestore Lintas Perangkat:</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={handleCloudLogin} className="rounded-xl bg-indigo-600 text-white px-3 py-2 font-semibold">
                {cloudUser ? `Terhubung: ${cloudUser.email}` : 'Login Firebase Google'}
              </button>
              {cloudUser && (
                <button onClick={handlePushCloud} className="rounded-xl bg-emerald-600 text-white px-3 py-2 font-semibold">
                  Sinkronkan ke Cloud
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mathematical & Security Audit Panel */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h2 className="font-bold text-base">
            Hasil Verifikasi Engine Matematis ({audit.allPassed ? 'LULUS 100%' : 'PERLU PERIKSA'})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {audit.tests.map((t, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
              <span>{t.name}</span>
              <span className={t.pass ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                {t.pass ? 'PASS' : 'FAIL'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
