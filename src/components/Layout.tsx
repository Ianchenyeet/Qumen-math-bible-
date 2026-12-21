import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Award, BarChart3, BookOpen, HelpCircle, Moon, ScrollText, Shuffle, Sun, X, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOTER_WUXIA_LINES, WUXIA_SCROLL_QUOTES } from '../lib/wuxia';
import { SPECIAL_THEME_DEFS, type SpecialTheme } from '../lib/rewards';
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
    specialTheme,
    setSpecialTheme,
    rewardsSummary,
  } = useApp();

  const unlockedSpecialThemes = SPECIAL_THEME_DEFS.filter(
    (d) => rewardsSummary.unlockedThemes[d.id]
  );
  const activeSpecialDef = SPECIAL_THEME_DEFS.find((d) => d.id === specialTheme) ?? null;
  const cycleSpecialTheme = () => {
    const order: SpecialTheme[] = ['none', ...unlockedSpecialThemes.map((d) => d.id)];
    const curIdx = order.indexOf(specialTheme);
    const next = order[(curIdx + 1) % order.length];
    setSpecialTheme(next);
  };
  const sealTapCountRef = useRef(0);
  const sealTapTimerRef = useRef<number | null>(null);
  const [scrollModalIdx, setScrollModalIdx] = useState<number | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);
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
            <NavLink to="/rewards" className={navClass}>
              <Award className="w-4 h-4" />
              <span className="font-serif-tc tracking-wide">功名錄</span>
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

            {unlockedSpecialThemes.length > 0 && (
              <button
                type="button"
                onClick={cycleSpecialTheme}
                title={`點擊切換已解鎖秘笈主題（已解鎖 ${unlockedSpecialThemes.length} 款）`}
                className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border text-xs transition-colors cursor-pointer font-serif-tc ${
                  activeSpecialDef
                    ? 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/18 text-[var(--gold-ochre)] font-semibold'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                <span>{activeSpecialDef ? `${activeSpecialDef.shortName}中` : '秘笈主題'}</span>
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

            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              aria-label="網站功能說明"
              title="網站功能說明"
              className="inline-flex items-center justify-center p-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/70 text-[var(--text-muted)] hover:text-[var(--text-ink)] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation with Explicit Chinese Labels */}
        <nav className="sm:hidden grid grid-cols-5 border-t border-[var(--border-ink)]/70 bg-[var(--bg-card)]">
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
          <NavLink to="/rewards" className={mobileNavClass}>
            <Award className="w-4 h-4" />
            <span>功名</span>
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

      {/* Full Site Feature Guide Modal */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs no-print"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="classical-frame classical-corner-frame rounded-md max-w-2xl w-full max-h-[84vh] flex flex-col bg-[var(--bg-card)] text-[var(--text-ink)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-6 py-4 border-b border-[var(--border-ink)] shrink-0">
              <div className="flex items-center gap-2.5">
                <SealStamp text="指南" size="sm" variant="solid" />
                <div>
                  <h3 className="font-serif-tc font-bold text-base sm:text-lg">
                    《瞿門秘笈》全站功能指南
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    高中數學第一至三冊 · 2,391 題互動題庫與 64 條數 A 重點
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="關閉"
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 overflow-y-auto text-xs sm:text-sm leading-relaxed">
              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  一、題庫瀏覽與進階篩選
                </h4>
                <p className="text-[var(--text-muted)]">
                  收錄 797 題原題與 1,594 題變體（總計 2,391 題）及 206 張幾何 SVG。支援依「冊別、章節、題型（含選擇題合集）、難度（★1～★5）、學習狀態」交叉篩選；搜尋框可按快捷鍵 <code className="px-1 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-ink)]">/</code> 聚焦，支援題號（如 <code className="px-1 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-ink)]">122a</code>）、考點與關鍵字。點開題目再返回時，會自動保留您剛剛的篩選與搜尋條件。
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  二、單題互動練習
                </h4>
                <p className="text-[var(--text-muted)]">
                  每題可自由切換「原題 / 變體 A / 變體 B」或隨機抽變體。單選、多選與仿學測填充空格皆支援自動判題；證明題提供手寫筆記自評；內建手寫草稿紙。下方提供「師門點撥（提示）／答案／完整解析」三段展開，並支援「← / →」快速換題、分享單題連結與「複製給 AI 講解」。
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  三、數 A 重點整理（64 條）
                </h4>
                <p className="text-[var(--text-muted)]">
                  涵蓋 16 個章節與 40 張矢量圖解，支援快速目錄（TOC）、只看「含圖解／已珍藏／未讀」與全文搜尋。並與題庫雙向連動：可從重點一鍵練習相關題目，也可從題目直連該章節核心公式。
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  四、模擬出題與考卷系統
                </h4>
                <p className="text-[var(--text-muted)]">
                  可自訂冊別、章節、題型、難度（★1～★5）與題數（最高從 2,391 題池不重複抽出）。採嚴格考試模式（交卷後才一次批改與看詳解），支援仿學測多選部分給分、逐題訂正、<strong>固定時間／依難度動態配時（標準、從容、衝刺）</strong>、以及<strong>全部清單／逐題顯示</strong>切換。完成後可列印或存成<strong>題目卷 PDF 與解答解析卷 PDF</strong>，也能分享考卷連結並自動保存最近 30 份考卷紀錄。
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  五、學習統計、離線快取與效能模式
                </h4>
                <p className="text-[var(--text-muted)]">
                  獨立的「<strong>功名錄</strong>」分頁收錄 <strong>13 項成就印信</strong>、<strong>4 款限定秘笈主題</strong>、<strong>24 則江湖心法圖鑑</strong>、<strong>快劍連擊模式</strong>與隨時可產出分享的<strong>修習戰報卡</strong>。「<strong>學習統計</strong>」則專注於客觀修為積分與江湖境界、公開江湖修為排行榜、網站總解題數、個人熟練度／錯題本／珍藏清單、JSON 匯出匯入與離線快取。
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--mineral-blue)]">
                  六、AI / MCP 串接
                </h4>
                <p className="text-[var(--text-muted)]">
                  本網站提供公開 REST API 與遠端 MCP 伺服器，可讓您的 AI 助理直接查題、出卷、批改並提供解析，詳細使用說明請見頁尾「AI / MCP 串接」。
                </p>
              </section>

              <section className="p-3.5 rounded-sm border border-[var(--gold-ochre)]/40 bg-[var(--gold-ochre)]/8 space-y-1">
                <h4 className="font-serif-tc font-bold text-[var(--gold-ochre)]">
                  隱藏彩蛋
                </h4>
                <p className="text-xs text-[var(--text-muted)]">
                  江湖傳聞，本秘笈字裡行間藏有數個武俠小彩蛋與一處絕頂試煉密境——不妨多留意網頁角落、頁尾文字與印章，有緣者自會遇見。
                </p>
              </section>
            </div>

            <div className="px-6 py-3 border-t border-[var(--border-ink)] flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="px-4 py-1.5 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
              >
                明白了，開始修習
              </button>
            </div>
          </div>
        </div>
      )}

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
