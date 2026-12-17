import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { StatusFilter } from '../types/question';

const PAGE_SIZE = 20;

export function BrowsePage() {
  const { indexData, indexLoading, indexError, progress } = useApp();

  const [query, setQuery] = useState('');
  const [volumeFilter, setVolumeFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showFilters, setShowFilters] = useState(true);
  const [page, setPage] = useState(1);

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

  const filteredItems = useMemo(() => {
    if (!indexData) return [];
    const q = query.trim().toLowerCase();

    return indexData.items.filter((item) => {
      if (volumeFilter !== 'all' && String(item.volume) !== volumeFilter) return false;
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (typeFilter !== 'all' && item.questionType !== typeFilter) return false;
      if (difficultyFilter !== 'all' && String(item.difficulty) !== difficultyFilter) return false;

      const st = progress[item.id];
      if (statusFilter === 'unseen' && st && (st.mastered || st.wrong || st.bookmarked)) {
        return false;
      }
      if (statusFilter === 'mastered' && !st?.mastered) return false;
      if (statusFilter === 'wrong' && !st?.wrong) return false;
      if (statusFilter === 'bookmarked' && !st?.bookmarked) return false;

      if (q) {
        const haystack = [
          item.id,
          String(item.sourceNumber),
          item.chapter,
          item.category,
          item.searchText,
          ...item.topics,
          ...item.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    indexData,
    query,
    volumeFilter,
    chapterFilter,
    typeFilter,
    difficultyFilter,
    statusFilter,
    progress,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const filteredIds = useMemo(() => filteredItems.map((i) => i.id), [filteredItems]);

  const resetFilters = () => {
    setQuery('');
    setVolumeFilter('all');
    setChapterFilter('all');
    setTypeFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
    setPage(1);
  };

  if (indexLoading) {
    return (
      <div className="py-16 text-center text-slate-500 dark:text-slate-400">
        載入題庫索引中...
      </div>
    );
  }

  if (indexError || !indexData) {
    return (
      <div className="py-16 text-center text-rose-500">
        {indexError ?? '無法載入題庫資料'}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Search & Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="搜尋題號（如 122a、V2-189）、題幹、考點或關鍵字..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Filter className="w-4 h-4" />
          <span>{showFilters ? '收合篩選' : '展開篩選'}</span>
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                冊別
              </label>
              <select
                value={volumeFilter}
                onChange={(e) => handleVolumeChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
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
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                章節（動態）
              </label>
              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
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
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                題型
              </label>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value="all">全部題型</option>
                {indexData.questionTypes.map((qt) => (
                  <option key={qt} value={qt}>
                    {qt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                難度
              </label>
              <select
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value="all">全部難度</option>
                {[1, 2, 3, 4, 5].map((d) => (
                  <option key={d} value={String(d)}>
                    ★ {d} 級
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                學習狀態
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as StatusFilter);
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value="all">全部狀態</option>
                <option value="unseen">未做</option>
                <option value="mastered">已熟練</option>
                <option value="wrong">錯題本</option>
                <option value="bookmarked">已收藏</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400">
            <span>
              符合條件：<strong className="text-slate-800 dark:text-slate-200">{filteredItems.length}</strong> 題（共{' '}
              {indexData.stats.originalCount} 題原題）
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重設所有條件</span>
            </button>
          </div>
        </div>
      )}

      {/* List */}
      {pageItems.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400">
          找不到符合條件的題目，請調整搜尋或篩選條件。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {pageItems.map((item) => {
            const st = progress[item.id];
            return (
              <Link
                key={item.id}
                to={`/q/${encodeURIComponent(item.id)}`}
                state={{ filteredIds }}
                className="group block p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                      {item.id}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      第 {item.volume} 冊
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300">
                      {item.chapter}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300">
                      {item.questionType}
                    </span>
                    {item.hasSvg && (
                      <span
                        title="含幾何圖形 SVG"
                        className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300"
                      >
                        <ImageIcon className="w-3 h-3" />
                        圖形
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {st?.mastered && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-label="已熟練" />
                    )}
                    {st?.wrong && (
                      <AlertCircle className="w-4 h-4 text-rose-500" aria-label="錯題" />
                    )}
                    {st?.bookmarked && (
                      <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500" aria-label="已收藏" />
                    )}
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3 h-3 ${
                            n <= item.difficulty
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-2 group-hover:text-slate-900 dark:group-hover:text-white">
                  {item.searchText}
                </p>

                {item.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {item.topics.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400"
                      >
                        #{t}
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
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            上一頁
          </button>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            第 <strong>{safePage}</strong> / {totalPages} 頁
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            下一頁
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
