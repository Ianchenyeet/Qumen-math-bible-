import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronRight, Play, RotateCcw, Shuffle } from 'lucide-react';
import { QuestionCard, type VersionKey } from '../components/QuestionCard';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { fetchQuestionById } from '../lib/dataLoader';
import type { Question, StatusFilter } from '../types/question';

interface DrawnItem {
  question: Question;
  version: VersionKey;
}

export function PracticePage() {
  const { indexData, progress } = useApp();
  const [searchParams] = useSearchParams();

  const [selectedVolumes, setSelectedVolumes] = useState<number[]>([1, 2, 3]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>(() => {
    const ch = searchParams.get('chapter');
    return ch ? [ch] : [];
  });

  useEffect(() => {
    const ch = searchParams.get('chapter');
    if (ch) {
      setSelectedChapters([ch]);
    }
  }, [searchParams]);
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
      <div className="py-16 text-center font-serif-tc text-[var(--text-muted)]">
        載入題庫索引中⋯⋯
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
            <span className="text-sm font-serif-tc font-semibold">
              演武進度：{currentIndex + 1} / {sessionItems.length}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--mineral-blue)] font-serif-tc">
              {active.version === 'original' ? '原題' : `變體 ${active.version}`}
            </span>
          </div>

          <button
            type="button"
            onClick={resetSession}
            className="inline-flex items-center gap-1.5 text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>結束練習</span>
          </button>
        </div>

        <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden border border-[var(--border-ink)]/50">
          <div
            className="h-full bg-[var(--seal-red)] transition-all duration-300"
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
            className="px-4 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-serif-tc disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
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
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc font-medium cursor-pointer"
            >
              <span>下一題</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="px-5 py-2 rounded-sm bg-[var(--jade-green)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc font-medium cursor-pointer"
            >
              完成本次演武
            </button>
          )}
        </div>
      </div>
    );
  }

  // Finished Summary
  if (sessionItems && finished) {
    return (
      <div className="max-w-xl mx-auto classical-frame rounded-md p-8 text-center space-y-5">
        <div className="flex justify-center">
          <SealStamp text="功成" size="lg" variant="outline" />
        </div>
        <h2 className="text-xl font-serif-tc font-bold tracking-wide">本次演武模擬練習完成！</h2>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          已完成 {sessionItems.length} 題練習。你可以再抽一組題目，或前往「修習統計」檢視整體進度。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={startSession}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc font-medium cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            <span>再抽一組</span>
          </button>
          <button
            type="button"
            onClick={resetSession}
            className="px-5 py-2.5 rounded-sm border border-[var(--border-ink)] text-sm font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            返回設定
          </button>
        </div>
      </div>
    );
  }

  // Setup Form
  return (
    <div className="max-w-3xl mx-auto classical-frame rounded-md p-6 sm:p-8 space-y-6">
      <div className="border-b border-[var(--border-ink)] pb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-serif-tc font-bold tracking-wider mb-1">
            隨機抽題 · 演武模擬練習
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            自選冊別、章節與題數，並可選擇是否將變體 A / B 納入隨機抽題池。
          </p>
        </div>
        <SealStamp text="演武" size="md" variant="outline" />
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

      {/* Count & Pool */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-serif-tc font-semibold mb-2">三、抽題數量</label>
          <div className="flex items-center gap-2">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`px-3 py-2 rounded-sm text-sm font-serif-tc border cursor-pointer ${
                  count === n
                    ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                    : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                {n} 題
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-serif-tc font-semibold mb-2">四、題庫範圍</label>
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

      {/* Variants toggle */}
      <label className="flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={includeVariants}
          onChange={(e) => setIncludeVariants(e.target.checked)}
          className="w-4 h-4 rounded-xs accent-[var(--seal-red)]"
        />
        <span className="text-sm font-serif-tc font-medium">
          將變體 A / 變體 B 納入隨機抽題池
        </span>
      </label>

      {/* Start */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-ink)]">
        <span className="text-sm text-[var(--text-muted)]">
          目前符合題池：<strong className="text-[var(--text-ink)]">{candidateItems.length}</strong> 題
        </span>
        <button
          type="button"
          disabled={candidateItems.length === 0 || loading}
          onClick={startSession}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 disabled:opacity-40 text-[#faf7f0] text-sm font-serif-tc font-semibold transition-opacity cursor-pointer disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          <span>{loading ? '抽題載入中⋯⋯' : '開始演武練習'}</span>
        </button>
      </div>
    </div>
  );
}
