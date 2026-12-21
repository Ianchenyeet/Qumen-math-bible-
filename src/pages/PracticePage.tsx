import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardCheck,
  Clock,
  FileDown,
  History,
  LayoutList,
  Lightbulb,
  Pause,
  PenTool,
  Play,
  PlusCircle,
  Share2,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { ExamPrintSheet, type PrintMode } from '../components/ExamPrintSheet';
import { FillBlankInput } from '../components/FillBlankInput';
import { NetworkErrorCard, PageSkeleton } from '../components/LoadingSkeleton';
import { MathContent } from '../components/MathContent';
import { SealStamp } from '../components/SealStamp';

const ScratchpadCanvas = lazy(() =>
  import('../components/ScratchpadCanvas').then((m) => ({ default: m.ScratchpadCanvas }))
);
import { useApp } from '../context/AppContext';
import {
  fetchQuestionById,
  fetchVolumeMap,
  inferVolumeFromId,
  recordGlobalSolved,
} from '../lib/dataLoader';
import {
  computeExamScore100,
  getFillSpec,
  gradeFillBlanks,
  gradeMultiChoiceGsat,
} from '../lib/grading';
import { getExamWuxiaComment } from '../lib/wuxia';
import type {
  ExamItemRecord,
  ExamItemVersion,
  ExamRecord,
  Question,
  QuestionSection,
  StatusFilter,
} from '../types/question';

type ReviewFilter = 'all' | 'wrong' | 'corrected';
type TypeGroup = 'choice' | 'fill' | 'calc';

const TYPE_GROUP_OPTIONS: Array<{ key: TypeGroup; label: string }> = [
  { key: 'choice', label: '選擇題（單選／多選）' },
  { key: 'fill', label: '填充題' },
  { key: 'calc', label: '計算／證明題' },
];

function resolveSection(q: Question, version: ExamItemVersion): QuestionSection {
  if (version === 'A') return q.variants.find((v) => v.key === 'A') ?? q.original;
  if (version === 'B') return q.variants.find((v) => v.key === 'B') ?? q.original;
  return q.original;
}

