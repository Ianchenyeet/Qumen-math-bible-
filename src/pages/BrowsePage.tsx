import { useEffect, useMemo, useState } from 'react';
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
} from 'lucide-react';
import { HeroInkBanner } from '../components/InkLandscape';
import { MathPreview } from '../components/MathPreview';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import type { StatusFilter } from '../types/question';

const PAGE_SIZE = 20;

export function BrowsePage() {
  const { indexData, indexLoading, indexError, progress } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [volumeFilter, setVolumeFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>(
    () => searchParams.get('chapter') ?? 'all'
  );
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showFilters, setShowFilters] = useState(true);
  const [page, setPage] = useState(1);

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
    setSearchParams({}, { replace: true });
  };

  if (indexLoading) {
    return (
      <div className="py-16 text-center font-serif-tc text-[var(--text-muted)]">
        展卷載入題庫索引中⋯⋯
      </div>
    );
  }

  if (indexError || !indexData) {
    return (
      <div className="py-16 text-center text-[var(--seal-red)]">
        {indexError ?? '無法載入題庫資料'}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Classical Ink-Wash Landscape Hero Banner */}
      <section className="relative overflow-hidden classical-frame rounded-md px-6 py-7 sm:px-8 sm:py-9">
        <HeroInkBanner />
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
              {indexData.stats.svgCount} 幅幾何矢量圖形。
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

      {/* Search & Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="檢索題號（如 122a、V2-189）、題幹、考點或關鍵字⋯⋯"
            className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--mineral-blue)]"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-serif-tc text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors"
        >
          <Filter className="w-4 h-4 text-[var(--text-muted)]" />
          <span>{showFilters ? '收合卷目篩選' : '展開卷目篩選'}</span>
        </button>
      </div>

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
                {[1, 2, 3, 4, 5].map((d) => (
                  <option key={d} value={String(d)}>
                    ★ {d} 級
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

      {/* Classical Index Slips List */}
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
                className={`group block classical-frame rounded-r-md border-l-[3px] ${accentColor} p-4 hover:border-[var(--mineral-blue)] transition-colors`}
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
          <span className="text-sm font-serif-tc text-[var(--text-muted)]">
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
