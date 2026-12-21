import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Image as ImageIcon,
  RotateCcw,
  Search,
  Shuffle,
  Star,
  X,
} from 'lucide-react';
import { HeroInkBanner } from '../components/InkLandscape';
import { NetworkErrorCard, PageSkeleton } from '../components/LoadingSkeleton';
import { MathPreview } from '../components/MathPreview';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { fetchGlobalStats, fetchVolumeMap } from '../lib/dataLoader';
import { matchWuxiaSecretCode } from '../lib/wuxia';
import { getDailyBountyItem } from '../lib/rewards';
import type { StatusFilter } from '../types/question';

const STATUS_LABELS: Record<StatusFilter, string> = {
  all: '全部狀態',
  unseen: '未做',
  mastered: '已熟練',
  wrong: '錯題本',
  bookmarked: '已珍藏',
};

const BROWSE_FILTERS_KEY = 'qumen_browse_filters_v1';

interface SavedBrowseFilters {
  query?: string;
  volumeFilter?: string;
  chapterFilter?: string;
  typeFilter?: string;
  difficultyFilter?: string;
  statusFilter?: StatusFilter;
  showFilters?: boolean;
  page?: number;
}

function loadSavedBrowseFilters(): SavedBrowseFilters {
  try {
    const raw = sessionStorage.getItem(BROWSE_FILTERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as SavedBrowseFilters) : {};
  } catch {
    return {};
  }
}

