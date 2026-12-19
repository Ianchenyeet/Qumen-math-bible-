import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  List,
  RotateCcw,
  Search,
  Shuffle,
} from 'lucide-react';
import { HeroInkBanner } from '../components/InkLandscape';
import { NetworkErrorCard, PageSkeleton } from '../components/LoadingSkeleton';
import { MathContent } from '../components/MathContent';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { fetchNotes } from '../lib/dataLoader';
import type { NoteItem, NotesData } from '../types/question';

export function NotesPage() {
  const { indexData, notesProgress, toggleNoteFlag, lowDataMode } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const [notesData, setNotesData] = useState<NotesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<string>(
    () => searchParams.get('chapter') ?? 'all'
  );
  const [onlyDiagram, setOnlyDiagram] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(
    () => searchParams.get('bookmarked') === '1'
  );
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(['N-001']));
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchNotes()
      .then((data) => {
        if (!cancelled) {
          setNotesData(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '無法載入重點整理');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync URL ?chapter=... and ?bookmarked=1 deep links
  useEffect(() => {
    const ch = searchParams.get('chapter');
    if (ch) {
      setChapterFilter(ch);
    }
    if (searchParams.get('bookmarked') === '1') {
      setOnlyBookmarked(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!notesData) return;
    const hashId = location.hash.replace(/^#/, '');
    if (hashId && notesData.notes.some((n) => n.id === hashId)) {
      setExpandedIds((prev) => new Set(prev).add(hashId));
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else if (chapterFilter !== 'all') {
      const matching = notesData.notes.filter((n) => n.chapter === chapterFilter);
      if (matching.length > 0) {
        setExpandedIds(new Set(matching.map((n) => n.id)));
      }
    }
  }, [notesData, location.hash, chapterFilter]);

  const questionCountByChapter = useMemo(() => {
    const map = new Map<string, number>();
    if (!indexData) return map;
    for (const item of indexData.items) {
      map.set(item.chapter, (map.get(item.chapter) ?? 0) + 1);
    }
    return map;
  }, [indexData]);

  const filteredNotes = useMemo(() => {
    if (!notesData) return [];
    const q = query.trim().toLowerCase();

    return notesData.notes.filter((note) => {
      if (chapterFilter !== 'all' && note.chapter !== chapterFilter) return false;
      if (onlyDiagram && !note.hasDiagram) return false;
      const st = notesProgress[note.id];
      if (onlyBookmarked && !st?.bookmarked) return false;
      if (onlyUnread && st?.read) return false;

      if (q) {
        const haystack = [
          note.id,
          String(note.noteNumber),
          note.title,
          note.chapter,
          note.searchText,
          ...note.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [notesData, query, chapterFilter, onlyDiagram, onlyBookmarked, onlyUnread, notesProgress]);

  const tocGroups = useMemo(() => {
    const groups = new Map<string, NoteItem[]>();
    for (const n of filteredNotes) {
      const list = groups.get(n.chapter) ?? [];
      list.push(n);
      groups.set(n.chapter, list);
    }
    return [...groups.entries()];
  }, [filteredNotes]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedIds(new Set(filteredNotes.map((n) => n.id)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const jumpToNote = (id: string) => {
    setExpandedIds((prev) => new Set(prev).add(id));
    setMobileTocOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleChapterSelect = (ch: string) => {
    setChapterFilter(ch);
    if (ch === 'all') {
      searchParams.delete('chapter');
    } else {
      searchParams.set('chapter', ch);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    handleChapterSelect('all');
    setOnlyDiagram(false);
    setOnlyBookmarked(false);
    setOnlyUnread(false);
  };

  if (loading) {
    return <PageSkeleton cards={4} />;
  }

  if (error || !notesData) {
    return <NetworkErrorCard message={error ?? '無法載入重點整理資料'} />;
  }

  const readCount = Object.values(notesProgress).filter((s) => s.read).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden classical-frame classical-corner-frame rounded-md px-6 py-6 sm:px-8 sm:py-8">
        {!lowDataMode && <HeroInkBanner />}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <SealStamp text="心法" size="sm" variant="outline" />
              <span className="text-xs font-serif-tc tracking-[0.2em] text-[var(--text-muted)]">
                瞿基德老師《瞿門秘笈：重點整理－數A》
              </span>
            </div>
            <h1 className="font-serif-tc text-2xl sm:text-3xl font-bold tracking-wider text-[var(--text-ink)]">
              數 A 核心重點整理
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              共收錄{' '}
              <strong className="text-[var(--text-ink)]">{notesData.stats.noteCount}</strong> 條心法要訣、
              <strong className="text-[var(--text-ink)]">{notesData.stats.chapterCount}</strong> 個章節、
              <strong className="text-[var(--text-ink)]">{notesData.stats.svgCount}</strong> 幅幾何圖解。
              已讀 <strong className="text-[var(--jade-green)]">{readCount}</strong> /{' '}
              {notesData.stats.noteCount} 條。
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-xs font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              全部展開
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-xs font-serif-tc hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              全部收合
            </button>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <div className="classical-frame rounded-md p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋重點編號（如 29、N-029）、標題、公式內文或關鍵字⋯⋯"
              className="w-full pl-10 pr-4 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--mineral-blue)]"
            />
          </div>

          <select
            value={chapterFilter}
            onChange={(e) => handleChapterSelect(e.target.value)}
            className="sm:w-56 px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-sm text-[var(--text-ink)]"
          >
            <option value="all">全部章節（16 章）</option>
            {notesData.chapters.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyDiagram}
                onChange={(e) => setOnlyDiagram(e.target.checked)}
                className="accent-[var(--mineral-blue)]"
              />
              <span className="font-serif-tc">僅看含圖解</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyBookmarked}
                onChange={(e) => setOnlyBookmarked(e.target.checked)}
                className="accent-[var(--gold-ochre)]"
              />
              <span className="font-serif-tc">僅看已珍藏</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyUnread}
                onChange={(e) => setOnlyUnread(e.target.checked)}
                className="accent-[var(--seal-red)]"
              />
              <span className="font-serif-tc">僅看未讀</span>
            </label>
          </div>

          <div className="flex items-center gap-3 text-[var(--text-muted)]">
            <span>
              符合：<strong className="text-[var(--text-ink)]">{filteredNotes.length}</strong> 條
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[var(--seal-red)] hover:underline cursor-pointer font-serif-tc"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重設</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Quick TOC */}
      <div className="lg:hidden classical-frame rounded-md overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          className="w-full px-4 py-2.5 flex items-center justify-between text-sm font-serif-tc font-semibold bg-[var(--bg-subtle)]/50 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <List className="w-4 h-4 text-[var(--mineral-blue)]" />
            快速跳轉目錄（{filteredNotes.length} 條）
          </span>
          {mobileTocOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {mobileTocOpen && (
          <div className="p-3 max-h-72 overflow-y-auto space-y-2 border-t border-[var(--border-ink)]">
            {tocGroups.map(([ch, list]) => (
              <div key={ch} className="space-y-1">
                <div className="text-xs font-serif-tc font-bold text-[var(--mineral-blue)]">
                  {ch}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {list.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => jumpToNote(n.id)}
                      className="text-xs px-2 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 hover:border-[var(--seal-red)] cursor-pointer text-left"
                    >
                      {n.noteNumber}. {n.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content + Desktop Sticky TOC */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6 items-start">
        <div className="space-y-3 min-w-0">
          {filteredNotes.length === 0 ? (
            <div className="classical-frame rounded-md p-12 text-center font-serif-tc text-[var(--text-muted)]">
              查無符合條件之重點條目。
            </div>
          ) : (
            filteredNotes.map((note) => {
              const isOpen = expandedIds.has(note.id);
              const st = notesProgress[note.id] ?? {};
              const qCount = questionCountByChapter.get(note.chapter) ?? 0;

              return (
                <article
                  key={note.id}
                  id={note.id}
                  className="cv-card classical-frame rounded-md overflow-hidden scroll-mt-20"
                >
                  {/* Card Header */}
                  <div className="px-4 py-3.5 sm:px-5 bg-[var(--bg-subtle)]/40 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(note.id)}
                      className="flex-1 text-left flex items-start gap-3 cursor-pointer min-w-0"
                    >
                      <SealStamp
                        text={String(note.noteNumber).padStart(2, '0')}
                        size="sm"
                        variant={st.read ? 'outline' : 'solid'}
                        className="mt-0.5 font-mono tracking-normal"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif-tc font-bold text-base text-[var(--text-ink)]">
                            {note.title}
                          </span>
                          <span className="text-xs font-serif-tc text-[var(--mineral-blue)] font-medium">
                            {note.chapter}
                          </span>
                          {note.hasDiagram && (
                            <span className="inline-flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--text-muted)]">
                              <ImageIcon className="w-3 h-3" />
                              圖解
                            </span>
                          )}
                        </div>
                        {!isOpen && note.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {note.keywords.slice(0, 5).map((kw) => (
                              <span
                                key={kw}
                                className="text-[11px] text-[var(--text-muted)] bg-[var(--bg-card)] px-1.5 py-0.5 rounded-sm border border-[var(--border-ink)]/60"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleNoteFlag(note.id, 'read')}
                        title={st.read ? '取消已讀' : '標記已讀'}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm border text-xs font-serif-tc transition-colors cursor-pointer ${
                          st.read
                            ? 'bg-[var(--jade-green)] text-[#faf7f0] border-[var(--jade-green)]'
                            : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{st.read ? '已讀' : '未讀'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleNoteFlag(note.id, 'bookmarked')}
                        title={st.bookmarked ? '取消珍藏' : '珍藏重點'}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm border text-xs font-serif-tc transition-colors cursor-pointer ${
                          st.bookmarked
                            ? 'bg-[var(--gold-ochre)] text-[#faf7f0] border-[var(--gold-ochre)]'
                            : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{st.bookmarked ? '已藏' : '珍藏'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleExpand(note.id)}
                        aria-label={isOpen ? '收合' : '展開'}
                        className="p-1.5 rounded-sm border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
                      >
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Body */}
                  {isOpen && (
                    <div className="border-t border-[var(--border-ink)]">
                      <div className="p-5 sm:p-6">
                        <MathContent content={note.content} className="text-sm sm:text-base" />

                        {note.keywords.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-4 mt-4 border-t border-[var(--border-ink)]/60">
                            <span className="text-xs font-serif-tc text-[var(--text-muted)] mr-1">
                              關鍵詞：
                            </span>
                            {note.keywords.map((kw) => (
                              <span
                                key={kw}
                                className="text-xs px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)]"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Notes -> Questions Bidirectional Footer */}
                      <div className="px-5 py-3 border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]/30 flex flex-wrap items-center justify-between gap-2">
                        {qCount > 0 ? (
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              to={`/?chapter=${encodeURIComponent(note.chapter)}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc transition-opacity"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>練習相關題目（{qCount} 題）</span>
                            </Link>
                            <Link
                              to={`/practice?chapter=${encodeURIComponent(note.chapter)}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc text-[var(--text-ink)] transition-colors"
                            >
                              <Shuffle className="w-3.5 h-3.5" />
                              <span>本章演武抽題</span>
                            </Link>
                          </div>
                        ) : (
                          <span className="text-xs font-serif-tc text-[var(--text-muted)]">
                            目前題庫收錄第一～三冊（本章節尚無對應題目）
                          </span>
                        )}

                        <span className="text-[11px] font-mono text-[var(--text-muted)]">
                          {note.id}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* Desktop Sticky TOC */}
        <aside className="hidden lg:block sticky top-20 classical-frame rounded-md p-4 max-h-[calc(100vh-6.5rem)] overflow-y-auto space-y-3">
          <div className="text-sm font-serif-tc font-bold pb-2 border-b border-[var(--border-ink)] flex items-center justify-between">
            <span>速查目錄</span>
            <span className="text-xs font-normal text-[var(--text-muted)]">
              {filteredNotes.length} 條
            </span>
          </div>
          <div className="space-y-3">
            {tocGroups.map(([ch, list]) => (
              <div key={ch} className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleChapterSelect(chapterFilter === ch ? 'all' : ch)}
                  className="text-xs font-serif-tc font-bold text-[var(--mineral-blue)] hover:underline cursor-pointer text-left"
                >
                  {ch}（{list.length}）
                </button>
                <ul className="space-y-0.5 pl-1">
                  {list.map((n) => {
                    const isRead = notesProgress[n.id]?.read;
                    return (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => jumpToNote(n.id)}
                          className={`w-full text-left text-xs py-1 px-1.5 rounded-sm truncate hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors ${
                            isRead ? 'text-[var(--jade-green)]' : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                          }`}
                          title={`${n.noteNumber}. ${n.title}`}
                        >
                          {String(n.noteNumber).padStart(2, '0')}. {n.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
