import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BarChart3, BookOpen, Moon, ScrollText, Shuffle, Sun, X, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOTER_WUXIA_LINES, WUXIA_SCROLL_QUOTES } from '../lib/wuxia';
import { FooterInkMist } from './InkLandscape';
import { SealStamp } from './SealStamp';

export function Layout({ children }: { children: ReactNode }) {
  const {
    theme,
    toggleTheme,
    lowDataMode,
    toggleLowDataMode,
    progress,
    indexData,
    allBossesCleared,
    goldTheme,
    toggleGoldTheme,
  } = useApp();
  const sealTapCountRef = useRef(0);
  const sealTapTimerRef = useRef<number | null>(null);
  const [scrollModalIdx, setScrollModalIdx] = useState<number | null>(null);
  const [footerQuoteIdx, setFooterQuoteIdx] = useState(0);

  const handleSealClick = (e: MouseEvent) => {
    sealTapCountRef.current += 1;
    if (sealTapTimerRef.current) window.clearTimeout(sealTapTimerRef.current);
    sealTapTimerRef.current = window.setTimeout(() => {
      sealTapCountRef.current = 0;
    }, 2500);

    if (sealTapCountRef.current >= 5) {
      e.preventDefault();
      sealTapCountRef.current = 0;
      const randomIdx = Math.floor(Math.random() * WUXIA_SCROLL_QUOTES.length);
      setScrollModalIdx(randomIdx);
    }
  };

  const drawNextScroll = () => {
    setScrollModalIdx((prev) => {
      if (WUXIA_SCROLL_QUOTES.length <= 1) return 0;
      let next = Math.floor(Math.random() * WUXIA_SCROLL_QUOTES.length);
      if (next === prev) next = (next + 1) % WUXIA_SCROLL_QUOTES.length;
      return next;
    });
  };

  const masteredCount = Object.values(progress).filter((s) => s.mastered).length;
  const totalCount = indexData?.stats.originalCount ?? 797;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
      isActive
        ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-semibold'
        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
    }`;

  const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-serif-tc border-b-2 transition-colors ${
      isActive
        ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
        : 'border-transparent text-[var(--text-muted)]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-ink)] paper-texture transition-colors">
      <header className="sticky top-0 z-30 border-b border-[var(--border-ink)] bg-[var(--bg-card)]/94 backdrop-blur-md no-print">
        <div className="max-w-5xl mx-auto px-4 h-14 sm:h-15 flex items-center justify-between gap-2 sm:gap-3">
          <Link
            to="/"
            onClick={handleSealClick}
            className="flex items-center gap-2 text-[var(--text-ink)] shrink-0 group"
          >
            <SealStamp
              text="瞿門"
              size="md"
              variant="solid"
              className={allBossesCleared ? 'gold-master-seal' : ''}
            />
            <div className="flex flex-col">
              <span className="font-serif-tc font-bold text-base sm:text-lg tracking-wider leading-tight">
                瞿門秘笈
              </span>
              <span className="hidden sm:block text-[11px] tracking-widest text-[var(--text-muted)]">
                高中數學題庫典藏
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-3 h-full">
            <NavLink to="/" end className={navClass}>
              <BookOpen className="w-4 h-4" />
              <span className="font-serif-tc tracking-wide">題庫瀏覽</span>
            </NavLink>
            <NavLink to="/notes" className={navClass}>
              <ScrollText className="w-4 h-4" />
              <span className="font-serif-tc tracking-wide">重點整理</span>
            </NavLink>
            <NavLink to="/practice" className={navClass}>
              <Shuffle className="w-4 h-4" />
              <span className="font-serif-tc tracking-wide">模擬出題</span>
            </NavLink>
            <NavLink to="/stats" className={navClass}>
              <BarChart3 className="w-4 h-4" />
              <span className="font-serif-tc tracking-wide">學習統計</span>
            </NavLink>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/stats"
              title="已熟練題數"
              className="hidden md:inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-ink)] tabular-nums"
            >
              <span className="text-[var(--jade-green)] font-semibold">熟練</span>
              <span className="font-mono font-semibold">
                {masteredCount}/{totalCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleLowDataMode}
              aria-label={lowDataMode ? '關閉低網速省流模式' : '開啟低網速省流模式'}
              title={
                lowDataMode
                  ? '低網速省流模式（已開啟：停用外部字型與裝飾，點擊切換標準模式）'
                  : '開啟低網速省流模式（極速載入、節省流量）'
              }
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border text-xs transition-colors cursor-pointer ${
                lowDataMode
                  ? 'border-[var(--jade-green)] bg-[var(--jade-green)]/15 text-[var(--jade-green)] font-semibold'
                  : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span className="font-serif-tc">{lowDataMode ? '省流中' : '省流'}</span>
            </button>

            {allBossesCleared && (
              <button
                type="button"
                onClick={toggleGoldTheme}
                title={goldTheme ? '切換回原本主題' : '切換隱藏獎勵「黑金秘笈」主題'}
                className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border text-xs transition-colors cursor-pointer font-serif-tc ${
                  goldTheme
                    ? 'border-[#d4a64a] bg-[#d4a64a]/20 text-[#e5be67] font-semibold'
                    : 'border-[var(--gold-ochre)]/60 bg-[var(--bg-subtle)]/70 text-[var(--gold-ochre)] hover:bg-[var(--gold-ochre)]/15'
                }`}
              >
                <span>{goldTheme ? '黑金中' : '黑金'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切換為宣紙日覽' : '切換為松煙夜讀'}
              title={theme === 'dark' ? '切換為宣紙日覽（淺色）' : '切換為松煙夜讀（深色）'}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 text-[var(--text-muted)] hover:text-[var(--text-ink)] transition-colors cursor-pointer text-xs"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="font-serif-tc">{theme === 'dark' ? '淺色' : '深色'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation with Explicit Chinese Labels */}
        <nav className="sm:hidden grid grid-cols-4 border-t border-[var(--border-ink)]/70 bg-[var(--bg-card)]">
          <NavLink to="/" end className={mobileNavClass}>
            <BookOpen className="w-4 h-4" />
            <span>題庫</span>
          </NavLink>
          <NavLink to="/notes" className={mobileNavClass}>
            <ScrollText className="w-4 h-4" />
            <span>重點</span>
          </NavLink>
          <NavLink to="/practice" className={mobileNavClass}>
            <Shuffle className="w-4 h-4" />
            <span>出題</span>
          </NavLink>
          <NavLink to="/stats" className={mobileNavClass}>
            <BarChart3 className="w-4 h-4" />
            <span>統計</span>
          </NavLink>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8">{children}</main>

      <footer className="relative border-t border-[var(--border-ink)] bg-[var(--bg-card)]/80 overflow-hidden no-print">
        {!lowDataMode && <FooterInkMist />}
        <div className="max-w-5xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-serif-tc tracking-wide text-[var(--text-ink)]">
              原題來源：瞿基德老師《瞿門秘笈》，經老師授權公開分享
            </p>
            <button
              type="button"
              onClick={() => setFooterQuoteIdx((i) => (i + 1) % FOOTER_WUXIA_LINES.length)}
              title="點擊換一句江湖心法"
              className="text-[11px] font-serif-tc text-[var(--text-muted)]/85 hover:text-[var(--seal-red)] transition-colors cursor-pointer"
            >
              {FOOTER_WUXIA_LINES[footerQuoteIdx]}
            </button>
          </div>
          <p className="tracking-wide tabular-nums flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>
              共收錄 {indexData?.stats.originalCount ?? 797} 題原題 ·{' '}
              {indexData?.stats.variantCount ?? 1594} 題變體（總計{' '}
              {indexData?.stats.totalCount ?? 2391} 題）· {indexData?.stats.noteCount ?? 64}{' '}
              條數 A 核心重點整理
            </span>
            <span>·</span>
            <Link
              to="/api-docs"
              className="text-[var(--mineral-blue)] hover:underline font-serif-tc"
            >
              AI / MCP 串接
            </Link>
          </p>
        </div>
      </footer>

      {/* Secret 5-tap 瞿門 Seal Modal */}
      {scrollModalIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs no-print"
          onClick={() => setScrollModalIdx(null)}
        >
          <div
            className="classical-frame classical-corner-frame rounded-md max-w-md w-full p-6 space-y-4 bg-[var(--bg-card)] text-[var(--text-ink)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-3">
              <div className="flex items-center gap-2.5">
                <SealStamp
                  text={WUXIA_SCROLL_QUOTES[scrollModalIdx].seal}
                  size="sm"
                  variant="solid"
                />
                <div>
                  <h3 className="font-serif-tc font-bold text-base">瞿門藏經閣 · 心法籤</h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {WUXIA_SCROLL_QUOTES[scrollModalIdx].style} · 隱藏彩蛋
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScrollModalIdx(null)}
                aria-label="關閉"
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-serif-tc text-sm sm:text-base leading-relaxed py-2">
              {WUXIA_SCROLL_QUOTES[scrollModalIdx].quote}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-ink)]/60">
              <Link
                to="/secret/huashan"
                onClick={() => setScrollModalIdx(null)}
                className="text-xs font-serif-tc text-[var(--gold-ochre)] hover:text-[var(--seal-red)] hover:underline"
              >
                推開密室石門 →
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={drawNextScroll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>再抽一籤</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScrollModalIdx(null)}
                  className="px-3.5 py-1.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
                >
                  收起秘笈
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