export function BrowsePage() {
  const { indexData, indexLoading, indexPartial, indexError, reloadIndex, lowDataMode, progress, cultivation, examHistory, rewardsSummary } = useApp();
  const dailyBounty = useMemo(
    () => (indexData ? getDailyBountyItem(indexData.items) : null),
    [indexData]
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedInit] = useState<SavedBrowseFilters>(() => loadSavedBrowseFilters());

  const [query, setQuery] = useState(() => searchParams.get('q') ?? savedInit.query ?? '');
  const deferredQuery = useDeferredValue(query);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [volumeFilter, setVolumeFilter] = useState<string>(() => savedInit.volumeFilter ?? 'all');
  const [chapterFilter, setChapterFilter] = useState<string>(
    () => searchParams.get('chapter') ?? savedInit.chapterFilter ?? 'all'
  );
  const [typeFilter, setTypeFilter] = useState<string>(() => savedInit.typeFilter ?? 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>(
    () => savedInit.difficultyFilter ?? 'all'
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(
    () => savedInit.statusFilter ?? 'all'
  );
  const [showFilters, setShowFilters] = useState<boolean>(() => Boolean(savedInit.showFilters));
  const [page, setPage] = useState<number>(() =>
    searchParams.get('q') !== null || searchParams.get('chapter') !== null
      ? 1
      : Math.max(1, savedInit.page ?? 1)
  );
  const [globalSolved, setGlobalSolved] = useState<number | null>(null);

  useEffect(() => {
    try {
      const payload: SavedBrowseFilters = {
        query,
        volumeFilter,
        chapterFilter,
        typeFilter,
        difficultyFilter,
        statusFilter,
        showFilters,
        page,
      };
      sessionStorage.setItem(BROWSE_FILTERS_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [query, volumeFilter, chapterFilter, typeFilter, difficultyFilter, statusFilter, showFilters, page]);

  useEffect(() => {
    let cancelled = false;
    fetchGlobalStats().then((st) => {
      if (!cancelled && st.available && st.totalSolved > 0) {
        setGlobalSolved(st.totalSolved);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const pageSize = lowDataMode ? 10 : 20;

  useEffect(() => {
    const ch = searchParams.get('chapter');
    const q = searchParams.get('q');
    if (ch !== null) {
      setChapterFilter(ch || 'all');
      setPage(1);
    }
    if (q !== null) {
      setQuery(q);
      setPage(1);
    }
  }, [searchParams]);

  // Press '/' to focus search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchIndexMap = useMemo(() => {
    const map = new Map<string, string>();
    if (!indexData) return map;
    for (const item of indexData.items) {
      map.set(
        item.id,
        [
          item.id,
          String(item.sourceNumber),
          item.chapter,
          item.category,
          item.preview,
          ...item.variantTitles,
          ...item.topics,
          ...item.keywords,
        ]
          .join(' ')
          .toLowerCase()
      );
    }
    return map;
  }, [indexData]);

  const availableChapters = useMemo(() => {
    if (!indexData) return [];
    if (volumeFilter === 'all') return indexData.chapters;
    return indexData.chaptersByVolume[volumeFilter] ?? [];
  }, [indexData, volumeFilter]);

  const handleVolumeChange = (vol: string) => {
    setVolumeFilter(vol);
    if (vol !== 'all' && indexData) {
      const valid = indexData.chaptersByVolume[vol] ?? [];
      if (chapterFilter !== 'all' && !valid.includes(chapterFilter)) {
        setChapterFilter('all');
      }
    }
    setPage(1);
  };

  const attemptedQuestionIds = useMemo(() => {
    const set = new Set<string>();
    for (const k of Object.keys(cultivation.items)) {
      const qId = k.split('#')[0];
      if (qId) set.add(qId);
    }
    for (const ex of examHistory) {
      if (ex.status !== 'graded') continue;
      for (const it of ex.items) {
        const answered =
          (it.userChoice && it.userChoice.length > 0) ||
          (it.userBlanks && it.userBlanks.some((b) => b.trim().length > 0)) ||
          Boolean(it.userText && it.userText.trim().length > 0) ||
          it.grade === 'correct' ||
          it.grade === 'wrong';
        if (answered) set.add(it.questionId);
      }
    }
    return set;
  }, [cultivation.items, examHistory]);

  const filteredItems = useMemo(() => {
    if (!indexData) return [];
    const q = deferredQuery.trim().toLowerCase();

    return indexData.items.filter((item) => {
      if (volumeFilter !== 'all' && String(item.volume) !== volumeFilter) return false;
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (typeFilter === 'choice') {
        if (item.questionType !== '單選' && item.questionType !== '多選') return false;
      } else if (typeFilter !== 'all' && item.questionType !== typeFilter) {
        return false;
      }
      if (difficultyFilter !== 'all' && String(item.difficulty) !== difficultyFilter) return false;

      const st = progress[item.id];
      if (statusFilter === 'unseen' && ((st && (st.mastered || st.wrong || st.bookmarked)) || attemptedQuestionIds.has(item.id))) {
        return false;
      }
      if (statusFilter === 'mastered' && !st?.mastered) return false;
      if (statusFilter === 'wrong' && !st?.wrong) return false;
      if (statusFilter === 'bookmarked' && !st?.bookmarked) return false;

      if (q) {
        const haystack = searchIndexMap.get(item.id) ?? '';
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    indexData,
    deferredQuery,
    searchIndexMap,
    volumeFilter,
    chapterFilter,
    typeFilter,
    difficultyFilter,
    statusFilter,
    progress,
    attemptedQuestionIds,
  ]);

  const activeFilterCount =
    (volumeFilter !== 'all' ? 1 : 0) +
    (chapterFilter !== 'all' ? 1 : 0) +
    (typeFilter !== 'all' ? 1 : 0) +
    (difficultyFilter !== 'all' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice((safePage - 1) * pageSize, safePage * pageSize);
  const filteredIds = useMemo(() => filteredItems.map((i) => i.id), [filteredItems]);

  const resetFilters = () => {
    setQuery('');
    setVolumeFilter('all');
    setChapterFilter('all');
    setTypeFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
    setPage(1);
    setSearchParams({}, { replace: true });
    try {
      sessionStorage.removeItem(BROWSE_FILTERS_KEY);
    } catch {
      // ignore
    }
  };

  if (indexLoading) {
    return <PageSkeleton cards={5} />;
  }

  if (indexError || !indexData) {
    return (
      <NetworkErrorCard
        message={indexError ?? '無法載入題庫資料'}
        onRetry={reloadIndex}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Classical Ink-Wash Landscape Hero Banner */}
      <section className="relative overflow-hidden classical-frame classical-corner-frame rounded-md px-6 py-7 sm:px-8 sm:py-9">
        {!lowDataMode && <HeroInkBanner />}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <SealStamp text="秘笈" size="sm" variant="outline" />
              <span className="text-xs font-serif-tc tracking-[0.2em] text-[var(--text-muted)]">
                瞿基德老師授權公開 · 高中數學精選題庫
              </span>
            </div>
            <h1 className="font-serif-tc text-2xl sm:text-3xl font-bold tracking-wider text-[var(--text-ink)]">
              《瞿門秘笈》卷目總覽
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              第一至三冊共收錄{' '}
              <strong className="text-[var(--text-ink)] font-semibold">
                {indexData.stats.originalCount}
              </strong>{' '}
              題原題、
              <strong className="text-[var(--text-ink)] font-semibold">
                {indexData.stats.variantCount}
              </strong>{' '}
              題變體（總計 {indexData.stats.totalCount} 題），含{' '}
              {indexData.stats.svgCount} 幅幾何矢量圖形
              {globalSolved !== null && (
                <>
                  {' '}
                  · 全站累積解題{' '}
                  <strong className="text-[var(--seal-red)] font-semibold tabular-nums">
                    {globalSolved.toLocaleString('zh-TW')}
                  </strong>{' '}
                  題
                </>
              )}
              。
            </p>
          </div>

          <Link
            to="/practice"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc tracking-wider transition-opacity shrink-0 shadow-xs"
          >
            <Shuffle className="w-4 h-4" />
            <span>開始演武抽題</span>
          </Link>
        </div>
      </section>

      {/* Daily Bounty Banner */}
      {dailyBounty && !indexPartial && (
        <div className="classical-frame rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 border-l-[3px] border-l-[var(--gold-ochre)]">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm min-w-0">
            <span className="px-2 py-0.5 rounded-sm bg-[var(--gold-ochre)]/20 border border-[var(--gold-ochre)]/45 text-[var(--gold-ochre)] font-serif-tc font-bold shrink-0">
              今日武林懸賞
            </span>
            <span className="font-mono font-semibold text-[var(--text-ink)] shrink-0">
              {dailyBounty.questionId}
            </span>
            <span className="text-[var(--text-muted)] truncate">
              {dailyBounty.chapter} · ★{dailyBounty.difficulty} · {dailyBounty.questionType}
            </span>
            {rewardsSummary.streaks.currentStreak > 0 && (
              <span className="px-1.5 py-0.5 rounded-sm bg-[var(--seal-red)]/12 text-[var(--seal-red)] text-[11px] font-serif-tc font-semibold shrink-0">
                🔥 連修 {rewardsSummary.streaks.currentStreak} 天
              </span>
            )}
          </div>
          <Link
            to={`/q/${encodeURIComponent(dailyBounty.questionId)}${
              dailyBounty.version !== 'original' ? `?v=${dailyBounty.version}` : ''
            }`}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-sm text-xs font-serif-tc font-semibold shrink-0 transition-opacity hover:opacity-90 ${
              rewardsSummary.dailyBountySolvedToday
                ? 'border border-[var(--jade-green)]/45 bg-[var(--jade-green)]/12 text-[var(--jade-green)]'
                : 'bg-[var(--gold-ochre)] text-[#15130f]'
            }`}
          >
            <span>
              {rewardsSummary.dailyBountySolvedToday
                ? '今日已懸賞達成 ✓'
                : `前往應戰（+${dailyBounty.bonusPoints} 修為）→`}
            </span>
          </Link>
        </div>
      )}

      {/* Search & Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="檢索題號（如 122a、V2-189）、題幹、考點或關鍵字（按 / 快速搜尋）⋯⋯"
            className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--mineral-blue)]"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-serif-tc text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors shrink-0"
        >
          <Filter className="w-4 h-4 text-[var(--text-muted)]" />
          <span>{showFilters ? '收合卷目篩選' : '展開卷目篩選'}</span>
          {activeFilterCount > 0 && (
            <span className="px-1.5 py-0.5 text-[11px] font-mono font-bold rounded-sm bg-[var(--seal-red)] text-[#faf7f0] tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Active Filter Chips when Filter Panel is collapsed */}
      {!showFilters && activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-serif-tc text-[var(--text-muted)]">目前篩選：</span>
          {volumeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => handleVolumeChange('all')}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:border-[var(--seal-red)] cursor-pointer"
            >
              <span>第 {volumeFilter} 冊</span>
              <X className="w-3 h-3 text-[var(--text-muted)]" />
            </button>
          )}
          {chapterFilter !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setChapterFilter('all');
                searchParams.delete('chapter');
                setSearchParams(searchParams, { replace: true });
                setPage(1);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--mineral-blue)]/50 bg-[var(--bg-card)] text-[var(--mineral-blue)] hover:border-[var(--seal-red)] cursor-pointer"
            >
              <span>章節：{chapterFilter}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {typeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all');
                setPage(1);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:border-[var(--seal-red)] cursor-pointer"
            >
              <span>
                題型：{typeFilter === 'choice' ? '選擇題（單選＋多選）' : typeFilter}
              </span>
              <X className="w-3 h-3 text-[var(--text-muted)]" />
            </button>
          )}
          {difficultyFilter !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setDifficultyFilter('all');
                setPage(1);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:border-[var(--seal-red)] cursor-pointer"
            >
              <span>難度：★{difficultyFilter}</span>
              <X className="w-3 h-3 text-[var(--text-muted)]" />
            </button>
          )}
          {statusFilter !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setPage(1);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:border-[var(--seal-red)] cursor-pointer"
            >
              <span>狀態：{STATUS_LABELS[statusFilter]}</span>
              <X className="w-3 h-3 text-[var(--text-muted)]" />
            </button>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="text-[var(--seal-red)] hover:underline cursor-pointer font-serif-tc ml-1"
          >
            清除全部
          </button>
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <div className="classical-frame rounded-md p-4 sm:p-5 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                冊別
              </label>
              <select
                value={volumeFilter}
                onChange={(e) => handleVolumeChange(e.target.value)}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部冊別</option>
                {indexData.volumes.map((v) => (
                  <option key={v} value={String(v)}>
                    第 {v} 冊
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                章節（動態）
              </label>
              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部章節</option>
                {availableChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                題型
              </label>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部題型</option>
                <option value="choice">選擇題（單選＋多選）</option>
                {indexData.questionTypes.map((qt) => (
                  <option key={qt} value={qt}>
                    {qt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                難度
              </label>
              <select
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部難度</option>
                {[
                  { d: 1, label: '★1 基礎' },
                  { d: 2, label: '★2 中偏易' },
                  { d: 3, label: '★3 中偏難' },
                  { d: 4, label: '★4 進階' },
                  { d: 5, label: '★5 壓軸' },
                ].map(({ d, label }) => (
                  <option key={d} value={String(d)}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
                修習狀態
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as StatusFilter);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
              >
                <option value="all">全部狀態</option>
                <option value="unseen">未做</option>
                <option value="mastered">已熟練</option>
                <option value="wrong">錯題本</option>
                <option value="bookmarked">已珍藏</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-muted)] border-t border-[var(--border-ink)]/60">
            <span className="pt-1">
              符合條件：<strong className="text-[var(--text-ink)]">{filteredItems.length}</strong> 題
              （共 {indexData.stats.originalCount} 題原題）
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 pt-1 text-[var(--seal-red)] hover:underline cursor-pointer font-serif-tc"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重設條件</span>
            </button>
          </div>
        </div>
      )}

      {/* Secret Wuxia Codeword Banner */}
      {(() => {
        const secret = matchWuxiaSecretCode(deferredQuery);
        if (!secret) return null;
        return (
          <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--seal-red)] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <SealStamp text="暗號" size="sm" variant="solid" />
                <span className="font-serif-tc font-bold text-sm text-[var(--seal-red)]">
                  {secret.title}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-serif-tc text-[var(--text-ink)]/90 leading-relaxed">
                {secret.message}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {secret.actionType === 'hard' ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setDifficultyFilter('5');
                    setPage(1);
                  }}
                  className="px-3.5 py-1.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
                >
                  {secret.actionLabel}
                </button>
              ) : (
                <Link
                  to={
                    secret.actionType === 'boss'
                      ? '/secret/huashan'
                      : secret.actionType === 'notes'
                        ? '/notes'
                        : '/practice'
                  }
                  className="px-3.5 py-1.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc"
                >
                  {secret.actionLabel}
                </Link>
              )}
              {secret.secondaryBossLink && (
                <Link
                  to="/secret/huashan"
                  className="px-3.5 py-1.5 rounded-sm border border-[var(--gold-ochre)] text-[var(--gold-ochre)] hover:bg-[var(--gold-ochre)]/10 text-xs font-serif-tc"
                >
                  踏上華山絕頂（五絕試煉）
                </Link>
              )}
            </div>
          </div>
        );
      })()}

      {/* Classical Index Slips List */}
      {indexPartial && (
        <div className="px-3.5 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-xs font-serif-tc text-[var(--text-muted)] flex items-center justify-between gap-2">
          <span>已先顯示前 20 題，正在背景補載全部 797 題完整索引⋯</span>
        </div>
      )}
      {pageItems.length === 0 ? (
        <div className="classical-frame rounded-md p-12 text-center font-serif-tc text-[var(--text-muted)]">
          查無符合條件之題目，請調整檢索或篩選條件。
        </div>
      ) : (
        <div className="space-y-2.5">
          {pageItems.map((item) => {
            const st = progress[item.id];
            const accentColor = st?.mastered
              ? 'border-l-[var(--jade-green)]'
              : st?.wrong
                ? 'border-l-[var(--seal-red)]'
                : st?.bookmarked
                  ? 'border-l-[var(--gold-ochre)]'
                  : 'border-l-[var(--border-ink)]';

            return (
              <Link
                key={item.id}
                to={`/q/${encodeURIComponent(item.id)}`}
                state={{ filteredIds }}
                onMouseEnter={() => {
                  if (!lowDataMode) void fetchVolumeMap(item.volume).catch(() => {});
                }}
                onFocus={() => {
                  if (!lowDataMode) void fetchVolumeMap(item.volume).catch(() => {});
                }}
                className={`cv-card group block classical-frame rounded-r-md border-l-[3px] ${accentColor} p-4 hover:border-[var(--mineral-blue)] ${
                  lowDataMode ? '' : 'hover:-translate-y-[1px]'
                } transition-all`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold px-2 py-0.5 rounded-sm bg-[var(--bg-subtle)] text-[var(--seal-red)] border border-[var(--border-ink)]">
                      {item.id}
                    </span>
                    <span className="font-serif-tc text-[var(--text-muted)]">
                      第 {item.volume} 冊
                    </span>
                    <span className="text-[var(--border-ink)]">·</span>
                    <span className="font-serif-tc font-medium text-[var(--mineral-blue)]">
                      {item.chapter}
                    </span>
                    <span className="text-[var(--border-ink)]">·</span>
                    <span className="text-[var(--text-muted)]">{item.questionType}</span>
                    {item.hasSvg && (
                      <span
                        title="含幾何圖形 SVG"
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)]"
                      >
                        <ImageIcon className="w-3 h-3" />
                        <span>附圖</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {st?.mastered && (
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--jade-green)]"
                        aria-label="已熟練"
                      />
                    )}
                    {st?.wrong && (
                      <AlertCircle className="w-4 h-4 text-[var(--seal-red)]" aria-label="錯題" />
                    )}
                    {st?.bookmarked && (
                      <Bookmark
                        className="w-4 h-4 text-[var(--gold-ochre)] fill-[var(--gold-ochre)]"
                        aria-label="已珍藏"
                      />
                    )}
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3 h-3 ${
                            n <= item.difficulty
                              ? 'fill-[var(--gold-ochre)] text-[var(--gold-ochre)]'
                              : 'text-[var(--border-ink)]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <MathPreview content={item.preview} />

                {item.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {item.topics.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-1.5 py-0.5 rounded-sm bg-[var(--bg-subtle)]/70 text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-serif-tc disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
          >
            <ChevronLeft className="w-4 h-4" />
            上一頁
          </button>
          <span className="text-sm font-serif-tc text-[var(--text-muted)] tabular-nums">
            第 <strong className="text-[var(--text-ink)]">{safePage}</strong> / {totalPages} 頁
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-serif-tc disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
          >
            下一頁
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