function versionLabel(version: ExamItemVersion): string {
  if (version === 'original') return '原題';
  return `變體 ${version}`;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PracticePage() {
  const {
    indexData,
    indexLoading,
    indexError,
    reloadIndex,
    progress,
    toggleQuestionFlag,
    examHistory,
    saveExam,
    deleteExam,
    cultivation,
    recordGradedAttempt,
    recordCorrection,
  } = useApp();
  const [searchParams] = useSearchParams();

  const [homeTab, setHomeTab] = useState<'new' | 'history'>('new');
  const [selectedVolumes, setSelectedVolumes] = useState<number[]>([1, 2, 3]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>(() => {
    const ch = searchParams.get('chapter');
    return ch ? [ch] : [];
  });
  const [customCountInput, setCustomCountInput] = useState<string>('10');
  const [selectedTypeGroups, setSelectedTypeGroups] = useState<TypeGroup[]>([
    'choice',
    'fill',
    'calc',
  ]);
  const [statusPool, setStatusPool] = useState<StatusFilter>(() => {
    const p = searchParams.get('pool');
    return p === 'wrong' || p === 'unseen' || p === 'bookmarked' || p === 'mastered' ? p : 'all';
  });
type TimerPace = 'standard' | 'relaxed' | 'sprint';

const DIFFICULTY_MINUTES_BY_PACE: Record<TimerPace, Record<number, number>> = {
  standard: { 1: 2, 2: 3.5, 3: 5, 4: 7, 5: 9 },
  relaxed: { 1: 3, 2: 5, 3: 7, 4: 9, 5: 12 },
  sprint: { 1: 1.5, 2: 2.5, 3: 3.5, 4: 5, 5: 7 },
};

const TIMER_PACE_META: Array<{ key: TimerPace; label: string; desc: string }> = [
  { key: 'standard', label: '標準（仿學測）', desc: '★1: 2分 · ★2: 3.5分 · ★3: 5分 · ★4: 7分 · ★5: 9分' },
  { key: 'relaxed', label: '從容（練習）', desc: '★1: 3分 · ★2: 5分 · ★3: 7分 · ★4: 9分 · ★5: 12分' },
  { key: 'sprint', label: '衝刺（高壓）', desc: '★1: 1.5分 · ★2: 2.5分 · ★3: 3.5分 · ★4: 5分 · ★5: 7分' },
];

  const [selectedDifficulties, setSelectedDifficulties] = useState<number[]>([]);
  const [includeVariants, setIncludeVariants] = useState<boolean>(true);
  const [timerMode, setTimerMode] = useState<'none' | 'dynamic' | 'fixed'>('none');
  const [timerPace, setTimerPace] = useState<TimerPace>('standard');
  const [durationMinutes, setDurationMinutes] = useState<number>(0);
  const [examTitleInput, setExamTitleInput] = useState<string>('');
  const [examViewMode, setExamViewMode] = useState<'list' | 'single'>(() => {
    try {
      return localStorage.getItem('qumen_exam_view_mode') === 'single' ? 'single' : 'list';
    } catch {
      return 'list';
    }
  });
  const [currentVisiblePos, setCurrentVisiblePos] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem('qumen_exam_view_mode', examViewMode);
    } catch {
      // ignore
    }
  }, [examViewMode]);

  const [loadingExam, setLoadingExam] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [questionsMap, setQuestionsMap] = useState<Map<string, Question>>(new Map());
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  useEffect(() => {
    setCurrentVisiblePos(0);
  }, [activeExamId, reviewFilter]);
  const [openHints, setOpenHints] = useState<Set<string>>(new Set());
  const [openExplanations, setOpenExplanations] = useState<Set<string>>(new Set());
  const [openScratchpads, setOpenScratchpads] = useState<Set<string>>(new Set());
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [timeUpNotified, setTimeUpNotified] = useState<boolean>(false);
  const [copiedExamLink, setCopiedExamLink] = useState<boolean>(false);
  const [copiedAiKey, setCopiedAiKey] = useState<string | null>(null);
  const [printMode, setPrintMode] = useState<PrintMode>(null);

  useEffect(() => {
    const ch = searchParams.get('chapter');
    const pool = searchParams.get('pool');
    if (ch) {
      setSelectedChapters([ch]);
      setHomeTab('new');
    }
    if (pool === 'wrong' || pool === 'unseen' || pool === 'bookmarked' || pool === 'mastered') {
      setStatusPool(pool);
      setHomeTab('new');
    }
  }, [searchParams]);

  // Auto-open shared exam link: /practice?items=V1-022:original,V2-101:A&title=...
  useEffect(() => {
    const itemsParam = searchParams.get('items');
    if (!itemsParam || !itemsParam.trim()) return;

    const tokens = itemsParam
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 50);
    if (tokens.length === 0) return;

    const sharedItems: ExamItemRecord[] = [];
    for (const tok of tokens) {
      const [rawId, rawVer] = tok.split(':');
      const qId = (rawId ?? '').trim();
      const vol = inferVolumeFromId(qId);
      if (!qId || !vol) continue;
      const version: ExamItemVersion =
        rawVer === 'A' || rawVer === 'B' ? rawVer : 'original';
      sharedItems.push({
        key: `${qId}#${version}`,
        questionId: qId,
        volume: vol,
        chapter: '',
        version,
      });
    }
    if (sharedItems.length === 0) return;

    const sharedTitle =
      searchParams.get('title') || `分享模擬試卷（${sharedItems.length} 題）`;
    const newExam: ExamRecord = {
      id: `EXAM-SHARED-${Date.now()}`,
      title: sharedTitle,
      createdAt: Date.now(),
      status: 'in_progress',
      includeVariants: true,
      volumes: [...new Set(sharedItems.map((i) => i.volume))],
      chapters: [],
      items: sharedItems,
    };
    saveExam(newExam);
    setActiveExamId(newExam.id);
  }, [searchParams]);

  const activeExam = useMemo(
    () => examHistory.find((e) => e.id === activeExamId) ?? null,
    [examHistory, activeExamId]
  );

  // Load full question data whenever activeExam changes
  useEffect(() => {
    if (!activeExam) return;
    let cancelled = false;
    setLoadingExam(true);
    setLoadError(null);

    const neededVols = [...new Set(activeExam.items.map((i) => i.volume))];
    Promise.all(neededVols.map((v) => fetchVolumeMap(v)))
      .then((maps) => {
        if (cancelled) return;
        const merged = new Map<string, Question>();
        for (const m of maps) {
          for (const [k, q] of m.entries()) merged.set(k, q);
        }
        setQuestionsMap(merged);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : '載入考卷題目失敗');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingExam(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeExamId]);

  // Reset printMode on afterprint
  useEffect(() => {
    const onAfterPrint = () => setPrintMode(null);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  // Live countdown timer when exam is in progress with durationMinutes
  useEffect(() => {
    if (!activeExam || activeExam.status !== 'in_progress' || !activeExam.durationMinutes || timerPaused) {
      return;
    }
    const interval = window.setInterval(() => {
      const nextElapsed = (activeExam.elapsedSeconds ?? 0) + 1;
      saveExam({ ...activeExam, elapsedSeconds: nextElapsed });
      const totalSec = activeExam.durationMinutes! * 60;
      if (nextElapsed >= totalSec && !timeUpNotified) {
        setTimeUpNotified(true);
        window.alert('測驗時間已到！你可以立即交卷批改，或繼續完成作答後再交卷。');
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeExam, timerPaused, timeUpNotified, saveExam]);

  const availableChapters = useMemo(() => {
    if (!indexData) return [];
    const set = new Set<string>();
    for (const v of selectedVolumes) {
      for (const ch of indexData.chaptersByVolume[String(v)] ?? []) {
        set.add(ch);
      }
    }
    return [...set];
  }, [indexData, selectedVolumes]);

  const candidateItems = useMemo(() => {
    if (!indexData) return [];
    return indexData.items.filter((item) => {
      if (!selectedVolumes.includes(item.volume)) return false;
      if (selectedChapters.length > 0 && !selectedChapters.includes(item.chapter)) return false;

      const isChoice = item.questionType === '單選' || item.questionType === '多選';
      const isCalc = item.questionType === '計算';
      const isFill = !isChoice && !isCalc;
      if (isChoice && !selectedTypeGroups.includes('choice')) return false;
      if (isFill && !selectedTypeGroups.includes('fill')) return false;
      if (isCalc && !selectedTypeGroups.includes('calc')) return false;
      if (selectedDifficulties.length > 0 && !selectedDifficulties.includes(item.difficulty)) {
        return false;
      }

      const st = progress[item.id];
      if (statusPool === 'unseen' && st && (st.mastered || st.wrong || st.bookmarked)) return false;
      if (statusPool === 'mastered' && !st?.mastered) return false;
      if (statusPool === 'wrong' && !st?.wrong) return false;
      if (statusPool === 'bookmarked' && !st?.bookmarked) return false;

      return true;
    });
  }, [
    indexData,
    selectedVolumes,
    selectedChapters,
    selectedTypeGroups,
    selectedDifficulties,
    statusPool,
    progress,
  ]);

  // Track every question/variant slot the user has already attempted (via graded exams or single-question practice)
  const attemptedVersionKeys = useMemo(() => {
    const set = new Set<string>(Object.keys(cultivation.items));
    for (const ex of examHistory) {
      if (ex.status !== 'graded') continue;
      for (const it of ex.items) {
        const answered =
          (it.userChoice && it.userChoice.length > 0) ||
          (it.userBlanks && it.userBlanks.some((b) => b.trim().length > 0)) ||
          Boolean(it.userText && it.userText.trim().length > 0) ||
          it.grade === 'correct' ||
          it.grade === 'wrong';
        if (answered) set.add(it.key);
      }
    }
    return set;
  }, [cultivation.items, examHistory]);

  // Exact unique candidate slots: each original + variant A + variant B counts as 1 distinct item
  const candidatePool = useMemo(() => {
    const pool: Array<{
      key: string;
      questionId: string;
      volume: number;
      chapter: string;
      difficulty: number;
      version: ExamItemVersion;
    }> = [];

    for (const item of candidateItems) {
      const origKey = `${item.id}#original`;
      if (!(statusPool === 'unseen' && attemptedVersionKeys.has(origKey))) {
        pool.push({
          key: origKey,
          questionId: item.id,
          volume: item.volume,
          chapter: item.chapter,
          difficulty: item.difficulty,
          version: 'original',
        });
      }
      if (includeVariants) {
        if (item.variantTitles.length >= 1) {
          const aKey = `${item.id}#A`;
          if (!(statusPool === 'unseen' && attemptedVersionKeys.has(aKey))) {
            pool.push({
              key: aKey,
              questionId: item.id,
              volume: item.volume,
              chapter: item.chapter,
              difficulty: item.difficulty,
              version: 'A',
            });
          }
        }
        if (item.variantTitles.length >= 2) {
          const bKey = `${item.id}#B`;
          if (!(statusPool === 'unseen' && attemptedVersionKeys.has(bKey))) {
            pool.push({
              key: bKey,
              questionId: item.id,
              volume: item.volume,
              chapter: item.chapter,
              difficulty: item.difficulty,
              version: 'B',
            });
          }
        }
      }
    }
    return pool;
  }, [candidateItems, includeVariants, statusPool, attemptedVersionKeys]);

  const maxPoolSize = candidatePool.length;
  const parsedCount = Number.parseInt(customCountInput, 10);
  const isCountValid =
    Number.isFinite(parsedCount) && parsedCount >= 1 && parsedCount <= maxPoolSize;

  const estimatedDynamicMinutes = useMemo(() => {
    if (!isCountValid || candidatePool.length === 0) return null;
    const table = DIFFICULTY_MINUTES_BY_PACE[timerPace];
    const totalPoolMins = candidatePool.reduce((sum, p) => sum + (table[p.difficulty] ?? table[3]), 0);
    const avg = totalPoolMins / candidatePool.length;
    return Math.max(1, Math.ceil(avg * parsedCount));
  }, [candidatePool, isCountValid, parsedCount, timerPace]);

  const toggleVolume = (v: number) => {
    setSelectedVolumes((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v].sort((a, b) => a - b)
    );
  };

  const toggleChapter = (ch: string) => {
    setSelectedChapters((prev) =>
      prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]
    );
  };

  const toggleTypeGroup = (tg: TypeGroup) => {
    setSelectedTypeGroups((prev) =>
      prev.includes(tg) ? prev.filter((x) => x !== tg) : [...prev, tg]
    );
  };

  const toggleDifficulty = (d: number) => {
    setSelectedDifficulties((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d].sort((a, b) => a - b)
    );
  };

  const handleGenerateExam = async () => {
    if (!isCountValid || maxPoolSize === 0) return;
    setLoadingExam(true);
    setLoadError(null);
    try {
      const picked = shuffleArray(candidatePool).slice(0, parsedCount);
      const neededVols = [...new Set(picked.map((p) => p.volume))];
      const maps = await Promise.all(neededVols.map((v) => fetchVolumeMap(v)));
      const merged = new Map<string, Question>();
      for (const m of maps) {
        for (const [k, q] of m.entries()) merged.set(k, q);
      }

      // Fallback ensure all picked questions exist
      for (const p of picked) {
        if (!merged.has(p.questionId)) {
          const q = await fetchQuestionById(p.questionId, p.volume);
          if (q) merged.set(q.id, q);
        }
      }

      const defaultTitle =
        examTitleInput.trim() ||
        (statusPool === 'wrong'
          ? `錯題本特訓卷（${parsedCount} 題）`
          : selectedChapters.length === 1
            ? `${selectedChapters[0]} 模擬測驗（${parsedCount} 題）`
            : `綜合模擬考卷（${parsedCount} 題）`);

      const computedDurationMinutes =
        timerMode === 'dynamic'
          ? Math.max(
              1,
              Math.ceil(
                picked.reduce(
                  (sum, p) =>
                    sum +
                    (DIFFICULTY_MINUTES_BY_PACE[timerPace][p.difficulty] ??
                      DIFFICULTY_MINUTES_BY_PACE[timerPace][3]),
                  0
                )
              )
            )
          : timerMode === 'fixed' && durationMinutes > 0
            ? durationMinutes
            : undefined;

      const newExam: ExamRecord = {
        id: `EXAM-${Date.now()}`,
        title: defaultTitle,
        createdAt: Date.now(),
        status: 'in_progress',
        includeVariants,
        durationMinutes: computedDurationMinutes,
        elapsedSeconds: 0,
        volumes: [...selectedVolumes],
        chapters: [...selectedChapters],
        items: picked.map((p) => ({
          key: p.key,
          questionId: p.questionId,
          volume: p.volume,
          chapter: p.chapter,
          version: p.version,
        })),
      };

      setQuestionsMap(merged);
      saveExam(newExam);
      setActiveExamId(newExam.id);
      setReviewFilter('all');
      setOpenHints(new Set());
      setOpenExplanations(new Set());
      setOpenScratchpads(new Set());
      setTimerPaused(false);
      setTimeUpNotified(false);
    } catch (err: unknown) {
      setLoadError(err instanceof Error ? err.message : '生成考卷失敗，請重試');
    } finally {
      setLoadingExam(false);
    }
  };

  const updateExamItem = (key: string, updater: (item: ExamItemRecord) => ExamItemRecord) => {
    if (!activeExam) return;
    const updated: ExamRecord = {
      ...activeExam,
      items: activeExam.items.map((it) => (it.key === key ? updater(it) : it)),
    };
    saveExam(updated);
  };

  const handleToggleChoice = (item: ExamItemRecord, label: string, mode: 'single' | 'multi') => {
    if (!activeExam || activeExam.status !== 'in_progress') return;
    updateExamItem(item.key, (cur) => {
      const prev = cur.userChoice ?? [];
      if (mode === 'single') {
        return { ...cur, userChoice: prev.includes(label) ? [] : [label] };
      }
      const next = prev.includes(label)
        ? prev.filter((l) => l !== label)
        : [...prev, label];
      return { ...cur, userChoice: next };
    });
  };

  const handleSubmitAndGrade = () => {
    if (!activeExam) return;
    const unansweredCount = activeExam.items.filter((it) => {
      const q = questionsMap.get(it.questionId);
      if (!q) return false;
      const sec = resolveSection(q, it.version);
      if (sec.interactiveMode === 'single' || sec.interactiveMode === 'multi') {
        return !it.userChoice || it.userChoice.length === 0;
      }
      if (sec.interactiveMode === 'proof') {
        return !it.userText || !it.userText.trim();
      }
      return !it.userBlanks || it.userBlanks.every((b) => !b.trim());
    }).length;

    if (
      unansweredCount > 0 &&
      !window.confirm(`尚有 ${unansweredCount} 題未作答，確定要現在交卷並自動批改嗎？`)
    ) {
      return;
    }

    const gradedItems: ExamItemRecord[] = activeExam.items.map((it) => {
      const q = questionsMap.get(it.questionId);
      if (!q) return { ...it, grade: 'wrong' };
      const sec = resolveSection(q, it.version);

      if (sec.interactiveMode === 'single') {
        const correctSet = new Set(sec.correctOptions ?? []);
        const userSet = new Set(it.userChoice ?? []);
        const isCorrect =
          correctSet.size > 0 &&
          correctSet.size === userSet.size &&
          [...correctSet].every((c) => userSet.has(c));
        return { ...it, grade: isCorrect ? 'correct' : 'wrong', scoreRatio: isCorrect ? 1 : 0 };
      }

      if (sec.interactiveMode === 'multi') {
        const gsat = gradeMultiChoiceGsat(
          it.userChoice,
          sec.correctOptions ?? [],
          sec.options?.length ?? 5
        );
        return { ...it, grade: gsat.grade, scoreRatio: gsat.scoreRatio };
      }

      if (sec.interactiveMode === 'proof') {
        return { ...it, grade: 'ungraded', scoreRatio: 0 };
      }

      const fillSpec = getFillSpec(sec);
      const fillRes = gradeFillBlanks(it.userBlanks, fillSpec.fillBlanks);
      return {
        ...it,
        grade: fillRes.isAllCorrect ? 'correct' : 'wrong',
        scoreRatio: fillRes.isAllCorrect ? 1 : 0,
      };
    });

    const gradedExam: ExamRecord = {
      ...activeExam,
      status: 'graded',
      submittedAt: Date.now(),
      items: gradedItems,
    };
    saveExam(gradedExam);
    const answeredItems = gradedItems.filter(
      (it) =>
        (it.userChoice && it.userChoice.length > 0) ||
        (it.userBlanks && it.userBlanks.some((b) => b.trim().length > 0)) ||
        Boolean(it.userText && it.userText.trim().length > 0)
    );
    const answeredCount = answeredItems.length;
    if (answeredCount > 0) {
      const answeredCorrect = answeredItems.filter((it) => it.grade === 'correct').length;
      const answeredWrong = answeredItems.filter((it) => it.grade === 'wrong').length;
      void recordGlobalSolved(answeredCount, 'exam', answeredCorrect, answeredWrong);
      for (const it of answeredItems) {
        if (it.grade === 'ungraded') continue;
        const diff = questionsMap.get(it.questionId)?.difficulty ?? 3;
        const ratio = it.scoreRatio ?? (it.grade === 'correct' ? 1 : 0);
        recordGradedAttempt(it.key, diff, ratio);
      }
    }
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerPrint = (mode: 'questions' | 'answers') => {
    if (
      mode === 'answers' &&
      activeExam?.status === 'in_progress' &&
      !window.confirm('本試卷尚未交卷，確定要先下載／列印「解答與解析卷 PDF」嗎？')
    ) {
      return;
    }
    setPrintMode(mode);
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        window.print();
      }, 90);
    });
  };

  const handleShareExam = async () => {
    if (!activeExam) return;
    const itemsParam = activeExam.items.map((i) => `${i.questionId}:${i.version}`).join(',');
    const url = `${window.location.origin}/practice?items=${encodeURIComponent(
      itemsParam
    )}&title=${encodeURIComponent(activeExam.title)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedExamLink(true);
      window.setTimeout(() => setCopiedExamLink(false), 2000);
    } catch {
      window.prompt('複製分享考卷連結：', url);
    }
  };

  const handleCopyItemForAi = async (item: ExamItemRecord, q: Question, sec: QuestionSection) => {
    const url = `${window.location.origin}/q/${encodeURIComponent(q.id)}${
      item.version !== 'original' ? `?v=${item.version}` : ''
    }`;
    const opts =
      sec.options && sec.options.length > 0
        ? `\n選項：\n${sec.options.map((o) => `(${o.label}) ${o.content}`).join('\n')}`
        : '';
    const myAns =
      sec.interactiveMode === 'single' || sec.interactiveMode === 'multi'
        ? `我的選擇：${(item.userChoice ?? []).join(', ') || '未作答'}`
        : sec.interactiveMode === 'proof'
          ? `我的證明筆記：${item.userText || '未作答'}`
          : `我的填入：${(item.userBlanks ?? []).join(' / ') || '未作答'}`;

    const promptText = [
      `請幫我檢討這題《瞿門秘笈》題目（${q.id} · ${versionLabel(item.version)}｜${q.chapter}）：`,
      `題目連結：${url}`,
      `題幹：\n${sec.stem}${opts}`,
      myAns,
      `參考答案：${sec.answer}`,
      sec.explanation ? `參考解析：\n${sec.explanation}` : '',
      '請針對我的作答指出可能盲點並講解關鍵步驟。',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedAiKey(item.key);
      window.setTimeout(() => setCopiedAiKey(null), 2000);
    } catch {
      window.prompt('複製給 AI 的提問內容：', promptText);
    }
  };

  if (indexLoading) {
    return <PageSkeleton cards={4} />;
  }

  if (indexError || !indexData) {
    return (
      <NetworkErrorCard
        message={indexError ?? '無法載入題庫索引'}
        onRetry={reloadIndex}
      />
    );
  }

  // ==================== ACTIVE EXAM VIEW (IN PROGRESS OR GRADED) ====================
  if (activeExam) {
    if (loadingExam) {
      return <PageSkeleton cards={4} />;
    }
    if (loadError) {
      return (
        <NetworkErrorCard
          message={loadError}
          onRetry={() => setActiveExamId(activeExam.id)}
        />
      );
    }

    const isGraded = activeExam.status === 'graded';
    const answeredCount = activeExam.items.filter((it) => {
      const q = questionsMap.get(it.questionId);
      if (!q) return false;
      const sec = resolveSection(q, it.version);
      if (sec.interactiveMode === 'single' || sec.interactiveMode === 'multi') {
        return Boolean(it.userChoice && it.userChoice.length > 0);
      }
      if (sec.interactiveMode === 'proof') {
        return Boolean(it.userText && it.userText.trim().length > 0);
      }
      return Boolean(it.userBlanks && it.userBlanks.some((b) => b.trim().length > 0));
    }).length;

    const correctCount = activeExam.items.filter((i) => i.grade === 'correct').length;
    const wrongCount = activeExam.items.filter((i) => i.grade === 'wrong').length;
    const score100 = computeExamScore100(activeExam.items);
    const correctedCount = activeExam.items.filter((i) => i.corrected).length;

    const visibleItems = activeExam.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!isGraded || reviewFilter === 'all') return true;
        if (reviewFilter === 'wrong') return item.grade === 'wrong';
        if (reviewFilter === 'corrected') return Boolean(item.corrected);
        return true;
      });

    const safePos = Math.min(currentVisiblePos, Math.max(0, visibleItems.length - 1));
    const renderedItems =
      examViewMode === 'single'
        ? visibleItems[safePos]
          ? [visibleItems[safePos]]
          : []
        : visibleItems;

    return (
      <>
        <div className="space-y-5 no-print">
          {/* Top Exam Toolbar */}
          <div className="classical-frame rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveExamId(null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-xs font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>考卷列表</span>
                </button>
                <h1 className="font-serif-tc font-bold text-base sm:text-lg truncate">
                  {activeExam.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareExam}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc cursor-pointer"
                >
                  {copiedExamLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                      <span className="text-[var(--jade-green)] font-semibold">已複製考卷連結</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-[var(--gold-ochre)]" />
                      <span>分享考卷</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => triggerPrint('questions')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-[var(--mineral-blue)]" />
                  <span>下載題目卷 PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerPrint('answers')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-[var(--seal-red)]" />
                  <span>下載解答解析卷 PDF</span>
                </button>
              </div>
            </div>

            {!isGraded ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-ink)]/60 text-xs text-[var(--text-muted)]">
                <span className="font-serif-tc">
                  作答模式：寫完後按下「交卷並一次批改」，才會顯示對錯與詳解。
                </span>
                <div className="flex items-center gap-3 tabular-nums">
                  {activeExam.durationMinutes && (() => {
                    const rem = Math.max(
                      0,
                      activeExam.durationMinutes * 60 - (activeExam.elapsedSeconds ?? 0)
                    );
                    const mm = String(Math.floor(rem / 60)).padStart(2, '0');
                    const ss = String(rem % 60).padStart(2, '0');
                    return (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-ink)] font-mono">
                        <Clock className="w-3.5 h-3.5 text-[var(--seal-red)]" />
                        <span className={rem <= 60 ? 'text-[var(--seal-red)] font-bold' : ''}>
                          {mm}:{ss}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTimerPaused((p) => !p)}
                          title={timerPaused ? '繼續計時' : '暫停計時'}
                          className="ml-0.5 text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
                        >
                          {timerPaused ? (
                            <Play className="w-3 h-3" />
                          ) : (
                            <Pause className="w-3 h-3" />
                          )}
                        </button>
                      </span>
                    );
                  })()}
                  <span className="font-semibold text-[var(--text-ink)]">
                    已填寫 {answeredCount} / {activeExam.items.length} 題
                  </span>
                </div>
              </div>
            ) : (
              <div className="pt-3 border-t border-[var(--border-ink)]/60 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="p-2.5 rounded-sm bg-[var(--jade-green)]/10 border border-[var(--jade-green)]/30">
                    <div className="text-[11px] font-serif-tc text-[var(--jade-green)]">答對</div>
                    <div className="text-lg font-bold tabular-nums text-[var(--jade-green)]">
                      {correctCount}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[var(--seal-red)]/10 border border-[var(--seal-red)]/30">
                    <div className="text-[11px] font-serif-tc text-[var(--seal-red)]">答錯</div>
                    <div className="text-lg font-bold tabular-nums text-[var(--seal-red)]">
                      {wrongCount}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[var(--gold-ochre)]/10 border border-[var(--gold-ochre)]/30">
                    <div className="text-[11px] font-serif-tc text-[var(--gold-ochre)]">
                      仿學測得分
                    </div>
                    <div className="text-lg font-bold tabular-nums text-[var(--gold-ochre)]">
                      {score100} 分
                    </div>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[var(--mineral-blue)]/10 border border-[var(--mineral-blue)]/30">
                    <div className="text-[11px] font-serif-tc text-[var(--mineral-blue)]">
                      已訂正
                    </div>
                    <div className="text-lg font-bold tabular-nums text-[var(--mineral-blue)]">
                      {correctedCount}
                    </div>
                  </div>
                </div>
                <p className="text-xs font-serif-tc text-[var(--text-muted)] text-center sm:text-left">
                  江湖評語：<span className="text-[var(--text-ink)] font-medium">{getExamWuxiaComment(score100)}</span>
                </p>

                {/* Review Filter Pills */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {(
                    [
                      ['all', `全部 (${activeExam.items.length})`],
                      ['wrong', `只看錯題 (${wrongCount})`],
                      ['corrected', `已訂正 (${correctedCount})`],
                    ] as Array<[ReviewFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setReviewFilter(key)}
                      className={`px-3 py-1 rounded-sm border font-serif-tc cursor-pointer ${
                        reviewFilter === key
                          ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                          : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* View Mode Toggle + Quick Number Jump Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border-ink)]/50">
              <div className="inline-flex rounded-sm border border-[var(--border-ink)] overflow-hidden text-xs font-serif-tc">
                <button
                  type="button"
                  onClick={() => setExamViewMode('list')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 cursor-pointer transition-colors ${
                    examViewMode === 'list'
                      ? 'bg-[var(--mineral-blue)] text-[#faf7f0]'
                      : 'bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                  <span>全部清單</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExamViewMode('single')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 border-l border-[var(--border-ink)] cursor-pointer transition-colors ${
                    examViewMode === 'single'
                      ? 'bg-[var(--mineral-blue)] text-[#faf7f0]'
                      : 'bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>逐題顯示</span>
                </button>
              </div>
              {examViewMode === 'single' && visibleItems.length > 0 && (
                <span className="text-xs font-serif-tc text-[var(--text-muted)] tabular-nums">
                  第 <strong className="text-[var(--text-ink)]">{safePos + 1}</strong> / {visibleItems.length} 題
                </span>
              )}
            </div>

            {/* Quick Number Jump Strip */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeExam.items.map((it, idx) => {
                const q = questionsMap.get(it.questionId);
                const sec = q ? resolveSection(q, it.version) : null;
                const isChoice =
                  sec && (sec.interactiveMode === 'single' || sec.interactiveMode === 'multi');
                const filled = isChoice
                  ? Boolean(it.userChoice && it.userChoice.length > 0)
                  : sec?.interactiveMode === 'proof'
                    ? Boolean(it.userText && it.userText.trim().length > 0)
                    : Boolean(it.userBlanks && it.userBlanks.some((b) => b.trim().length > 0));

                let pillStyle = filled
                  ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-ink)]';

                if (isGraded) {
                  if (it.grade === 'correct') {
                    pillStyle = 'bg-[var(--jade-green)] text-[#faf7f0] border-[var(--jade-green)]';
                  } else if (it.grade === 'wrong') {
                    pillStyle = 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]';
                  } else {
                    pillStyle =
                      'bg-[var(--gold-ochre)]/20 text-[var(--gold-ochre)] border-[var(--gold-ochre)]';
                  }
                }

                const isCurrentSingle =
                  examViewMode === 'single' &&
                  visibleItems[safePos]?.item.key === it.key;

                return (
                  <button
                    key={it.key}
                    type="button"
                    onClick={() => {
                      if (examViewMode === 'single') {
                        const foundPos = visibleItems.findIndex((v) => v.item.key === it.key);
                        if (foundPos >= 0) {
                          setCurrentVisiblePos(foundPos);
                        } else {
                          setReviewFilter('all');
                          setCurrentVisiblePos(idx);
                        }
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        document
                          .getElementById(`exam-q-${idx + 1}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`w-7 h-7 rounded-sm border text-xs font-mono font-semibold tabular-nums cursor-pointer ${pillStyle} ${
                      isCurrentSingle
                        ? 'ring-2 ring-[var(--gold-ochre)] ring-offset-1 ring-offset-[var(--bg-card)]'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-5">
            {renderedItems.map(({ item, idx }) => {
              const q = questionsMap.get(item.questionId);
              if (!q) return null;
              const sec = resolveSection(q, item.version);
              const isChoice = sec.interactiveMode === 'single' || sec.interactiveMode === 'multi';
              const globalStatus = progress[q.id] ?? {};
              const hintOpen = openHints.has(item.key);
              const expOpen = openExplanations.has(item.key);

              return (
                <article
                  key={item.key}
                  id={`exam-q-${idx + 1}`}
                  className="classical-frame classical-corner-frame rounded-md overflow-hidden scroll-mt-20"
                >
                  {/* Question Header */}
                  <div className="px-5 py-3 border-b border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <SealStamp
                        text={`第${idx + 1}題`}
                        size="sm"
                        variant="solid"
                        className="font-serif-tc"
                      />
                      <span className="font-mono font-semibold text-[var(--text-ink)]">
                        {q.id}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--mineral-blue)] font-serif-tc">
                        {versionLabel(item.version)}
                      </span>
                      <span className="font-serif-tc text-[var(--text-muted)]">{q.chapter}</span>
                      <span className="text-[var(--text-muted)]">· {q.questionType}</span>
                    </div>

                    {isGraded && (
                      <div className="flex items-center gap-2 text-xs font-serif-tc font-semibold">
                        {item.grade === 'correct' && (
                          <span className="text-[var(--jade-green)] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 答對
                          </span>
                        )}
                        {item.grade === 'wrong' && (
                          <span className="text-[var(--seal-red)] inline-flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {typeof item.scoreRatio === 'number' && item.scoreRatio > 0
                              ? `部分給分 ${Math.round(item.scoreRatio * 100)}%`
                              : '答錯'}
                          </span>
                        )}
                        {item.grade === 'ungraded' && (
                          <span className="text-[var(--gold-ochre)]">證明題待自評</span>
                        )}
                        {item.corrected && (
                          <span className="px-1.5 py-0.5 rounded-sm bg-[var(--mineral-blue)]/15 text-[var(--mineral-blue)]">
                            已訂正
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Stem & Options */}
                  <div className="p-5 sm:p-6 space-y-4">
                    {!isGraded && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/55 text-[11px] font-serif-tc text-[var(--text-muted)] select-none">
                        <span>測驗中 · 未交卷（請獨立作答，交卷後方可對答與檢討）</span>
                      </div>
                    )}
                    <div className={!isGraded ? 'select-none' : ''}>
                      <MathContent content={sec.stem} className="text-base" />
                    </div>

                    {/* Choice Options */}
                    {isChoice && sec.options && (
                      <div className="space-y-2">
                        {sec.options.map((opt) => {
                          const selected = (item.userChoice ?? []).includes(opt.label);
                          const isCorrectOpt = (sec.correctOptions ?? []).includes(opt.label);

                          let optStyle =
                            'border-[var(--border-ink)] bg-[var(--bg-subtle)]/30 hover:border-[var(--mineral-blue)]';
                          if (isGraded) {
                            if (isCorrectOpt && selected) {
                              optStyle = 'border-[var(--jade-green)] bg-[var(--jade-green)]/12';
                            } else if (isCorrectOpt && !selected) {
                              optStyle = 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/12';
                            } else if (!isCorrectOpt && selected) {
                              optStyle = 'border-[var(--seal-red)] bg-[var(--seal-red)]/12';
                            }
                          } else if (selected) {
                            optStyle =
                              'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/12 ring-1 ring-[var(--mineral-blue)]/30';
                          }

                          return (
                            <button
                              key={opt.label}
                              type="button"
                              disabled={isGraded}
                              onClick={() =>
                                handleToggleChoice(
                                  item,
                                  opt.label,
                                  sec.interactiveMode as 'single' | 'multi'
                                )
                              }
                              className={`w-full text-left flex items-start gap-3 p-3 rounded-md border transition-colors cursor-pointer disabled:cursor-default ${optStyle}`}
                            >
                              <span
                                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif-tc font-bold border ${
                                  selected
                                    ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                                    : 'bg-[var(--bg-card)] text-[var(--text-ink)] border-[var(--border-ink)]'
                                }`}
                              >
                                {opt.label}
                              </span>
                              <div className="flex-1 min-w-0 pt-0.5">
                                <MathContent content={opt.content} />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Non-interactive options (if any) */}
                    {!isChoice && sec.options && sec.options.length > 0 && (
                      <div className="space-y-2">
                        {sec.options.map((opt) => (
                          <div
                            key={opt.label}
                            className="flex items-start gap-3 p-3 rounded-md border border-[var(--border-ink)] bg-[var(--bg-subtle)]/30"
                          >
                            <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif-tc font-bold border border-[var(--border-ink)] bg-[var(--bg-card)]">
                              {opt.label}
                            </span>
                            <div className="flex-1 min-w-0 pt-0.5">
                              <MathContent content={opt.content} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Proof question: free-text input during exam, self-grade after submit */}
                    {!isChoice && sec.interactiveMode === 'proof' && !isGraded && (
                      <div>
                        <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                          證明／作答筆記（交卷後可對照詳解自行批改）：
                        </label>
                        <textarea
                          rows={3}
                          value={item.userText ?? ''}
                          onChange={(e) =>
                            updateExamItem(item.key, (cur) => ({
                              ...cur,
                              userText: e.target.value,
                            }))
                          }
                          placeholder="在此輸入你的證明思路或計算答案⋯⋯"
                          className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/40 text-sm focus:outline-none focus:border-[var(--mineral-blue)]"
                        />
                      </div>
                    )}

                    {/* GSAT Fill-in-the-blank for non-choice, non-proof questions */}
                    {!isChoice && sec.interactiveMode !== 'proof' && (() => {
                      const fillSpec = getFillSpec(sec);
                      return (
                        <FillBlankInput
                          template={fillSpec.fillTemplate}
                          blanks={fillSpec.fillBlanks}
                          values={item.userBlanks ?? []}
                          disabled={isGraded}
                          graded={isGraded}
                          perBlankResults={
                            isGraded
                              ? gradeFillBlanks(item.userBlanks, fillSpec.fillBlanks).perBlank
                              : undefined
                          }
                          onChange={(nextBlanks) =>
                            updateExamItem(item.key, (cur) => ({
                              ...cur,
                              userBlanks: nextBlanks,
                            }))
                          }
                        />
                      );
                    })()}

                    {/* Per-question Hand-written Scratchpad */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenScratchpads((prev) => {
                            const next = new Set(prev);
                            if (next.has(item.key)) next.delete(item.key);
                            else next.add(item.key);
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>
                          {openScratchpads.has(item.key) ? '收合計算紙' : '手寫計算紙'}
                        </span>
                      </button>
                      {openScratchpads.has(item.key) && (
                        <div className="mt-2">
                          <Suspense
                            fallback={
                              <div className="p-4 text-xs font-serif-tc text-[var(--text-muted)]">
                                載入計算紙中⋯⋯
                              </div>
                            }
                          >
                            <ScratchpadCanvas />
                          </Suspense>
                        </div>
                      )}
                    </div>

                    {/* Post-Grading: Answer, Hint, Explanation, Correction */}
                    {isGraded && (
                      <div className="pt-3 border-t border-[var(--border-ink)]/70 space-y-3">
                        <div className="p-3.5 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--jade-green)] bg-[var(--bg-subtle)]/35 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-serif-tc font-bold text-[var(--jade-green)]">
                              完整參考答案
                            </span>
                            {sec.interactiveMode === 'proof' && item.userText && (
                              <span className="text-xs text-[var(--text-muted)]">
                                你的作答：<strong className="text-[var(--text-ink)]">{item.userText}</strong>
                              </span>
                            )}
                          </div>
                          <MathContent content={sec.answer} />
                        </div>

                        {sec.interactiveMode === 'proof' && (
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-serif-tc text-[var(--text-muted)]">證明題自行批改：</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateExamItem(item.key, (cur) => ({ ...cur, grade: 'correct' }))
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border font-serif-tc cursor-pointer ${
                                item.grade === 'correct'
                                  ? 'bg-[var(--jade-green)] text-[#faf7f0] border-[var(--jade-green)]'
                                  : 'border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              判定答對
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateExamItem(item.key, (cur) => ({ ...cur, grade: 'wrong' }))
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border font-serif-tc cursor-pointer ${
                                item.grade === 'wrong'
                                  ? 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]'
                                  : 'border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]'
                              }`}
                            >
                              <X className="w-3.5 h-3.5" />
                              判定答錯
                            </button>
                          </div>
                        )}

                        {/* Unlocked Hint / Explanation / Individual Correction */}
                        <div className="flex flex-wrap items-center gap-2">
                          {q.teacherTip && (
                            <button
                              type="button"
                              onClick={() =>
                                setOpenHints((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(item.key)) next.delete(item.key);
                                  else next.add(item.key);
                                  return next;
                                })
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer"
                            >
                              <Lightbulb className="w-3.5 h-3.5 text-[var(--gold-ochre)]" />
                              <span>{hintOpen ? '收合點撥' : '師門點撥'}</span>
                              {hintOpen ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}

                          {sec.explanation && (
                            <button
                              type="button"
                              onClick={() =>
                                setOpenExplanations((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(item.key)) next.delete(item.key);
                                  else next.add(item.key);
                                  return next;
                                })
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer"
                            >
                              <span>{expOpen ? '收合詳解' : '查看詳解推演'}</span>
                              {expOpen ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              const willBeCorrected = !item.corrected;
                              updateExamItem(item.key, (cur) => ({
                                ...cur,
                                corrected: willBeCorrected,
                              }));
                              if (willBeCorrected) {
                                recordCorrection(item.key, q.difficulty);
                              }
                            }}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border text-xs font-serif-tc cursor-pointer ${
                              item.corrected
                                ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                                : 'border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <ClipboardCheck className="w-3.5 h-3.5" />
                            <span>{item.corrected ? '已訂正 ✓' : '標記已訂正'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleQuestionFlag(q.id, 'wrong')}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border text-xs font-serif-tc cursor-pointer ${
                              globalStatus.wrong
                                ? 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]'
                                : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                            }`}
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{globalStatus.wrong ? '在錯題本中' : '收入錯題本'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleCopyItemForAi(item, q, sec)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                          >
                            {copiedAiKey === item.key ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                                <span className="text-[var(--jade-green)] font-semibold">
                                  已複製 AI 提問
                                </span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 text-[var(--gold-ochre)]" />
                                <span>複製給 AI 講解</span>
                              </>
                            )}
                          </button>
                        </div>

                        {hintOpen && q.teacherTip && (
                          <div className="p-3.5 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--gold-ochre)] bg-[var(--bg-subtle)]/40">
                            <div className="text-xs font-serif-tc font-bold text-[var(--gold-ochre)] mb-1">
                              師門點撥
                            </div>
                            <MathContent content={q.teacherTip} className="text-sm" />
                          </div>
                        )}

                        {expOpen && sec.explanation && (
                          <div className="p-4 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--mineral-blue)] bg-[var(--bg-subtle)]/40">
                            <div className="text-xs font-serif-tc font-bold text-[var(--mineral-blue)] mb-1.5">
                              詳解推演
                            </div>
                            <MathContent content={sec.explanation} className="text-sm" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Single-Question Navigation Bar */}
          {examViewMode === 'single' && visibleItems.length > 0 && (
            <div className="classical-frame rounded-md px-4 py-3 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safePos <= 0}
                onClick={() => {
                  setCurrentVisiblePos((p) => Math.max(0, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs sm:text-sm font-serif-tc text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>上一題</span>
              </button>
              <span className="text-xs sm:text-sm font-serif-tc text-[var(--text-muted)] tabular-nums">
                第 <strong className="text-[var(--text-ink)]">{safePos + 1}</strong> / {visibleItems.length} 題
              </span>
              <button
                type="button"
                disabled={safePos >= visibleItems.length - 1}
                onClick={() => {
                  setCurrentVisiblePos((p) => Math.min(visibleItems.length - 1, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs sm:text-sm font-serif-tc text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>下一題</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Submit Exam Bar */}
          {!isGraded && (
            <div className="classical-frame rounded-md p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-serif-tc text-[var(--text-muted)]">
                確認作答完畢後，請點擊右側按鈕進行一次批改。
              </div>
              <button
                type="button"
                onClick={handleSubmitAndGrade}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc font-semibold cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>交卷並一次批改</span>
              </button>
            </div>
          )}
        </div>

        {/* Printable Vector PDF Sheet */}
        <ExamPrintSheet mode={printMode} exam={activeExam} questionsMap={questionsMap} />
      </>
    );
  }

  // ==================== HOME: GENERATOR + EXAM HISTORY ====================
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-ink)]">
        <button
          type="button"
          onClick={() => setHomeTab('new')}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-serif-tc border-b-2 cursor-pointer transition-colors ${
            homeTab === 'new'
              ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>建立新考卷</span>
        </button>

        <button
          type="button"
          onClick={() => setHomeTab('history')}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-serif-tc border-b-2 cursor-pointer transition-colors ${
            homeTab === 'history'
              ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
          }`}
        >
          <History className="w-4 h-4" />
          <span className="tabular-nums">考卷紀錄（{examHistory.length}）</span>
        </button>
      </div>

      {homeTab === 'history' ? (
        <div className="space-y-3">
          {examHistory.length === 0 ? (
            <div className="classical-frame rounded-md p-10 text-center space-y-3">
              <p className="font-serif-tc text-[var(--text-muted)]">
                目前尚無考卷紀錄，請先建立一份模擬試卷。
              </p>
              <button
                type="button"
                onClick={() => setHomeTab('new')}
                className="px-4 py-2 rounded-sm bg-[var(--seal-red)] text-[#faf7f0] text-sm font-serif-tc cursor-pointer"
              >
                前往出題
              </button>
            </div>
          ) : (
            examHistory.map((ex) => {
              const correct = ex.items.filter((i) => i.grade === 'correct').length;
              const wrong = ex.items.filter((i) => i.grade === 'wrong').length;
              const corrected = ex.items.filter((i) => i.corrected).length;
              const dateText = new Date(ex.createdAt).toLocaleString('zh-TW', {
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={ex.id}
                  className="classical-frame rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-sm font-serif-tc font-semibold ${
                          ex.status === 'graded'
                            ? 'bg-[var(--jade-green)]/15 text-[var(--jade-green)]'
                            : 'bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)]'
                        }`}
                      >
                        {ex.status === 'graded' ? '已批改' : '作答中'}
                      </span>
                      <span className="font-serif-tc font-bold text-sm">{ex.title}</span>
                    </div>
                    <div className="text-xs text-[var(--text-muted)] tabular-nums">
                      建立於 {dateText} · 共 {ex.items.length} 題
                      {ex.status === 'graded' &&
                        ` · 答對 ${correct} / 答錯 ${wrong} / 已訂正 ${corrected}`}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveExamId(ex.id)}
                      className="px-3.5 py-1.5 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
                    >
                      {ex.status === 'graded' ? '檢視與訂正' : '繼續作答'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`確定要刪除考卷「${ex.title}」的紀錄嗎？`)) {
                          deleteExam(ex.id);
                        }
                      }}
                      title="刪除考卷紀錄"
                      className="p-1.5 rounded-sm border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--seal-red)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="classical-frame classical-corner-frame rounded-md p-6 sm:p-8 space-y-6">
          <div className="border-b border-[var(--border-ink)] pb-4 flex items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-serif-tc font-bold tracking-wider mb-1">
                模擬出題 · 整份試卷生成器
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                從不重複題池中隨機組卷（原題與變體各自獨立），支援線上嚴格測驗、交卷批改訂正，以及下載題目／解答 PDF。
              </p>
            </div>
            <SealStamp text="出題" size="md" variant="outline" />
          </div>

          {/* Exam Title */}
          <div>
            <label className="block text-sm font-serif-tc font-semibold mb-1.5">
              考卷名稱（選填）
            </label>
            <input
              type="text"
              value={examTitleInput}
              onChange={(e) => setExamTitleInput(e.target.value)}
              placeholder="例如：第一次段考複習卷、三角函數特訓⋯⋯"
              className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-sm focus:outline-none focus:border-[var(--mineral-blue)]"
            />
          </div>

          {/* Volumes */}
          <div className="space-y-2">
            <label className="block text-sm font-serif-tc font-semibold">一、選擇冊別</label>
            <div className="flex flex-wrap gap-2">
              {indexData.volumes.map((v) => {
                const active = selectedVolumes.includes(v);
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => toggleVolume(v)}
                    className={`px-4 py-2 rounded-sm text-sm font-serif-tc border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                        : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    第 {v} 冊
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapters */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-serif-tc font-semibold">
                二、選擇章節（未選代表全收）
              </label>
              {selectedChapters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedChapters([])}
                  className="text-xs font-serif-tc text-[var(--seal-red)] hover:underline cursor-pointer"
                >
                  清除章節篩選
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {availableChapters.map((ch) => {
                const active = selectedChapters.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => toggleChapter(ch)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-serif-tc border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                        : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Type Categorization */}
          <div className="space-y-2">
            <label className="block text-sm font-serif-tc font-semibold">
              三、題型分類（可複選）
            </label>
            <div className="flex flex-wrap gap-2">
              {TYPE_GROUP_OPTIONS.map(({ key, label }) => {
                const active = selectedTypeGroups.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleTypeGroup(key)}
                    className={`px-3.5 py-1.5 rounded-sm text-xs sm:text-sm font-serif-tc border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                        : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-serif-tc font-semibold">
                四、難度篩選（未選代表全難度，可複選）
              </label>
              {selectedDifficulties.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedDifficulties([])}
                  className="text-xs font-serif-tc text-[var(--seal-red)] hover:underline cursor-pointer"
                >
                  清除難度篩選
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { d: 1, label: '★1 基礎' },
                { d: 2, label: '★2 中偏易' },
                { d: 3, label: '★3 中偏難' },
                { d: 4, label: '★4 進階' },
                { d: 5, label: '★5 壓軸' },
              ].map(({ d, label }) => {
                const active = selectedDifficulties.includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDifficulty(d)}
                    className={`px-3.5 py-1.5 rounded-sm text-xs sm:text-sm font-serif-tc border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                        : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Count & Pool */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-serif-tc font-semibold mb-2">
                五、自訂出題數量（上限 {maxPoolSize} 題）
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, maxPoolSize)}
                  value={customCountInput}
                  onChange={(e) => setCustomCountInput(e.target.value)}
                  className="w-24 px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm font-mono tabular-nums focus:outline-none focus:border-[var(--mineral-blue)]"
                />
                {[5, 10, 15, 20, 30].map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={n > maxPoolSize}
                    onClick={() => setCustomCountInput(String(n))}
                    className={`px-2.5 py-2 rounded-sm text-xs font-serif-tc border cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                      parsedCount === n
                        ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                        : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              {!isCountValid && maxPoolSize > 0 && (
                <p className="text-xs text-[var(--seal-red)] mt-1.5">
                  請輸入 1 到 {maxPoolSize} 之間的題數（不可大於總題數，且不可重複出題）。
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-serif-tc font-semibold mb-2">
                六、題庫範圍
              </label>
              <select
                value={statusPool}
                onChange={(e) => setStatusPool(e.target.value as StatusFilter)}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部題目</option>
                <option value="unseen">僅未做題目</option>
                <option value="wrong">僅錯題本</option>
                <option value="bookmarked">僅已珍藏</option>
              </select>
            </div>
          </div>

          {/* Countdown timer */}
          <div className="space-y-2.5">
            <label className="block text-sm font-serif-tc font-semibold">
              七、倒數計時（選填）
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setTimerMode('none');
                  setDurationMinutes(0);
                }}
                className={`px-3.5 py-1.5 rounded-sm text-xs sm:text-sm font-serif-tc border transition-colors cursor-pointer ${
                  timerMode === 'none'
                    ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                    : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                不計時
              </button>
              <button
                type="button"
                onClick={() => setTimerMode('dynamic')}
                className={`px-3.5 py-1.5 rounded-sm text-xs sm:text-sm font-serif-tc border transition-colors cursor-pointer ${
                  timerMode === 'dynamic'
                    ? 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]'
                    : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                依難度動態配時
              </button>
              {[
                { mins: 30, label: '30 分鐘' },
                { mins: 50, label: '50 分鐘' },
                { mins: 100, label: '100 分鐘（仿學測）' },
              ].map(({ mins, label }) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => {
                    setTimerMode('fixed');
                    setDurationMinutes(mins);
                  }}
                  className={`px-3.5 py-1.5 rounded-sm text-xs sm:text-sm font-serif-tc border transition-colors cursor-pointer ${
                    timerMode === 'fixed' && durationMinutes === mins
                      ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                      : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {timerMode === 'dynamic' && (
              <div className="p-3.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/45 space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  {TIMER_PACE_META.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setTimerPace(p.key)}
                      className={`px-3 py-1 rounded-sm text-xs font-serif-tc border transition-colors cursor-pointer ${
                        timerPace === p.key
                          ? 'bg-[var(--gold-ochre)] text-[#15130f] border-[var(--gold-ochre)] font-semibold'
                          : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                  {TIMER_PACE_META.find((p) => p.key === timerPace)?.desc}
                </div>
                {estimatedDynamicMinutes !== null && (
                  <p className="text-xs font-serif-tc text-[var(--text-ink)]">
                    依目前題池與題數預估約{' '}
                    <strong className="text-[var(--seal-red)] tabular-nums">
                      {estimatedDynamicMinutes}
                    </strong>{' '}
                    分鐘（出卷時依實際抽中各題難度精準加總）
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Variants toggle */}
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeVariants}
              onChange={(e) => setIncludeVariants(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded-xs accent-[var(--seal-red)]"
            />
            <span className="text-sm font-serif-tc">
              <strong>將變體 A / 變體 B 視為獨立題目納入抽題池</strong>
              <span className="block text-xs text-[var(--text-muted)] mt-0.5">
                勾選後將從原題與所有變體（全題庫共 2,391 題）中不重複挑選；取消則僅抽原題（797 題）。
              </span>
            </span>
          </label>

          {loadError && <div className="text-xs text-[var(--seal-red)]">{loadError}</div>}

          {/* Generate Button */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-ink)]">
            <span className="text-sm text-[var(--text-muted)] tabular-nums">
              目前可用不重複題池：<strong className="text-[var(--text-ink)]">{maxPoolSize}</strong> 題
            </span>
            <button
              type="button"
              disabled={!isCountValid || maxPoolSize === 0 || loadingExam}
              onClick={handleGenerateExam}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 disabled:opacity-40 text-[#faf7f0] text-sm font-serif-tc font-semibold transition-opacity cursor-pointer disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              <span>{loadingExam ? '組卷載入中⋯⋯' : '生成整份考卷'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
