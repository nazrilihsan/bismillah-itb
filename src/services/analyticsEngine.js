import { CURRICULUM_CHAPTERS } from '../data/curriculumData';

export const AnalyticsEngine = {
  computeOverview(questions, questionStats, completedChapters, sessions) {
    let totalAttempts = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    Object.values(questionStats).forEach((st) => {
      totalAttempts += st.attempts || 0;
      totalCorrect += st.correctCount || 0;
      totalWrong += st.wrongCount || 0;
    });

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const totalStudySeconds = sessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);

    // Per-chapter mastery analysis
    const chapterAnalytics = CURRICULUM_CHAPTERS.map((ch) => {
      const chQuestions = questions.filter((q) => q.chapterId === ch.id);
      let chAttempts = 0;
      let chCorrect = 0;
      let unresolvedErrors = 0;

      chQuestions.forEach((q) => {
        const st = questionStats[q.id];
        if (st) {
          chAttempts += st.attempts || 0;
          chCorrect += st.correctCount || 0;
          if (st.needsRepeat) unresolvedErrors += 1;
        }
      });

      const chAccuracy = chAttempts > 0 ? Math.round((chCorrect / chAttempts) * 100) : null;
      const isMaterialDone = completedChapters.includes(ch.id);

      // Multi-factor Mastery System
      let masteryStatus = 'Belum dipelajari';
      if (isMaterialDone || chAttempts > 0) {
        if (unresolvedErrors > 0 || (chAccuracy !== null && chAccuracy < 60)) {
          masteryStatus = 'Perlu pengulangan';
        } else if (isMaterialDone && chAttempts >= 5 && chAccuracy >= 85 && unresolvedErrors === 0) {
          masteryStatus = 'Dikuasai';
        } else if (chAttempts >= 3 && chAccuracy >= 75) {
          masteryStatus = 'Hampir dikuasai';
        } else {
          masteryStatus = 'Sedang dipelajari';
        }
      }

      return {
        chapterId: ch.id,
        number: ch.number,
        title: ch.title,
        isMaterialDone,
        questionCount: chQuestions.length,
        attempts: chAttempts,
        correct: chCorrect,
        accuracy: chAccuracy,
        unresolvedErrors,
        masteryStatus
      };
    });

    const masteredChapters = chapterAnalytics.filter((c) => c.masteryStatus === 'Dikuasai');
    const weakChapters = chapterAnalytics.filter(
      (c) => c.masteryStatus === 'Perlu pengulangan' || (c.accuracy !== null && c.accuracy < 70)
    );

    // Smart Review Recommendations
    const recommendations = [];
    weakChapters.forEach((wc) => {
      recommendations.push({
        priority: 'Tinggi',
        chapterId: wc.chapterId,
        title: `Ulangi Bab ${wc.number}: ${wc.title}`,
        reason:
          wc.unresolvedErrors > 0
            ? `Terdapat ${wc.unresolvedErrors} soal yang masih salah dan perlu dikuasai ulang.`
            : `Akurasi saat ini ${wc.accuracy}% (di bawah target penguasaan 85%).`
      });
    });

    const nextUnread = chapterAnalytics.find((c) => !c.isMaterialDone);
    if (nextUnread) {
      recommendations.push({
        priority: 'Normal',
        chapterId: nextUnread.chapterId,
        title: `Lanjutkan Bab ${nextUnread.number}: ${nextUnread.title}`,
        reason: 'Materi berikutnya dalam jalur kurikulum sistematis.'
      });
    }

    return {
      totalAttempts,
      totalCorrect,
      totalWrong,
      accuracy,
      totalStudyMinutes: Math.round(totalStudySeconds / 60),
      completedChaptersCount: completedChapters.length,
      totalChaptersCount: CURRICULUM_CHAPTERS.length,
      chapterAnalytics,
      masteredChapters,
      weakChapters,
      recommendations
    };
  },

  exportCSV(chapterAnalytics) {
    const headers = ['No Bab', 'Judul Subbab', 'Materi Selesai', 'Percobaan Soal', 'Benar', 'Akurasi (%)', 'Status Penguasaan'];
    const rows = chapterAnalytics.map((c) => [
      c.number,
      `"${c.title}"`,
      c.isMaterialDone ? 'Ya' : 'Belum',
      c.attempts,
      c.correct,
      c.accuracy === null ? '-' : c.accuracy,
      `"${c.masteryStatus}"`
    ]);
    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }
};
