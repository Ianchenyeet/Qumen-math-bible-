import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchIndex } from '../lib/dataLoader';
import {
  applyLowDataMode,
  applyTheme,
  getSavedLowDataMode,
  getSavedTheme,
  loadNotesProgress,
  loadProgress,
  saveNotesProgress,
  saveProgress,
} from '../lib/storage';
import type {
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
  toggleQuestionFlag: (id: string, flag: 'mastered' | 'wrong' | 'bookmarked') => void;
  toggleNoteFlag: (id: string, flag: 'read' | 'bookmarked') => void;
  replaceProgress: (next: UserProgressMap, nextNotes?: NotesProgressMap) => void;
  mergeProgress: (incoming: UserProgressMap, incomingNotes?: NotesProgressMap) => void;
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

  const replaceProgress = useCallback(
    (next: UserProgressMap, nextNotes: NotesProgressMap = {}) => {
      saveProgress(next);
      setProgress(next);
      saveNotesProgress(nextNotes);
      setNotesProgress(nextNotes);
    },
    []
  );

  const mergeProgress = useCallback(
    (incoming: UserProgressMap, incomingNotes: NotesProgressMap = {}) => {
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
    },
    []
  );

  const clearProgress = useCallback(() => {
    saveProgress({});
    setProgress({});
    saveNotesProgress({});
    setNotesProgress({});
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
        toggleQuestionFlag,
        toggleNoteFlag,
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
