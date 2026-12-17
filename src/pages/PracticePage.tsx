import { useMemo, useState } from 'react';
import { ChevronRight, Play, RotateCcw, Shuffle } from 'lucide-react';
import { QuestionCard, type VersionKey } from '../components/QuestionCard';
import { useApp } from '../context/AppContext';
import { fetchQuestionById } from '../lib/dataLoader';
import type { Question, StatusFilter } from '../types/question';

interface DrawnItem {
  question: Question;
  version: VersionKey;
}

export function PracticePage() {
  const { indexData, progress } = useApp();

  const [selectedVolumes, setSelectedVolumes] = useState<number[]>([1, 2, 3]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [count, setCount] = useState<number>(10);
  const [statusPool, setStatusPool] = useState<StatusFilter>('all');
  const [includeVariants, setIncludeVariants] = useState<boolean>(true);

  const [loading, setLoading] = useState(false);
  const [sessionItems, setSessionItems] = useState<DrawnItem[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [finished, setFinished] = useState(false);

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

      const st = progress[item.id];
      if (statusPool === 'unseen' && st && (st.mastered || st.wrong || st.bookmarked)) return false;
      if (statusPool === 'mastered' && !st?.mastered) return false;
      if (statusPool === 'wrong' && !st?.wrong) return false;
      if (statusPool === 'bookmarked' && !st?.bookmarked) return false;

      return true;
    });
  }, [indexData, selectedVolumes, selectedChapters, statusPool, progress]);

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

  const startSession = async () => {
    if (candidateItems.length === 0) return;
    setLoading(true);
    try {
      const shuffled = [...candidateItems].sort(() => Math.random() - 0.5);
      const picked = shuffled.slice(0, Math.min(count, shuffled.length));
      const loaded = await Promise.all(
        picked.map((item) => fetchQuestionById(item.id, item.volume))
      );

      const drawn: DrawnItem[] = [];
      for (const q of loaded) {
        if (!q) continue;
        let version: VersionKey = 'original';
        if (includeVariants) {
          const pool: VersionKey[] = ['original', ...q.variants.map((v) => v.key)];
          version = pool[Math.floor(Math.random() * pool.length)];
        }
        drawn.push({ question: q, version });
      }

      setSessionItems(drawn);
      setCurrentIndex(0);
      setFinished(false);
    } finally {
      setLoading(false);
    }
  };

  const resetSession = () => {
    setSessionItems(null);
    setCurrentIndex(0);
    setFinished(false);
  };

  if (!indexData) {
    return (
      <div className="py-16 text-center text-slate-500 dark:text-slate-400">
        載入題庫索引中...
      </div>
    );
  }

  // Active Practice Session
  if (sessionItems && !finished) {
    const active = sessionItems[currentIndex];
    const progressPct = Math.round(((currentIndex + 1) / sessionItems.length) * 100);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">
              模擬練習進度：{currentIndex + 1} / {sessionItems.length}
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
              {active.version === 'original' ? '原題' : `變體 ${active.version}`}
            </span>
          </div>

          <button
            type="button"
            onClick={resetSession}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>結束練習</span>
          </button>
        </div>

        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <QuestionCard question={active.question} initialVersion={active.version} />

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              setCurrentIndex((i) => Math.max(0, i - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            上一題
          </button>

          {currentIndex < sessionItems.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                setCurrentIndex((i) => i + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
            >
              <span>下一題</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium cursor-pointer"
            >
              完成本次練習
            </button>
          )}
        </div>
      </div>
    );
  }

  // Finished Summary
  if (sessionItems && finished) {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <Shuffle className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold">本次模擬練習完成！</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          已完成 {sessionItems.length} 題練習。你可以重新抽題，或前往「學習統計」檢視整體進度。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={startSession}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            <span>再抽一組</span>
          </button>
          <button
            type="button"
            onClick={resetSession}
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            返回設定
          </button>
        </div>
      </div>
    );
  }

  // Setup Form
  return (
    <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">隨機抽題 / 模擬練習</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          自選冊別、章節與題數，並可選擇是否將變體 A / B 納入隨機抽題池。
        </p>
      </div>

      {/* Volumes */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold">1. 選擇冊別</label>
        <div className="flex flex-wrap gap-2">
          {indexData.volumes.map((v) => {
            const active = selectedVolumes.includes(v);
            return (
              <button
                key={v}
                type="button"
                onClick={() => toggleVolume(v)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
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
          <label className="block text-sm font-semibold">2. 選擇章節（不選代表全部）</label>
          {selectedChapters.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedChapters([])}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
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
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count & Pool */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2">3. 抽題數量</label>
          <div className="flex items-center gap-2">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`px-3 py-2 rounded-lg text-sm font-medium border cursor-pointer ${
                  count === n
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {n} 題
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">4. 題庫範圍</label>
          <select
            value={statusPool}
            onChange={(e) => setStatusPool(e.target.value as StatusFilter)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          >
            <option value="all">全部題目</option>
            <option value="unseen">僅未做題目</option>
            <option value="wrong">僅錯題本</option>
            <option value="bookmarked">僅已收藏</option>
          </select>
        </div>
      </div>

      {/* Variants toggle */}
      <label className="flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={includeVariants}
          onChange={(e) => setIncludeVariants(e.target.checked)}
          className="w-4 h-4 rounded accent-indigo-600"
        />
        <span className="text-sm font-medium">將變體 A / 變體 B 納入隨機抽題池</span>
      </label>

      {/* Start */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
        <span className="text-sm text-slate-500 dark:text-slate-400">
          目前符合題池：<strong>{candidateItems.length}</strong> 題
        </span>
        <button
          type="button"
          disabled={candidateItems.length === 0 || loading}
          onClick={startSession}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          <span>{loading ? '抽題載入中...' : '開始模擬練習'}</span>
        </button>
      </div>
    </div>
  );
}
