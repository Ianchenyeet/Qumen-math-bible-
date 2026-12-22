import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crown,
  Lightbulb,
  Printer,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { FillBlankInput } from '../components/FillBlankInput';
import { MathContent } from '../components/MathContent';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { pickRandomBossSet, type BossQuestion } from '../data/bossQuestions';
import {
  fetchHallOfFame,
  recordGlobalSolved,
  signHallOfFame,
  type HallOfFameEntry,
} from '../lib/dataLoader';
import { gradeFillBlanks } from '../lib/grading';
import { getOrCreateBossClientToken } from '../lib/storage';

interface BossCardProps {
  boss: BossQuestion;
  solvedAt?: number;
  onSolved: (id: string) => void;
}

function BossCard({ boss, solvedAt, onSolved }: BossCardProps) {
  const [values, setValues] = useState<string[]>(() => boss.fillBlanks.map(() => ''));
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const gradeResult = useMemo(() => {
    if (!submitted) return null;
    return gradeFillBlanks(values, boss.fillBlanks);
  }, [submitted, values, boss.fillBlanks]);

  const isSolved = Boolean(solvedAt) || Boolean(gradeResult?.isAllCorrect);

  const handleCheck = () => {
    if (values.every((v) => !v.trim())) return;
    setSubmitted(true);
    const res = gradeFillBlanks(values, boss.fillBlanks);
    if (res.isAllCorrect) {
      if (!solvedAt) {
        onSolved(boss.tierId);
      }
      void recordGlobalSolved(1, 'single', 1, 0);
      setShowSolution(true);
    } else {
      void recordGlobalSolved(1, 'single', 0, 1);
    }
  };

  const handleReset = () => {
    setValues(boss.fillBlanks.map(() => ''));
    setSubmitted(false);
  };

  return (
    <article
      id={boss.id}
      className={`classical-frame classical-corner-frame rounded-md overflow-hidden scroll-mt-20 border-l-[4px] ${
        isSolved ? 'border-l-[var(--gold-ochre)]' : 'border-l-[var(--seal-red)]'
      }`}
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[var(--bg-subtle)]/55 border-b border-[var(--border-ink)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SealStamp
            text={boss.seal}
            size="md"
            variant={isSolved ? 'solid' : 'outline'}
            className={isSolved ? 'gold-master-seal' : ''}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-serif-tc font-bold text-lg text-[var(--text-ink)]">
                第 {boss.order} 關｜{boss.title}
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-sm bg-[var(--seal-red)] text-[#faf7f0] font-serif-tc font-bold">
                {boss.rankLabel.replace(/^\d+★\s*/, '')}
              </span>
              <span
                className="inline-flex items-center gap-0.5 flex-nowrap"
                title={`難度 ${boss.stars} 顆星`}
                aria-label={`難度 ${boss.stars} 顆星`}
              >
                {Array.from({ length: boss.stars }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-[var(--gold-ochre)] text-[var(--gold-ochre)]"
                  />
                ))}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--text-muted)] font-serif-tc">
                卷{boss.variantLabel}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-sm border border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)] font-serif-tc">
                《{boss.skill}》
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {boss.chapters.map((ch) => (
                <span
                  key={ch}
                  className="text-[11px] px-1.5 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>
        </div>

        {isSolved && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[var(--gold-ochre)]/50 bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)] text-xs font-serif-tc font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>已破關 · 印信入手</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-5">
        <MathContent content={boss.stem} className="text-sm sm:text-base leading-relaxed" />

        <FillBlankInput
          template={boss.fillTemplate}
          blanks={boss.fillBlanks}
          values={values}
          onChange={setValues}
          disabled={submitted && Boolean(gradeResult?.isAllCorrect)}
          graded={submitted}
          perBlankResults={gradeResult?.perBlank}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          {!submitted || !gradeResult?.isAllCorrect ? (
            <button
              type="button"
              disabled={values.every((v) => !v.trim())}
              onClick={handleCheck}
              className="px-4 py-2 rounded-sm bg-[var(--seal-red)] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-[#faf7f0] text-sm font-serif-tc cursor-pointer"
            >
              出招對決（核對答案）
            </button>
          ) : null}

          {submitted && (
            <>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm font-serif-tc font-semibold border ${
                  gradeResult?.isAllCorrect
                    ? 'border-[var(--gold-ochre)]/50 bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)]'
                    : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)]'
                }`}
              >
                {gradeResult?.isAllCorrect
                  ? `破招成功！「${boss.seal}」印信已收入囊中！`
                  : '招式差了一毫，再試一次或開啟師門密傳！'}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重試</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] text-xs font-serif-tc text-[var(--mineral-blue)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? '收起師門密傳' : '師門密傳（提示）'}</span>
          </button>

          {isSolved && (
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--gold-ochre)]/50 text-xs font-serif-tc text-[var(--gold-ochre)] hover:bg-[var(--gold-ochre)]/10 cursor-pointer"
            >
              {showSolution ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              <span>{showSolution ? '收起宗師詳解' : '查看宗師詳解'}</span>
            </button>
          )}
        </div>

        {showHint && (
          <div className="p-4 rounded-sm border-l-[3px] border-l-[var(--mineral-blue)] bg-[var(--bg-subtle)]/60 text-xs sm:text-sm space-y-1">
            <div className="font-serif-tc font-semibold text-[var(--mineral-blue)]">
              師門密傳
            </div>
            <MathContent content={boss.hint} />
          </div>
        )}

        {isSolved && showSolution && (
          <div className="p-4 sm:p-5 rounded-sm border border-[var(--gold-ochre)]/40 bg-[var(--gold-ochre)]/8 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gold-ochre)]/30 pb-2">
              <span className="font-serif-tc font-bold text-sm text-[var(--gold-ochre)]">
                宗師詳解
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                <span>參考答案：</span>
                <MathContent content={boss.answer} inline className="text-current" />
              </span>
            </div>
            <MathContent content={boss.explanation} className="text-sm" />
          </div>
        )}
      </div>
    </article>
  );
}

export function BossChallengePage() {
  const {
    bossProgress,
    bossSignature,
    recordBossSignature,
    markBossSolved,
    allBossesCleared,
    goldThemeUnlocked,
    goldTheme,
    toggleGoldTheme,
  } = useApp();
  const [activeTab, setActiveTab] = useState<'challenge' | 'leaderboard'>('challenge');
  const [challengerName, setChallengerName] = useState(() => bossSignature?.name ?? '瞿門弟子');
  const [hallEntries, setHallEntries] = useState<HallOfFameEntry[] | null>(null);
  const [hallAvailable, setHallAvailable] = useState(true);
  const [signing, setSigning] = useState(false);
  const [signNotice, setSignNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (bossSignature) setChallengerName(bossSignature.name);
  }, [bossSignature]);

  useEffect(() => {
    let cancelled = false;
    fetchHallOfFame().then((res) => {
      if (cancelled) return;
      setHallEntries(res.entries);
      setHallAvailable(res.available);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSignHallOfFame = async () => {
    if (bossSignature || signing) return;
    const trimmed = challengerName.trim();
    if (!trimmed) {
      setSignNotice({ type: 'err', text: '請先輸入您的姓名或江湖名號。' });
      return;
    }
    if (
      !window.confirm(
        `確定要將「${trimmed}」刻入《華山論劍 · 破關英雄榜》嗎？每個本機紀錄限簽一次，送出後無法修改。`
      )
    ) {
      return;
    }
    setSigning(true);
    setSignNotice(null);
    const token = getOrCreateBossClientToken();
    const res = await signHallOfFame(token, trimmed);
    setSigning(false);

    if (res.ok && res.entry) {
      recordBossSignature({
        clientToken: token,
        name: res.entry.name,
        rank: res.entry.rank,
        clearedAt: res.entry.clearedAt,
      });
      if (res.entries) setHallEntries(res.entries);
      setSignNotice({
        type: 'ok',
        text: `恭喜！已將「${res.entry.name}」刻入華山英雄榜第 ${res.entry.rank} 位。`,
      });
    } else if (res.alreadySigned && res.entry) {
      recordBossSignature({
        clientToken: token,
        name: res.entry.name,
        rank: res.entry.rank,
        clearedAt: res.entry.clearedAt,
      });
      setSignNotice({
        type: 'err',
        text: res.error ?? '此本機紀錄已簽過名，無法重複簽名。',
      });
    } else {
      setSignNotice({
        type: 'err',
        text: res.error ?? '留名失敗，請稍後再試。',
      });
    }
  };

  const [activeBosses] = useState<BossQuestion[]>(() => pickRandomBossSet());
  const solvedCount = activeBosses.filter((b) => Boolean(bossProgress[b.tierId])).length;
  const completionDate = useMemo(() => {
    const times = Object.values(bossProgress).map((v) => v.solvedAt);
    const latest = times.length > 0 ? Math.max(...times) : Date.now();
    return new Date(latest).toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [bossProgress]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="classical-frame classical-corner-frame rounded-md p-6 sm:p-7 space-y-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回卷目總覽</span>
          </Link>
          <span className="text-xs font-serif-tc px-2.5 py-1 rounded-sm border border-[var(--gold-ochre)]/50 bg-[var(--gold-ochre)]/10 text-[var(--gold-ochre)] tabular-nums">
            破關進度：{solvedCount} / {activeBosses.length} 關
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <SealStamp text="秘境" size="sm" variant="solid" />
            <span className="text-xs font-serif-tc tracking-[0.2em] text-[var(--text-muted)]">
              6★～10★ 競賽壓軸級 · 嚴格不超綱（僅限高中數 A 第一～三冊）
            </span>
          </div>
          <h1 className="font-serif-tc text-2xl sm:text-3xl font-bold tracking-wider text-[var(--text-ink)]">
            華山絕頂 · 五絕魔王試煉
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
            共收錄 <strong className="text-[var(--text-ink)]">20 題</strong>（每級 4 題），每次重新開啟密境皆會從各級隨機抽取 1 題，防止背答案！每破一關可得一枚「五絕印信」；破滿 <strong className="text-[var(--gold-ochre)]">3 關</strong>即解鎖隱藏限定「
            <strong className="text-[var(--gold-ochre)]">黑金秘笈</strong>」主題；五關全破可晉升頂部「
            <strong className="text-[var(--gold-ochre)]">宗師金印</strong>」、領取《華山論劍 · 破關帖》並於英雄榜題名留念。
          </p>
        </div>

        {/* 5 Seal Medallions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {activeBosses.map((b) => {
            const done = Boolean(bossProgress[b.tierId]);
            return (
              <button
                key={b.tierId}
                type="button"
                onClick={() => {
                  setActiveTab('challenge');
                  window.setTimeout(() => {
                    document
                      .getElementById(b.id)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 50);
                }}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-serif-tc transition-all cursor-pointer ${
                  done
                    ? 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)] font-semibold'
                    : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)] hover:border-[var(--seal-red)]'
                }`}
              >
                <span className="font-bold">{b.seal}</span>
                <span
                  className="inline-flex items-center gap-px"
                  title={`難度 ${b.stars} 顆星`}
                  aria-label={`難度 ${b.stars} 顆星`}
                >
                  {Array.from({ length: b.stars }).map((_, idx) => (
                    <Star key={idx} className="w-2.5 h-2.5 fill-current" />
                  ))}
                </span>
                <span className="opacity-80">{done ? '已破' : '未破'}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Top Tabs: Challenge vs Leaderboard */}
      <div className="flex items-center gap-2 border-b border-[var(--border-ink)] no-print">
        <button
          type="button"
          onClick={() => setActiveTab('challenge')}
          className={`px-4 py-2 text-sm font-serif-tc border-b-2 transition-colors cursor-pointer ${
            activeTab === 'challenge'
              ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
          }`}
        >
          五絕試煉（答題）
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('leaderboard')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-serif-tc border-b-2 transition-colors cursor-pointer ${
            activeTab === 'leaderboard'
              ? 'border-[var(--gold-ochre)] text-[var(--gold-ochre)] font-bold'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>
            華山英雄榜{hallEntries !== null ? `（${hallEntries.length}）` : ''}
          </span>
        </button>
      </div>

      {/* Leaderboard Tab View (visible to all visitors of /secret/huashan) */}
      {activeTab === 'leaderboard' && (
        <section className="classical-frame rounded-md p-5 space-y-4 no-print">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2.5">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[var(--gold-ochre)]" />
              <h2 className="font-serif-tc font-bold text-base text-[var(--gold-ochre)]">
                華山論劍 · 破關英雄榜
              </h2>
            </div>
            <span className="text-[11px] font-serif-tc text-[var(--text-muted)]">
              依破關題名先後排序 · 每個本機紀錄限簽一次
            </span>
          </div>

          {!allBossesCleared ? (
            <div className="px-3.5 py-2.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-xs font-serif-tc text-[var(--text-muted)] flex flex-wrap items-center justify-between gap-2">
              <span>
                尚差 <strong className="text-[var(--seal-red)]">{5 - solvedCount}</strong> 關即可五絕全破；全破後即可在此題名刻入英雄榜！
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('challenge')}
                className="text-[var(--gold-ochre)] hover:underline cursor-pointer"
              >
                返回答題 →
              </button>
            </div>
          ) : !bossSignature ? (
            <div className="px-3.5 py-2.5 rounded-sm border border-[var(--gold-ochre)]/50 bg-[var(--gold-ochre)]/10 text-xs font-serif-tc text-[var(--gold-ochre)] flex flex-wrap items-center justify-between gap-2">
              <span>您已五絕全破！尚未在英雄榜題名。</span>
              <button
                type="button"
                onClick={() => setActiveTab('challenge')}
                className="px-3 py-1 rounded-sm bg-[var(--gold-ochre)] text-[#15130f] font-semibold cursor-pointer"
              >
                前往題名留影 →
              </button>
            </div>
          ) : null}

          {hallEntries === null ? (
            <p className="text-xs font-serif-tc text-[var(--text-muted)]">英雄榜載入中⋯</p>
          ) : !hallAvailable ? (
            <p className="text-xs font-serif-tc text-[var(--text-muted)]">
              目前暫時無法連線至英雄榜。
            </p>
          ) : hallEntries.length === 0 ? (
            <p className="text-xs font-serif-tc text-[var(--text-muted)]">
              目前尚無豪俠題名，誰將成為第一位登上華山英雄榜的宗師？
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-ink)]/50">
              {hallEntries.map((entry) => {
                const isMe =
                  bossSignature &&
                  entry.rank === bossSignature.rank &&
                  entry.name === bossSignature.name;
                return (
                  <div
                    key={`${entry.rank}-${entry.clearedAt}`}
                    className={`py-2.5 px-2 flex items-center justify-between gap-3 text-sm ${
                      isMe ? 'bg-[var(--gold-ochre)]/12 rounded-sm' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-12 text-xs font-mono font-bold shrink-0 ${
                          entry.rank === 1
                            ? 'text-[var(--gold-ochre)]'
                            : entry.rank <= 3
                              ? 'text-[var(--seal-red)]'
                              : 'text-[var(--text-muted)]'
                        }`}
                      >
                        第 {entry.rank} 位
                      </span>
                      <span className="font-serif-tc font-semibold text-[var(--text-ink)] truncate">
                        {entry.name}
                        {isMe && (
                          <span className="ml-1.5 text-[11px] font-normal text-[var(--gold-ochre)]">
                            （您）
                          </span>
                        )}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                      {new Date(entry.clearedAt).toLocaleString('zh-TW', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 3-Boss Milestone Reward Panel (Black-Gold theme unlocked before full 5-boss clear) */}
      {activeTab === 'challenge' && goldThemeUnlocked && !allBossesCleared && (
        <section className="no-print">
          <div className="classical-frame rounded-md p-5 border-l-[4px] border-l-[var(--gold-ochre)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[var(--gold-ochre)] shrink-0" />
              <div>
                <h2 className="font-serif-tc font-bold text-base sm:text-lg text-[var(--gold-ochre)]">
                  已破 {solvedCount} 關！隱藏「黑金秘笈」主題已解鎖
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  再破 <strong className="text-[var(--text-ink)]">{5 - solvedCount}</strong> 關即可五絕全破，晉升頂部「宗師金印」並於英雄榜題名留念。
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleGoldTheme}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-serif-tc font-semibold cursor-pointer ${
                goldTheme
                  ? 'border border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/20 text-[var(--gold-ochre)]'
                  : 'bg-[var(--gold-ochre)] text-[#15130f] hover:opacity-90'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{goldTheme ? '切換回原色主題' : '啟用「黑金秘笈」主題'}</span>
            </button>
          </div>
        </section>
      )}

      {/* Grand Reward Panel (unlocked when all 5 cleared) */}
      {activeTab === 'challenge' && allBossesCleared && (
        <section className="space-y-4">
          <div className="classical-frame rounded-md p-5 border-l-[4px] border-l-[var(--gold-ochre)] space-y-3 no-print">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Crown className="w-5 h-5 text-[var(--gold-ochre)]" />
                <div>
                  <h2 className="font-serif-tc font-bold text-lg text-[var(--gold-ochre)]">
                    華山五絕全破！宗師獎勵已全數解鎖
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    左上角「瞿門」印章已晉升為「宗師金印」，您已解鎖「黑金秘笈」主題，現在可於下方簽署《華山論劍 · 破關帖》並題名英雄榜。
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleGoldTheme}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-serif-tc font-semibold cursor-pointer ${
                  goldTheme
                    ? 'border border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/20 text-[var(--gold-ochre)]'
                    : 'bg-[var(--gold-ochre)] text-[#15130f] hover:opacity-90'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{goldTheme ? '切換回原色主題' : '啟用「黑金秘笈」主題'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-ink)]/60">
              <label className="text-xs font-serif-tc text-[var(--text-muted)]">
                破關帖署名：
              </label>
              <input
                type="text"
                maxLength={24}
                disabled={Boolean(bossSignature)}
                value={challengerName}
                onChange={(e) => setChallengerName(e.target.value)}
                placeholder="輸入姓名或江湖名號"
                className="px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-sm text-[var(--text-ink)] disabled:opacity-70 focus:outline-none focus:border-[var(--gold-ochre)]"
              />
              {bossSignature ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--gold-ochre)]/60 bg-[var(--gold-ochre)]/15 text-[var(--gold-ochre)] text-xs font-serif-tc font-semibold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>
                    已留名英雄榜 · 第 {bossSignature.rank} 位（{bossSignature.name}）
                  </span>
                </span>
              ) : (
                <button
                  type="button"
                  disabled={signing}
                  onClick={handleSignHallOfFame}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[var(--gold-ochre)] hover:opacity-90 disabled:opacity-50 text-[#15130f] text-xs font-serif-tc font-semibold cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{signing ? '題名刻字中⋯' : '題名刻入華山英雄榜（限簽一次）'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>列印／存成 PDF 破關帖</span>
              </button>
            </div>
            {signNotice && (
              <div
                className={`text-xs px-3 py-2 rounded-sm border font-serif-tc ${
                  signNotice.type === 'ok'
                    ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/10 text-[var(--jade-green)]'
                    : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)]'
                }`}
              >
                {signNotice.text}
              </div>
            )}
          </div>

          {/* Printable Classical Certificate */}
          <div className="boss-certificate-print classical-frame rounded-md p-8 sm:p-10 text-center space-y-5 border-2 border-[var(--gold-ochre)]/70">
            <div className="text-xs font-serif-tc tracking-[0.35em] text-[var(--text-muted)]">
              《瞿門秘笈》· 隱藏試煉認證
            </div>
            <h3 className="font-serif-tc text-3xl sm:text-4xl font-bold tracking-[0.2em] text-[var(--seal-red)]">
              華山論劍 · 破關帖
            </h3>
            <p className="font-serif-tc text-sm sm:text-base leading-loose max-w-xl mx-auto">
              茲證明江湖豪俠{' '}
              <strong className="text-lg sm:text-xl px-2 border-b border-[var(--gold-ochre)] text-[var(--gold-ochre)]">
                {challengerName.trim() || '瞿門弟子'}
              </strong>{' '}
              獨闖華山絕頂，破盡東邪、西毒、南帝、北丐、中神通五道跨冊壓軸題，功力臻至化境，特頒此帖以誌其功。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 py-2">
              {activeBosses.map((b) => (
                <SealStamp
                  key={b.tierId}
                  text={b.seal}
                  size="md"
                  variant="solid"
                  className="gold-master-seal"
                />
              ))}
            </div>
            <div className="text-xs font-serif-tc text-[var(--text-muted)] pt-2">
              破關日期：{completionDate} · 原題與教材來源：瞿基德老師《瞿門秘笈》
            </div>
          </div>

          {/* Exclusive Hall of Fame Leaderboard (visible ONLY to allBossesCleared users) */}
          <div className="classical-frame rounded-md p-5 space-y-3 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2.5">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[var(--gold-ochre)]" />
                <h3 className="font-serif-tc font-bold text-base text-[var(--gold-ochre)]">
                  華山論劍 · 破關英雄榜
                </h3>
              </div>
              <span className="text-[11px] font-serif-tc text-[var(--text-muted)]">
                僅限五絕全破者查閱 · 依破關題名先後排序 · 每個本機紀錄限簽一次
              </span>
            </div>

            {hallEntries === null ? (
              <p className="text-xs font-serif-tc text-[var(--text-muted)]">英雄榜載入中⋯</p>
            ) : !hallAvailable ? (
              <p className="text-xs font-serif-tc text-[var(--text-muted)]">
                目前暫時無法連線至英雄榜。
              </p>
            ) : hallEntries.length === 0 ? (
              <p className="text-xs font-serif-tc text-[var(--text-muted)]">
                目前尚無豪俠題名，你就是第一位登上華山英雄榜的宗師！
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-ink)]/50">
                {hallEntries.map((entry) => {
                  const isMe =
                    bossSignature &&
                    entry.rank === bossSignature.rank &&
                    entry.name === bossSignature.name;
                  return (
                    <div
                      key={`${entry.rank}-${entry.clearedAt}`}
                      className={`py-2.5 px-2 flex items-center justify-between gap-3 text-sm ${
                        isMe ? 'bg-[var(--gold-ochre)]/12 rounded-sm' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-12 text-xs font-mono font-bold shrink-0 ${
                            entry.rank === 1
                              ? 'text-[var(--gold-ochre)]'
                              : entry.rank <= 3
                                ? 'text-[var(--seal-red)]'
                                : 'text-[var(--text-muted)]'
                          }`}
                        >
                          第 {entry.rank} 位
                        </span>
                        <span className="font-serif-tc font-semibold text-[var(--text-ink)] truncate">
                          {entry.name}
                          {isMe && (
                            <span className="ml-1.5 text-[11px] font-normal text-[var(--gold-ochre)]">
                              （您）
                            </span>
                          )}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                        {new Date(entry.clearedAt).toLocaleString('zh-TW', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5 Boss Cards */}
      {activeTab === 'challenge' && (
        <div className="space-y-5 no-print">
          {activeBosses.map((boss) => (
            <BossCard
              key={boss.id}
              boss={boss}
              solvedAt={bossProgress[boss.tierId]?.solvedAt}
              onSolved={markBossSolved}
            />
          ))}
        </div>
      )}
    </div>
  );
}
