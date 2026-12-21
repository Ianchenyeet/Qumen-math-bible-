import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Download,
  Globe,
  Shuffle,
  Trash2,
  Trophy,
  Upload,
  WifiOff,
  Award,
  Share2,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  checkOfflineCacheStatus,
  downloadAllOfflineData,
  fetchGlobalStats,
  fetchNotes,
  fetchScoreLeaderboard,
  submitScoreLeaderboard,
  type GlobalStats,
  type ScoreLeaderboardEntry,
} from '../lib/dataLoader';
import {
  exportProgressJson,
  getOrCreateBossClientToken,
  validateImportedProgress,
} from '../lib/storage';
import { BOSS_SEALS } from '../lib/wuxia';
import { MASTER_MINDSETS, SPECIAL_THEME_DEFS } from '../lib/rewards';
import { ReportCardModal } from '../components/ReportCardModal';
import type { NoteItem } from '../types/question';
import { SealStamp } from '../components/SealStamp';

export function StatsPage() {
  const {
    indexData,
    progress,
    notesProgress,
    examHistory,
    bossProgress,
    bossSignature,
    cultivation,
    cultivationSummary,
    leaderboardProfile,
    saveLeaderboardProfileRecord,
    allBossesCleared,
    specialTheme,
    setSpecialTheme,
    rewardsData,
    rewardsSummary,
    replaceProgress,
    mergeProgress,
    clearProgress,
  } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [offlineStatus, setOfflineStatus] = useState<{
    cachedCount: number;
    total: number;
    isComplete: boolean;
  } | null>(null);
  const [offlineProgress, setOfflineProgress] = useState<{ done: number; total: number } | null>(null);
  const offlineSupported = typeof window !== 'undefined' && 'caches' in window;
  const [globalStats, setGlobalStats] = useState<GlobalStats | null>(null);
  const [notesList, setNotesList] = useState<NoteItem[] | null>(null);
  const [lbEntries, setLbEntries] = useState<ScoreLeaderboardEntry[] | null>(null);
  const [lbAvailable, setLbAvailable] = useState(true);
  const [lbNameInput, setLbNameInput] = useState(() => leaderboardProfile?.name ?? '');
  const [lbSubmitting, setLbSubmitting] = useState(false);
  const [lbNotice, setLbNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [showReportCard, setShowReportCard] = useState(false);
  const [showMindsets, setShowMindsets] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchGlobalStats().then((st) => {
      if (!cancelled) setGlobalStats(st);
    });
    fetchScoreLeaderboard().then((res) => {
      if (cancelled) return;
      setLbEntries(res.entries);
      setLbAvailable(res.available);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-sync score in background if already registered on the leaderboard
  useEffect(() => {
    if (!leaderboardProfile || cultivation.totalAttempts < 1) return;
    let cancelled = false;
    submitScoreLeaderboard({
      clientToken: leaderboardProfile.clientToken,
      totalAttempts: cultivation.totalAttempts,
      score: cultivationSummary.score,
      rankTitle: cultivationSummary.rank.title,
      solvedCount: cultivationSummary.solvedUniqueCount,
      accuracyPct: cultivationSummary.rawAccuracyPct,
      badges: rewardsSummary.leaderboardBadges,
    }).then((res) => {
      if (!cancelled && res.ok && res.entries) {
        setLbEntries(res.entries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [
    leaderboardProfile,
    cultivation.totalAttempts,
    cultivationSummary.score,
    cultivationSummary.rank.title,
    cultivationSummary.solvedUniqueCount,
    cultivationSummary.rawAccuracyPct,
    rewardsSummary.leaderboardBadges,
  ]);

  const handleJoinLeaderboard = async () => {
    if (leaderboardProfile || lbSubmitting || cultivation.totalAttempts < 1) return;
    const trimmed = lbNameInput.trim();
    if (!trimmed) {
      setLbNotice({ type: 'err', text: '請先輸入您的姓名或江湖名號。' });
      return;
    }
    if (
      !window.confirm(
        `確定要以「${trimmed}」登錄江湖修為排行榜嗎？每份本機紀錄限登錄一次，名號送出後不可更改（分數會隨日後答題自動更新）。`
      )
    ) {
      return;
    }
    setLbSubmitting(true);
    setLbNotice(null);
    const token = getOrCreateBossClientToken();
    const res = await submitScoreLeaderboard({
      clientToken: token,
      name: trimmed,
      totalAttempts: cultivation.totalAttempts,
      score: cultivationSummary.score,
      rankTitle: cultivationSummary.rank.title,
      solvedCount: cultivationSummary.solvedUniqueCount,
      accuracyPct: cultivationSummary.rawAccuracyPct,
      badges: rewardsSummary.leaderboardBadges,
    });
    setLbSubmitting(false);

    if (res.ok && res.entry) {
      saveLeaderboardProfileRecord({
        clientToken: token,
        name: res.entry.name,
        registeredAt: Date.now(),
      });
      if (res.entries) setLbEntries(res.entries);
      setLbNotice({
        type: 'ok',
        text: `已成功登錄「${res.entry.name}」至江湖修為排行榜（目前第 ${res.entry.rank} 名）！`,
      });
    } else {
      setLbNotice({ type: 'err', text: res.error ?? '登錄失敗，請稍後再試。' });
    }
  };

  useEffect(() => {
    if (!offlineSupported) return;
    checkOfflineCacheStatus().then(setOfflineStatus);
  }, [offlineSupported]);

  const handleDownloadOffline = async () => {
    if (!offlineSupported || offlineProgress) return;
    setOfflineProgress({ done: 0, total: 5 });
    try {
      const res = await downloadAllOfflineData((done, total) => {
        setOfflineProgress({ done, total });
      });
      setOfflineStatus({ cachedCount: res.cachedCount, total: res.total, isComplete: true });
      setNotice({
        type: 'ok',
        text: '已將全部三冊 2,391 題與 64 條數 A 重點快取至本機，斷網時也能完整刷題！',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : '離線快取下載失敗，請確認網路連線後重試。',
      });
    } finally {
      setOfflineProgress(null);
    }
  };

  const summary = useMemo(() => {
    const total = indexData?.stats.originalCount ?? 797;
    let mastered = 0;
    let wrong = 0;
    let bookmarked = 0;
    for (const st of Object.values(progress)) {
      if (st.mastered) mastered++;
      if (st.wrong) wrong++;
      if (st.bookmarked) bookmarked++;
    }
    const touched = Object.keys(progress).length;
    return { total, mastered, wrong, bookmarked, unseen: Math.max(0, total - touched) };
  }, [indexData, progress]);

  const wuxiaRank = cultivationSummary.rank;

  const notesSummary = useMemo(() => {
    const total = indexData?.stats.noteCount ?? 64;
    let read = 0;
    const bookmarkedIds: string[] = [];
    for (const [id, st] of Object.entries(notesProgress)) {
      if (st.read) read++;
      if (st.bookmarked) bookmarkedIds.push(id);
    }
    bookmarkedIds.sort();
    return { total, read, bookmarked: bookmarkedIds.length, bookmarkedIds };
  }, [indexData, notesProgress]);

  useEffect(() => {
    if (notesSummary.bookmarked === 0 || notesList) return;
    let cancelled = false;
    fetchNotes()
      .then((data) => {
        if (!cancelled) setNotesList(data.notes);
      })
      .catch(() => {
        // ignore
      });
    return () => {
      cancelled = true;
    };
  }, [notesSummary.bookmarked, notesList]);

  const bookmarkedNotes = useMemo(() => {
    if (notesSummary.bookmarkedIds.length === 0) return [];
    const byId = new Map<string, NoteItem>();
    for (const n of notesList ?? []) byId.set(n.id, n);
    return notesSummary.bookmarkedIds.map((id) => ({
      id,
      note: byId.get(id) ?? null,
    }));
  }, [notesSummary.bookmarkedIds, notesList]);

  const chapterStats = useMemo(() => {
    if (!indexData) return [];
    const map = new Map<string, { total: number; mastered: number; wrong: number }>();
    for (const item of indexData.items) {
      const cur = map.get(item.chapter) ?? { total: 0, mastered: 0, wrong: 0 };
      cur.total++;
      const st = progress[item.id];
      if (st?.mastered) cur.mastered++;
      if (st?.wrong) cur.wrong++;
      map.set(item.chapter, cur);
    }
    return [...map.entries()].map(([chapter, data]) => ({ chapter, ...data }));
  }, [indexData, progress]);

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = validateImportedProgress(parsed);
      if (!valid) {
        setNotice({ type: 'err', text: '匯入失敗：JSON 格式不符合《瞿門秘笈》備份格式。' });
        return;
      }
      const qCount = Object.keys(valid.progress).length;
      const nCount = Object.keys(valid.notesProgress).length;
      const eCount = valid.examHistory.length;
      if (
        window.confirm(
          `偵測到 ${qCount} 筆題庫紀錄、${nCount} 筆重點紀錄與 ${eCount} 份考卷紀錄（含修為積分、排行榜本機紀錄與彩蛋進度）。按「確定」合併至現有進度，按「取消」則略過。`
        )
      ) {
        mergeProgress(
          valid.progress,
          valid.notesProgress,
          valid.examHistory,
          valid.bossProgress,
          valid.bossSignature,
          valid.cultivation,
          valid.leaderboardProfile,
          valid.rewardsData
        );
        setNotice({
          type: 'ok',
          text: `成功匯入並合併 ${qCount} 筆題庫紀錄、${nCount} 筆重點紀錄與 ${eCount} 份考卷紀錄（含修為積分、排行榜本機紀錄與彩蛋進度）。`,
        });
      }
    } catch {
      setNotice({ type: 'err', text: '匯入失敗：無法解析 JSON 檔案。' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleClear = () => {
    if (
      window.confirm(
        '確定要清除所有本機修習進度（已熟練、錯題本、珍藏題目、重點紀錄、考卷歷史、修為積分、排行榜本機登錄與彩蛋進度）嗎？此動作無法復原。'
      )
    ) {
      clearProgress();
      replaceProgress({});
      setNotice({ type: 'ok', text: '已重設所有本機修習進度。' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Global Solved Counter */}
      <div className="classical-frame classical-corner-frame rounded-md p-5 flex flex-wrap items-center justify-between gap-4 border-l-[3px] border-l-[var(--mineral-blue)]">
        <div className="space-y-1">
          <div className="text-xs font-serif-tc text-[var(--mineral-blue)] flex items-center gap-1.5 font-semibold tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>網站總解題數</span>
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            全站所有使用者累積作答總題數（含單題練習判題與模擬考卷交卷）
          </div>
        </div>
        <div className="text-right space-y-1">
          {globalStats === null ? (
            <div className="text-lg font-serif-tc text-[var(--text-muted)]">載入中⋯</div>
          ) : globalStats.available ? (
            <>
              <div className="text-3xl font-serif-tc font-bold text-[var(--text-ink)] tabular-nums">
                {globalStats.totalSolved.toLocaleString('zh-TW')}
                <span className="text-sm font-normal text-[var(--text-muted)] ml-1.5">題</span>
              </div>
              <div className="flex flex-wrap justify-end items-center gap-x-3 gap-y-0.5 text-xs font-serif-tc tabular-nums">
                <span className="text-[var(--jade-green)] font-semibold">
                  答對 {globalStats.totalCorrect.toLocaleString('zh-TW')}
                </span>
                <span className="text-[var(--seal-red)] font-semibold">
                  答錯 {globalStats.totalWrong.toLocaleString('zh-TW')}
                </span>
                {globalStats.totalCorrect + globalStats.totalWrong > 0 && (
                  <span className="text-[var(--text-muted)]">
                    答對率{' '}
                    {Math.round(
                      (globalStats.totalCorrect /
                        (globalStats.totalCorrect + globalStats.totalWrong)) *
                        100
                    )}
                    %
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]/85">
                總題數含早期累積與手寫證明題
              </div>
            </>
          ) : (
            <div className="text-sm font-serif-tc text-[var(--text-muted)]">暫時無法連線統計</div>
          )}
        </div>
      </div>

      {/* Wuxia Realm Rank (Objective Cultivation Score) */}
      <div className="classical-frame rounded-md p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-l-[3px] border-l-[var(--seal-red)]">
        <div className="flex items-center gap-3 min-w-0">
          <SealStamp text="修為" size="md" variant="solid" />
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-serif-tc text-[var(--text-muted)]">江湖境界</span>
              <span className="font-serif-tc font-bold text-base sm:text-lg text-[var(--seal-red)]">
                {wuxiaRank.title}
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-sm border border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)] tabular-nums">
                {cultivationSummary.score} 分
              </span>
            </div>
            <p className="text-xs font-serif-tc text-[var(--text-muted)]">
              「{wuxiaRank.quote}」
            </p>
            <p className="text-[11px] font-mono text-[var(--text-muted)]/90">
              僅計系統自動判題：基礎 {cultivationSummary.baseScore} · 訂正 {cultivationSummary.correctionScore} · 倍率 ×{cultivationSummary.multiplier}（實測正確率 {cultivationSummary.rawAccuracyPct}%）
            </p>
          </div>
        </div>
        <div className="text-xs font-serif-tc text-[var(--text-muted)] shrink-0">
          {wuxiaRank.nextThreshold !== null && wuxiaRank.nextTitle ? (
            <span>
              再得{' '}
              <strong className="text-[var(--text-ink)] tabular-nums">
                {Math.max(1, wuxiaRank.nextThreshold - cultivationSummary.score)}
              </strong>{' '}
              分晉升「{wuxiaRank.nextTitle}」
            </span>
          ) : (
            <span className="text-[var(--gold-ochre)] font-semibold">已登峰造極</span>
          )}
        </div>
      </div>

      {/* Public General Score Leaderboard */}
      <div className="classical-frame rounded-md p-5 space-y-3 border-l-[3px] border-l-[var(--gold-ochre)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2.5">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[var(--gold-ochre)]" />
            <h2 className="text-base font-serif-tc font-bold text-[var(--gold-ochre)]">
              江湖修為排行榜（公開）
            </h2>
          </div>
          <span className="text-[11px] font-serif-tc text-[var(--text-muted)]">
            依修為積分排名 · 至少完成 1 題自動判題可上榜 · 每份本機紀錄限登錄一次
          </span>
        </div>

        {!leaderboardProfile ? (
          cultivation.totalAttempts < 1 ? (
            <p className="text-xs font-serif-tc text-[var(--text-muted)]">
              完成至少 <strong className="text-[var(--text-ink)]">1 題</strong> 系統自動判題作答（單題核對或模擬考卷交卷）後，即可題名登錄排行榜！
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                maxLength={24}
                value={lbNameInput}
                onChange={(e) => setLbNameInput(e.target.value)}
                placeholder="輸入姓名或江湖名號"
                className="px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-sm text-[var(--text-ink)] focus:outline-none focus:border-[var(--gold-ochre)]"
              />
              <button
                type="button"
                disabled={lbSubmitting}
                onClick={handleJoinLeaderboard}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[var(--gold-ochre)] hover:opacity-90 disabled:opacity-50 text-[#15130f] text-xs font-serif-tc font-semibold cursor-pointer"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>{lbSubmitting ? '登錄中⋯' : '登錄修為排行榜（限一次）'}</span>
              </button>
            </div>
          )
        ) : (
          <div className="text-xs font-serif-tc text-[var(--gold-ochre)]">
            已以「<strong>{leaderboardProfile.name}</strong>」登錄（分數與稱號會隨您的最新答題自動同步更新）。
          </div>
        )}

        {lbNotice && (
          <div
            className={`text-xs px-3 py-2 rounded-sm border font-serif-tc ${
              lbNotice.type === 'ok'
                ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/10 text-[var(--jade-green)]'
                : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)]'
            }`}
          >
            {lbNotice.text}
          </div>
        )}

        {lbEntries === null ? (
          <p className="text-xs font-serif-tc text-[var(--text-muted)]">排行榜載入中⋯</p>
        ) : !lbAvailable ? (
          <p className="text-xs font-serif-tc text-[var(--text-muted)]">
            目前暫時無法連線至排行榜。
          </p>
        ) : lbEntries.length === 0 ? (
          <p className="text-xs font-serif-tc text-[var(--text-muted)]">
            目前尚無豪俠上榜，完成一題後搶下第一名吧！
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-ink)]/50">
            {lbEntries.map((entry) => {
              const isMe = leaderboardProfile && entry.name === leaderboardProfile.name;
              return (
                <div
                  key={`${entry.rank}-${entry.name}`}
                  className={`py-2.5 px-2 flex flex-wrap items-center justify-between gap-2 text-sm ${
                    isMe ? 'bg-[var(--gold-ochre)]/12 rounded-sm' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span
                      className={`w-12 text-xs font-mono font-bold shrink-0 ${
                        entry.rank === 1
                          ? 'text-[var(--gold-ochre)]'
                          : entry.rank <= 3
                            ? 'text-[var(--seal-red)]'
                            : 'text-[var(--text-muted)]'
                      }`}
                    >
                      第 {entry.rank} 名
                    </span>
                    <span className="font-serif-tc font-semibold text-[var(--text-ink)]">
                      {entry.name}
                    </span>
                    <span className="text-[11px] font-serif-tc px-1.5 py-0.5 rounded-sm border border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)] shrink-0">
                      {entry.rankTitle}
                    </span>
                    {entry.badges &&
                      entry.badges.map((badge) => (
                        <span
                          key={badge}
                          className="text-[10px] font-serif-tc font-bold px-1.5 py-0.5 rounded-sm border border-[var(--gold-ochre)]/50 bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)] shrink-0"
                        >
                          {badge}
                        </span>
                      ))}
                    {isMe && (
                      <span className="text-[11px] text-[var(--gold-ochre)] font-serif-tc">
                        （您）
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
                    <span className="text-[var(--text-muted)]">
                      正確率 {entry.accuracyPct}%
                    </span>
                    <span className="font-bold text-[var(--gold-ochre)]">
                      {entry.score.toLocaleString('zh-TW')} 分
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Rewards Action Bar: Anytime Report Card + Speed-Run Sprint */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="classical-frame rounded-md p-4 flex items-center justify-between gap-3 border-l-[3px] border-l-[var(--gold-ochre)]">
          <div className="space-y-0.5 min-w-0">
            <div className="text-sm font-serif-tc font-bold text-[var(--gold-ochre)] flex items-center gap-1.5">
              <Share2 className="w-4 h-4 shrink-0" />
              <span>修習戰報卡（隨時可分享）</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] truncate">
              一鍵生成水墨戰報 PNG 或複製戰績文字
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowReportCard(true)}
            className="px-3.5 py-2 rounded-sm bg-[var(--gold-ochre)] hover:opacity-90 text-[#15130f] text-xs font-serif-tc font-semibold cursor-pointer shrink-0"
          >
            產出戰報卡
          </button>
        </div>

        <div className="classical-frame rounded-md p-4 flex items-center justify-between gap-3 border-l-[3px] border-l-[var(--seal-red)]">
          <div className="space-y-0.5 min-w-0">
            <div className="text-sm font-serif-tc font-bold text-[var(--seal-red)] flex items-center gap-1.5">
              <Zap className="w-4 h-4 shrink-0" />
              <span>快劍連擊模式（3 分鐘）</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] truncate">
              {rewardsSummary.speedRunUnlocked
                ? `最佳 ${rewardsData.speedRunBest.bestScore} 分 · 最高連擊 ×${rewardsData.speedRunBest.bestCombo}`
                : `再完成 ${Math.max(0, 5 - cultivation.totalAttempts)} 題自動判題解鎖`}
            </p>
          </div>
          <Link
            to="/speed-run"
            className={`px-3.5 py-2 rounded-sm text-xs font-serif-tc font-semibold shrink-0 ${
              rewardsSummary.speedRunUnlocked
                ? 'bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0]'
                : 'border border-[var(--border-ink)] text-[var(--text-muted)]'
            }`}
          >
            {rewardsSummary.speedRunUnlocked ? '拔劍挑戰 →' : '查看條件'}
          </Link>
        </div>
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
            <span>《瞿門功名錄》成就印信</span>
          </h2>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            已解鎖 <strong className="text-[var(--gold-ochre)]">{rewardsSummary.unlockedAchievementCount}</strong> / {rewardsSummary.achievements.length}
            {rewardsSummary.streaks.currentStreak > 0 && ` · 🔥 連修 ${rewardsSummary.streaks.currentStreak} 天`}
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
                  <SealStamp text={unlocked ? m.seal : '未解'} size="sm" variant={unlocked ? 'outline' : 'outline'} />
                  <p className="leading-relaxed font-serif-tc">
                    {unlocked ? m.quote : '完成更多《瞿門功名錄》成就即可解鎖此則江湖心法。'}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="classical-frame rounded-md p-4">
          <div className="text-xs font-serif-tc text-[var(--text-muted)] mb-1">總題數（原題）</div>
          <div className="text-2xl font-serif-tc font-bold">{summary.total}</div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            含變體共 {indexData?.stats.totalCount ?? 2391} 題
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--jade-green)]">
          <div className="text-xs font-serif-tc text-[var(--jade-green)] mb-1 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            已熟練
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--jade-green)]">
            {summary.mastered}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            完成率 {Math.round((summary.mastered / Math.max(1, summary.total)) * 100)}%
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--seal-red)]">
          <div className="text-xs font-serif-tc text-[var(--seal-red)] mb-1 flex items-center gap-1 font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            錯題本
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--seal-red)]">
            {summary.wrong}
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="text-xs text-[var(--text-muted)]">待複習題目</span>
            {summary.wrong > 0 && (
              <Link
                to="/practice?pool=wrong"
                className="inline-flex items-center gap-1 text-[11px] font-serif-tc font-semibold text-[var(--seal-red)] hover:underline"
              >
                <Shuffle className="w-3 h-3" />
                <span>一鍵特訓</span>
              </Link>
            )}
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--gold-ochre)]">
          <div className="text-xs font-serif-tc text-[var(--gold-ochre)] mb-1 flex items-center gap-1 font-semibold">
            <Bookmark className="w-3.5 h-3.5" />
            已珍藏
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--gold-ochre)]">
            {summary.bookmarked + notesSummary.bookmarked}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            題庫 {summary.bookmarked} 題 · 重點 {notesSummary.bookmarked} 條
          </div>
        </div>
      </div>

      {/* Bookmarked & Read Notes Summary */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-serif-tc font-bold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[var(--gold-ochre)]" />
            <span>數 A 重點修習與珍藏</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-serif-tc">
            <span className="text-[var(--text-muted)]">
              已讀 <strong className="text-[var(--jade-green)]">{notesSummary.read}</strong> /{' '}
              {notesSummary.total} 條
            </span>
            <span className="text-[var(--text-muted)]">
              珍藏 <strong className="text-[var(--gold-ochre)]">{notesSummary.bookmarked}</strong> 條
            </span>
          </div>
        </div>

        {bookmarkedNotes.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-2 pt-1">
            {bookmarkedNotes.map(({ id, note }) => (
              <Link
                key={id}
                to={`/notes#${encodeURIComponent(id)}`}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/40 hover:border-[var(--gold-ochre)] transition-colors text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono font-bold text-[var(--seal-red)] shrink-0">{id}</span>
                  <span className="font-serif-tc font-medium text-[var(--text-ink)] truncate">
                    {note ? note.title : '載入重點標題中⋯'}
                  </span>
                </div>
                {note && (
                  <span className="text-[11px] text-[var(--mineral-blue)] shrink-0">
                    {note.chapter}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[var(--text-muted)]">
            尚未珍藏任何數 A 核心重點，可至「重點整理」頁面點選右上角「珍藏」方便考前速查。
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-serif-tc">
          <Link
            to="/notes"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-[var(--text-ink)]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>前往重點整理</span>
          </Link>
          {notesSummary.bookmarked > 0 && (
            <Link
              to="/notes?bookmarked=1"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--gold-ochre)]/50 text-[var(--gold-ochre)] hover:bg-[var(--gold-ochre)]/10"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>只看珍藏重點（{notesSummary.bookmarked}）</span>
            </Link>
          )}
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

      {/* Backup / Restore */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <h2 className="text-base font-serif-tc font-bold">修習進度備份與還原（LocalStorage）</h2>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          你的個人題庫、重點、考卷與修為紀錄僅儲存於目前瀏覽器（全站統計與公開排行榜另行同步至雲端）。建議定期匯出 JSON 備份，或在其他裝置匯入接續刷題。
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              exportProgressJson(
                progress,
                notesProgress,
                examHistory,
                bossProgress,
                bossSignature,
                cultivation,
                leaderboardProfile,
                rewardsData
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>匯出進度 JSON</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-sm font-serif-tc cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>匯入進度 JSON</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[var(--seal-red)]/50 text-[var(--seal-red)] hover:bg-[var(--seal-red)]/10 text-sm font-serif-tc cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>清除本機進度</span>
          </button>
        </div>

        {notice && (
          <div
            className={`text-xs px-3 py-2 rounded-sm border ${
              notice.type === 'ok'
                ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/10 text-[var(--jade-green)]'
                : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)]'
            }`}
          >
            {notice.text}
          </div>
        )}
      </div>

      {/* Offline Full-Library Cache */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-serif-tc font-bold flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-[var(--mineral-blue)]" />
            <span>離線題庫快取（斷網也能刷題）</span>
          </h2>
          {offlineStatus && (
            <span
              className={`text-xs font-serif-tc px-2 py-0.5 rounded-sm border ${
                offlineStatus.isComplete
                  ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/10 text-[var(--jade-green)]'
                  : 'border-[var(--border-ink)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {offlineStatus.isComplete
                ? `已完整快取（${offlineStatus.cachedCount}/${offlineStatus.total}）`
                : `尚未完整快取（${offlineStatus.cachedCount}/${offlineStatus.total}）`}
            </span>
          )}
        </div>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          將全部第一至三冊 2,391 題與 64 條重點預先下載至本機瀏覽器快取（壓縮後不到 1 MB），之後搭捷運、地下室或考場外斷網皆可完整瀏覽、抽卷與看解析。
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={!offlineSupported || Boolean(offlineProgress)}
            onClick={handleDownloadOffline}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[var(--jade-green)] hover:opacity-90 disabled:opacity-50 text-[#faf7f0] text-sm font-serif-tc cursor-pointer disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span>
              {offlineProgress
                ? `下載中 ${offlineProgress.done}/${offlineProgress.total}…`
                : offlineStatus?.isComplete
                  ? '更新離線題庫'
                  : '一鍵下載離線題庫'}
            </span>
          </button>
          {!offlineSupported && (
            <span className="text-xs text-[var(--text-muted)]">
              目前瀏覽器環境不支援離線快取儲存。
            </span>
          )}
        </div>
      </div>

      {/* Chapter Breakdown */}
      <div className="classical-frame rounded-md p-5 space-y-4">
        <h2 className="text-base font-serif-tc font-bold">各章節修習熟練度</h2>
        <div className="space-y-3.5">
          {chapterStats.map((ch) => {
            const pct = Math.round((ch.mastered / Math.max(1, ch.total)) * 100);
            return (
              <div key={ch.chapter} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-serif-tc font-medium">{ch.chapter}</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    已熟練 {ch.mastered} / {ch.total} 題（{pct}%）
                    {ch.wrong > 0 ? ` · 錯題 ${ch.wrong}` : ''}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--jade-green)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {showReportCard && <ReportCardModal onClose={() => setShowReportCard(false)} />}
    </div>
  );
}
