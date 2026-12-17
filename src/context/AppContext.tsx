import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchIndex } from '../lib/dataLoader';
import {
  applyLowDataMode,
  applyTheme,
  getSavedLowDataMode,
  getSavedTheme,
  loadExamHistory,
  loadNotesProgress,
  loadProgress,
  saveExamHistory,
  saveNotesProgress,
  saveProgress,
} from '../lib/storage';
import type {
  ExamRecord,
  IndexData,
  NotesProgressMap,
  NoteStatus,
  QuestionStatus,
  Theme,
  UserProgressMap,
} from '../types/question';

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lowDataMode: boolean;
  toggleLowDataMode: () => void;
  indexData: IndexData | null;
  indexLoading: boolean;
  indexError: string | null;
  reloadIndex: () => void;
  progress: UserProgressMap;
  notesProgress: NotesProgressMap;
  examHistory: ExamRecord[];
  toggleQuestionFlag: (id: string, flag: 'mastered' | 'wrong' | 'bookmarked') => void;
  toggleNoteFlag: (id: string, flag: 'read' | 'bookmarked') => void;
  saveExam: (exam: ExamRecord) => void;
  deleteExam: (examId: string) => void;
  replaceProgress: (
    next: UserProgressMap,
    nextNotes?: NotesProgressMap,
    nextExams?: ExamRecord[]
  ) => void;
  mergeProgress: (
    incoming: UserProgressMap,
    incomingNotes?: NotesProgressMap,
    incomingExams?: ExamRecord[]
  ) => void;
  clearProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => getSavedTheme());
  const [lowDataMode, setLowDataMode] = useState<boolean>(() => getSavedLowDataMode());
  const [indexData, setIndexData] = useState<IndexData | null>(null);
  const [indexLoading, setIndexLoading] = useState<boolean>(true);
  const [indexError, setIndexError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [progress, setProgress] = useState<UserProgressMap>(() => loadProgress());
  const [notesProgress, setNotesProgress] = useState<NotesProgressMap>(() => loadNotesProgress());
  const [examHistory, setExamHistory] = useState<ExamRecord[]>(() => loadExamHistory());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyLowDataMode(lowDataMode);
  }, [lowDataMode]);

  useEffect(() => {
    let cancelled = false;
    setIndexLoading(true);
    fetchIndex()
      .then((data) => {
        if (!cancelled) {
          setIndexData(data);
          setIndexError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setIndexError(err instanceof Error ? err.message : '題庫索引載入失敗');
        }
      })
      .finally(() => {
        if (!cancelled) setIndexLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadTick]);

  const reloadIndex = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLowDataMode = useCallback(() => {
    setLowDataMode((prev) => !prev);
  }, []);

  const toggleQuestionFlag = useCallback(
    (id: string, flag: 'mastered' | 'wrong' | 'bookmarked') => {
      setProgress((prev) => {
        const cur: QuestionStatus = { ...(prev[id] ?? {}) };
        const nextVal = !cur[flag];
        if (nextVal) {
          cur[flag] = true;
          if (flag === 'mastered') delete cur.wrong;
          if (flag === 'wrong') delete cur.mastered;
        } else {
          delete cur[flag];
        }
        cur.updatedAt = Date.now();

        const nextMap = { ...prev };
        if (!cur.mastered && !cur.wrong && !cur.bookmarked) {
          delete nextMap[id];
        } else {
          nextMap[id] = cur;
        }
        saveProgress(nextMap);
        return nextMap;
      });
    },
    []
  );

  const toggleNoteFlag = useCallback((id: string, flag: 'read' | 'bookmarked') => {
    setNotesProgress((prev) => {
      const cur: NoteStatus = { ...(prev[id] ?? {}) };
      const nextVal = !cur[flag];
      if (nextVal) {
        cur[flag] = true;
      } else {
        delete cur[flag];
      }
      cur.updatedAt = Date.now();

      const nextMap = { ...prev };
      if (!cur.read && !cur.bookmarked) {
        delete nextMap[id];
      } else {
        nextMap[id] = cur;
      }
      saveNotesProgress(nextMap);
      return nextMap;
    });
  }, []);

  const saveExam = useCallback((exam: ExamRecord) => {
    setExamHistory((prev) => {
      const filtered = prev.filter((e) => e.id !== exam.id);
      const next = [exam, ...filtered].slice(0, 30);
      saveExamHistory(next);
      return next;
    });
  }, []);

  const deleteExam = useCallback((examId: string) => {
    setExamHistory((prev) => {
      const next = prev.filter((e) => e.id !== examId);
      saveExamHistory(next);
      return next;
    });
  }, []);

  const replaceProgress = useCallback(
    (
      next: UserProgressMap,
      nextNotes: NotesProgressMap = {},
      nextExams: ExamRecord[] = []
    ) => {
      saveProgress(next);
      setProgress(next);
      saveNotesProgress(nextNotes);
      setNotesProgress(nextNotes);
      saveExamHistory(nextExams);
      setExamHistory(nextExams);
    },
    []
  );

  const mergeProgress = useCallback(
    (
      incoming: UserProgressMap,
      incomingNotes: NotesProgressMap = {},
      incomingExams: ExamRecord[] = []
    ) => {
      setProgress((prev) => {
        const merged: UserProgressMap = { ...prev };
        for (const [id, status] of Object.entries(incoming)) {
          const cur = merged[id] ?? {};
          merged[id] = {
            mastered: status.mastered || cur.mastered || undefined,
            wrong: status.wrong || cur.wrong || undefined,
            bookmarked: status.bookmarked || cur.bookmarked || undefined,
            updatedAt: Math.max(status.updatedAt ?? 0, cur.updatedAt ?? 0) || Date.now(),
          };
        }
        saveProgress(merged);
        return merged;
      });

      setNotesProgress((prev) => {
        const merged: NotesProgressMap = { ...prev };
        for (const [id, status] of Object.entries(incomingNotes)) {
          const cur = merged[id] ?? {};
          merged[id] = {
            read: status.read || cur.read || undefined,
            bookmarked: status.bookmarked || cur.bookmarked || undefined,
            updatedAt: Math.max(status.updatedAt ?? 0, cur.updatedAt ?? 0) || Date.now(),
          };
        }
        saveNotesProgress(merged);
        return merged;
      });

      if (incomingExams.length > 0) {
        setExamHistory((prev) => {
          const map = new Map<string, ExamRecord>();
          for (const e of prev) map.set(e.id, e);
          for (const e of incomingExams) {
            if (!map.has(e.id)) map.set(e.id, e);
          }
          const next = [...map.values()]
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, 30);
          saveExamHistory(next);
          return next;
        });
      }
    },
    []
  );

  const clearProgress = useCallback(() => {
    saveProgress({});
    setProgress({});
    saveNotesProgress({});
    setNotesProgress({});
    saveExamHistory([]);
    setExamHistory([]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lowDataMode,
        toggleLowDataMode,
        indexData,
        indexLoading,
        indexError,
        reloadIndex,
        progress,
        notesProgress,
        examHistory,
        toggleQuestionFlag,
        toggleNoteFlag,
        saveExam,
        deleteExam,
        replaceProgress,
        mergeProgress,
        clearProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
