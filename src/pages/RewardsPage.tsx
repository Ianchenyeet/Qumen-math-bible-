import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Share2, Zap } from 'lucide-react';
import { HeroInkBanner } from '../components/InkLandscape';
import { ReportCardModal } from '../components/ReportCardModal';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { MASTER_MINDSETS, SPECIAL_THEME_DEFS } from '../lib/rewards';
import { BOSS_SEALS } from '../lib/wuxia';

export function RewardsPage() {
  const {
    lowDataMode,
    cultivation,
    cultivationSummary,
    bossProgress,
    allBossesCleared,
    specialTheme,
    setSpecialTheme,
    rewardsData,
    rewardsSummary,
  } = useApp();

  const [showReportCard, setShowReportCard] = useState(false);
  const [showMindsets, setShowMindsets] = useState(true);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden classical-frame classical-corner-frame rounded-md px-6 py-6 sm:px-8 sm:py-8">
        {!lowDataMode && <HeroInkBanner />}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <SealStamp text="功名" size="sm" variant="outline" />
              <span className="text-xs font-serif-tc tracking-[0.2em] text-[var(--text-muted)]">
                榮譽印信 · 限定主題 · 心法圖鑑 · 快劍試煉
              </span>
            </div>
            <h1 className="font-serif-tc text-2xl sm:text-3xl font-bold tracking-wider text-[var(--text-ink)]">
              《瞿門功名錄》
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              目前境界：<strong className="text-[var(--seal-red)]">{cultivationSummary.rank.title}</strong>（{cultivationSummary.score} 分）· 已解鎖{' '}
              <strong className="text-[var(--gold-ochre)]">{rewardsSummary.unlockedAchievementCount}</strong> / {rewardsSummary.achievements.length} 項成就
              {rewardsSummary.streaks.currentStreak > 0 && (
                <>
                  {' '}· <strong className="text-[var(--seal-red)]">🔥 連修 {rewardsSummary.streaks.currentStreak} 天</strong>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowReportCard(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[var(--gold-ochre)] hover:opacity-90 text-[#15130f] text-sm font-serif-tc font-semibold tracking-wider cursor-pointer shrink-0 shadow-xs"
          >
            <Share2 className="w-4 h-4" />
            <span>產出修習戰報卡</span>
          </button>
        </div>
      </section>

      {/* Speed-Run Sprint Card */}
      <div className="classical-frame rounded-md p-5 flex flex-wrap items-center justify-between gap-4 border-l-[3px] border-l-[var(--seal-red)]">
        <div className="space-y-1 min-w-0">
          <div className="text-base font-serif-tc font-bold text-[var(--seal-red)] flex items-center gap-1.5">
            <Zap className="w-4 h-4 shrink-0" />
            <span>快劍連擊模式（3 分鐘限時快刷）</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            {rewardsSummary.speedRunUnlocked
              ? `專刷 ★1～★2 基礎題拚 Combo！歷史最佳 ${rewardsData.speedRunBest.bestScore} 分 · 最高連擊 ×${rewardsData.speedRunBest.bestCombo}`
              : `再完成 ${Math.max(0, 5 - cultivation.totalAttempts)} 題系統自動判題作答即可解鎖`}
          </p>
        </div>
        <Link
          to="/speed-run"
          className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-serif-tc font-semibold shrink-0 ${
            rewardsSummary.speedRunUnlocked
              ? 'bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0]'
              : 'border border-[var(--border-ink)] text-[var(--text-muted)]'
          }`}
        >
          {rewardsSummary.speedRunUnlocked ? '拔劍挑戰 →' : '查看解鎖條件'}
        </Link>
      </div>

      {/* Special Unlockable Themes */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-serif-tc font-bold">限定秘笈主題</h2>
          <button
            type="button"
            onClick={() => setSpecialTheme('none')}
            className={`text-xs font-serif-tc px-2.5 py-1 rounded-sm border cursor-pointer ${
              specialTheme === 'none'
                ? 'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/15 text-[var(--mineral-blue)] font-semibold'
                : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
            }`}
          >
            使用預設日夜主題
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SPECIAL_THEME_DEFS.map((t) => {
            const unlocked = rewardsSummary.unlockedThemes[t.id];
            const active = specialTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                disabled={!unlocked}
                onClick={() => setSpecialTheme(active ? 'none' : t.id)}
                className={`text-left p-3 rounded-sm border transition-all ${
                  active
                    ? 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/12'
                    : unlocked
                      ? 'border-[var(--border-ink)] hover:border-[var(--gold-ochre)]/70 cursor-pointer'
                      : 'border-[var(--border-ink)]/60 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="w-4 h-4 rounded-full border shrink-0"
                    style={{ backgroundColor: t.swatchBg, borderColor: t.swatchAccent }}
                  />
                  <span className="font-serif-tc font-bold text-xs">{t.name}</span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {active ? '套用中 ✓' : unlocked ? '點擊套用' : t.unlockRule}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievements Cabinet (《瞿門功名錄》) */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-serif-tc font-bold flex items-center gap-2">
            <Award className="w-4 h-4 text-[var(--gold-ochre)]" />
            <span>成就印信</span>
          </h2>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            已解鎖 <strong className="text-[var(--gold-ochre)]">{rewardsSummary.unlockedAchievementCount}</strong> / {rewardsSummary.achievements.length}
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {rewardsSummary.achievements.map((a) => (
            <div
              key={a.id}
              className={`p-3 rounded-sm border flex items-start gap-2.5 ${
                a.unlocked
                  ? 'border-[var(--gold-ochre)]/60 bg-[var(--gold-ochre)]/10'
                  : 'border-[var(--border-ink)]/60 bg-[var(--bg-subtle)]/25 opacity-60'
              }`}
            >
              <SealStamp
                text={a.seal}
                size="sm"
                variant={a.unlocked ? 'solid' : 'outline'}
                className={a.unlocked ? 'gold-master-seal shrink-0' : 'shrink-0'}
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-serif-tc font-bold text-xs truncate">
                    {a.title}
                    {a.extraLabel ? `（${a.extraLabel}）` : ''}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">
                    {a.progressText}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] leading-snug">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Huashan Boss Seals Cabinet (only shown after defeating at least 1 boss) */}
      {Object.keys(bossProgress).length > 0 && (
        <div className="classical-frame rounded-md p-5 border-l-[3px] border-l-[var(--gold-ochre)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-serif-tc font-bold text-[var(--gold-ochre)]">
              華山絕頂 · 五絕印信櫃
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs font-serif-tc">
              {rewardsSummary.unlockedThemes.gold && (
                <button
                  type="button"
                  onClick={() => setSpecialTheme(specialTheme === 'gold' ? 'none' : 'gold')}
                  className="px-2.5 py-1 rounded-sm border border-[var(--gold-ochre)] text-[var(--gold-ochre)] hover:bg-[var(--gold-ochre)]/15 cursor-pointer"
                >
                  {specialTheme === 'gold' ? '黑金秘笈：開啟中' : '啟用黑金秘笈'}
                </button>
              )}
              <Link
                to="/secret/huashan"
                className="px-2.5 py-1 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-[var(--text-ink)]"
              >
                {allBossesCleared ? '查看破關帖' : '繼續挑戰'}
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {BOSS_SEALS.map((b) => {
              const earned = Boolean(bossProgress[b.id]);
              return (
                <div
                  key={b.id}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-serif-tc ${
                    earned
                      ? 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/12 text-[var(--gold-ochre)] font-semibold'
                      : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/30 text-[var(--text-muted)] opacity-50'
                  }`}
                >
                  <SealStamp
                    text={b.seal}
                    size="sm"
                    variant={earned ? 'solid' : 'outline'}
                    className={earned ? 'gold-master-seal' : ''}
                  />
                  <span>{earned ? `《${b.skill}》` : '未解鎖'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mindsets Collection (江湖心法圖鑑) */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-serif-tc font-bold">江湖心法圖鑑</h2>
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono text-[var(--text-muted)]">
              已收集 <strong className="text-[var(--gold-ochre)]">{rewardsSummary.unlockedMindsetCount}</strong> / {MASTER_MINDSETS.length} 則
            </span>
            <button
              type="button"
              onClick={() => setShowMindsets((v) => !v)}
              className="px-2.5 py-1 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] font-serif-tc cursor-pointer"
            >
              {showMindsets ? '收合圖鑑' : '展開圖鑑'}
            </button>
          </div>
        </div>
        {showMindsets && (
          <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
            {MASTER_MINDSETS.map((m, idx) => {
              const unlocked = idx < rewardsSummary.unlockedMindsetCount;
              return (
                <div
                  key={m.seal}
                  className={`p-3 rounded-sm border text-xs flex items-start gap-2.5 ${
                    unlocked
                      ? 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/35'
                      : 'border-[var(--border-ink)]/40 opacity-45'
                  }`}
                >
                  <SealStamp text={unlocked ? m.seal : '未解'} size="sm" variant="outline" />
                  <p className="leading-relaxed font-serif-tc">
                    {unlocked ? m.quote : '完成更多《瞿門功名錄》成就即可解鎖此則江湖心法。'}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showReportCard && <ReportCardModal onClose={() => setShowReportCard(false)} />}
    </div>
  );
}
