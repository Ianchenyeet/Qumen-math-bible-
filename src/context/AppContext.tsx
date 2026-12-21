import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { fetchIndex, fetchIndexFirst, hasFullIndexCache } from '../lib/dataLoader';
import {
  applyGoldTheme,
  applyLowDataMode,
  applyTheme,
  emptyCultivationData,
  getSavedGoldTheme,
  getSavedLowDataMode,
  getSavedTheme,
  hasExplicitLowDataPreference,
  loadBossProgress,
  loadBossSignature,
  loadCultivation,
  loadExamHistory,
  loadLeaderboardProfile,
  loadNotesProgress,
  loadProgress,
  saveBossProgress,
  saveBossSignature,
  saveCultivation,
  saveExamHistory,
  saveLeaderboardProfile,
  saveNotesProgress,
  saveProgress,
  type BossProgressMap,
  type BossSignatureRecord,
  type LeaderboardProfile,
} from '../lib/storage';
import {
  computeCultivationSummary,
  type CultivationData,
  type CultivationSummary,
} from '../lib/wuxia';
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
  indexPartial: boolean;
  indexError: string | null;
  reloadIndex: () => void;
  progress: UserProgressMap;
  notesProgress: NotesProgressMap;
  examHistory: ExamRecord[];
  bossProgress: BossProgressMap;
  bossSignature: BossSignatureRecord | null;
  recordBossSignature: (sig: BossSignatureRecord) => void;
  cultivation: CultivationData;
  cultivationSummary: CultivationSummary;
  recordGradedAttempt: (itemKey: string, difficulty: number, scoreRatio: number) => void;
  recordCorrection: (itemKey: string, difficulty: number) => void;
  leaderboardProfile: LeaderboardProfile | null;
  saveLeaderboardProfileRecord: (profile: LeaderboardProfile) => void;
  allBossesCleared: boolean;
  goldThemeUnlocked: boolean;
  goldTheme: boolean;
  toggleGoldTheme: () => void;
  markBossSolved: (bossId: string) => void;
  toggleQuestionFlag: (id: string, flag: 'mastered' | 'wrong' | 'bookmarked') => void;
  toggleNoteFlag: (id: string, flag: 'read' | 'bookmarked') => void;
  saveExam: (exam: ExamRecord) => void;
  deleteExam: (examId: string) => void;
  replaceProgress: (
    next: UserProgressMap,
    nextNotes?: NotesProgressMap,
    nextExams?: ExamRecord[],
    nextBoss?: BossProgressMap,
    nextSig?: BossSignatureRecord | null,
    nextCultivation?: CultivationData | null,
    nextLbProfile?: LeaderboardProfile | null
  ) => void;
  mergeProgress: (
    incoming: UserProgressMap,
    incomingNotes?: NotesProgressMap,
    incomingExams?: ExamRecord[],
    incomingBoss?: BossProgressMap,
    incomingSig?: BossSignatureRecord | null,
    incomingCultivation?: CultivationData | null,
    incomingLbProfile?: LeaderboardProfile | null
  ) => void;
  clearProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => getSavedTheme());
  const [lowDataMode, setLowDataMode] = useState<boolean>(() => getSavedLowDataMode());
  const [indexData, setIndexData] = useState<IndexData | null>(null);
  const [indexLoading, setIndexLoading] = useState<boolean>(true);
  const [indexPartial, setIndexPartial] = useState<boolean>(false);
  const [indexError, setIndexError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const persistLowDataRef = useRef(false);
  const [progress, setProgress] = useState<UserProgressMap>(() => loadProgress());
  const [notesProgress, setNotesProgress] = useState<NotesProgressMap>(() => loadNotesProgress());
  const [examHistory, setExamHistory] = useState<ExamRecord[]>(() => loadExamHistory());
  const [bossProgress, setBossProgress] = useState<BossProgressMap>(() => loadBossProgress());
  const [bossSignature, setBossSignature] = useState<BossSignatureRecord | null>(() =>
    loadBossSignature()
  );
  const [cultivation, setCultivation] = useState<CultivationData>(() => loadCultivation());
  const [leaderboardProfile, setLeaderboardProfile] = useState<LeaderboardProfile | null>(() =>
    loadLeaderboardProfile()
  );
  const cultivationSummary = useMemo(() => computeCultivationSummary(cultivation), [cultivation]);
  const [goldTheme, setGoldTheme] = useState<boolean>(() => getSavedGoldTheme());
  const goldThemeUnlocked = Object.keys(bossProgress).length >= 3;
  const allBossesCleared = Object.keys(bossProgress).length >= 5;

  useEffect(() => {
    applyGoldTheme(goldThemeUnlocked && goldTheme);
  }, [goldThemeUnlocked, goldTheme]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyLowDataMode(lowDataMode, persistLowDataRef.current);
  }, [lowDataMode]);

  useEffect(() => {
    let cancelled = false;
    setIndexLoading(true);

    if (hasFullIndexCache()) {
      fetchIndex()
        .then((data) => {
          if (!cancelled) {
            setIndexData(data);
            setIndexPartial(false);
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
    }

    const t0 = performance.now();
    fetchIndexFirst()
      .then((firstData) => {
        if (cancelled) return;
        const elapsed = performance.now() - t0;
        if (!hasExplicitLowDataPreference() && (elapsed > 1200 || performance.now() > 4500)) {
          persistLowDataRef.current = false;
          setLowDataMode(true);
        }
        setIndexData(firstData);
        setIndexPartial(Boolean(firstData.isPartial));
        setIndexError(null);
        setIndexLoading(false);

        fetchIndex()
          .then((fullData) => {
            if (!cancelled) {
              setIndexData(fullData);
              setIndexPartial(false);
            }
          })
          .catch(() => {
            // Keep partial index if background full fetch fails
          });
      })
      .catch(() => {
        // Fallback directly to full index if index-first.json fails
        fetchIndex()
          .then((fullData) => {
            if (!cancelled) {
              setIndexData(fullData);
              setIndexPartial(false);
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
    persistLowDataRef.current = true;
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

  const toggleGoldTheme = useCallback(() => {
    setGoldTheme((prev) => !prev);
  }, []);

  const markBossSolved = useCallback((bossId: string) => {
    setBossProgress((prev) => {
      if (prev[bossId]) return prev;
      const next = { ...prev, [bossId]: { solvedAt: Date.now() } };
      saveBossProgress(next);
      return next;
    });
  }, []);

  const recordBossSignature = useCallback((sig: BossSignatureRecord) => {
    saveBossSignature(sig);
    setBossSignature(sig);
  }, []);

  const saveLeaderboardProfileRecord = useCallback((profile: LeaderboardProfile) => {
    saveLeaderboardProfile(profile);
    setLeaderboardProfile(profile);
  }, []);

  const recordGradedAttempt = useCallback(
    (itemKey: string, difficulty: number, scoreRatio: number) => {
      const safeDiff = Math.max(1, Math.min(5, Math.round(difficulty || 3)));
      const safeRatio = Math.max(0, Math.min(1, scoreRatio));
      setCultivation((prev) => {
        const existing = prev.items[itemKey];
        const nextItem = existing
          ? {
              difficulty: safeDiff,
              firstTryRatio: existing.firstTryRatio,
              everWrong: existing.everWrong || safeRatio < 1,
              corrected: existing.corrected || (existing.everWrong && safeRatio >= 1),
            }
          : {
              difficulty: safeDiff,
              firstTryRatio: safeRatio,
              everWrong: safeRatio < 1,
              corrected: false,
            };
        const next: CultivationData = {
          totalAttempts: prev.totalAttempts + 1,
          totalCorrectWeighted: prev.totalCorrectWeighted + safeRatio,
          items: { ...prev.items, [itemKey]: nextItem },
        };
        saveCultivation(next);
        return next;
      });
    },
    []
  );

  const recordCorrection = useCallback((itemKey: string, difficulty: number) => {
    const safeDiff = Math.max(1, Math.min(5, Math.round(difficulty || 3)));
    setCultivation((prev) => {
      const existing = prev.items[itemKey];
      if (existing && existing.corrected) return prev;
      if (existing && existing.firstTryRatio >= 1) return prev;
      const nextItem = existing
        ? { ...existing, everWrong: true, corrected: true }
        : { difficulty: safeDiff, firstTryRatio: 0, everWrong: true, corrected: true };
      const next: CultivationData = {
        ...prev,
        items: { ...prev.items, [itemKey]: nextItem },
      };
      saveCultivation(next);
      return next;
    });
  }, []);

  const replaceProgress = useCallback(
    (
      next: UserProgressMap,
      nextNotes: NotesProgressMap = {},
      nextExams: ExamRecord[] = [],
      nextBoss: BossProgressMap = {},
      nextSig: BossSignatureRecord | null = null,
      nextCultivation: CultivationData | null = null,
      nextLbProfile: LeaderboardProfile | null = null
    ) => {
      saveProgress(next);
      setProgress(next);
      saveNotesProgress(nextNotes);
      setNotesProgress(nextNotes);
      saveExamHistory(nextExams);
      setExamHistory(nextExams);
      saveBossProgress(nextBoss);
      setBossProgress(nextBoss);
      saveBossSignature(nextSig);
      setBossSignature(nextSig);
      const cult = nextCultivation ?? emptyCultivationData();
      saveCultivation(cult);
      setCultivation(cult);
      saveLeaderboardProfile(nextLbProfile);
      setLeaderboardProfile(nextLbProfile);
    },
    []
  );

  const mergeProgress = useCallback(
    (
      incoming: UserProgressMap,
      incomingNotes: NotesProgressMap = {},
      incomingExams: ExamRecord[] = [],
      incomingBoss: BossProgressMap = {},
      incomingSig: BossSignatureRecord | null = null,
      incomingCultivation: CultivationData | null = null,
      incomingLbProfile: LeaderboardProfile | null = null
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

      if (Object.keys(incomingBoss).length > 0) {
        setBossProgress((prev) => {
          const next = { ...prev, ...incomingBoss };
          saveBossProgress(next);
          return next;
        });
      }

      if (incomingSig) {
        setBossSignature((prev) => {
          if (prev) return prev;
          saveBossSignature(incomingSig);
          return incomingSig;
        });
      }

      if (incomingCultivation && incomingCultivation.totalAttempts > 0) {
        setCultivation((prev) => {
          if (prev.totalAttempts >= incomingCultivation.totalAttempts) return prev;
          saveCultivation(incomingCultivation);
          return incomingCultivation;
        });
      }

      if (incomingLbProfile) {
        setLeaderboardProfile((prev) => {
          if (prev) return prev;
          saveLeaderboardProfile(incomingLbProfile);
          return incomingLbProfile;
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
    saveBossProgress({});
    setBossProgress({});
    saveBossSignature(null);
    setBossSignature(null);
    const emptyCult = emptyCultivationData();
    saveCultivation(emptyCult);
    setCultivation(emptyCult);
    saveLeaderboardProfile(null);
    setLeaderboardProfile(null);
    setGoldTheme(false);
    applyGoldTheme(false);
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
        indexPartial,
        indexError,
        reloadIndex,
        progress,
        notesProgress,
        examHistory,
        bossProgress,
        bossSignature,
        recordBossSignature,
        cultivation,
        cultivationSummary,
        recordGradedAttempt,
        recordCorrection,
        leaderboardProfile,
        saveLeaderboardProfileRecord,
        allBossesCleared,
        goldThemeUnlocked,
        goldTheme,
        toggleGoldTheme,
        markBossSolved,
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
