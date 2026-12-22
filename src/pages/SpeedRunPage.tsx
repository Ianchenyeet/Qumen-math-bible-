import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Flame, Lock, Play, RotateCcw, Timer, XCircle, Zap } from 'lucide-react';
import { FillBlankInput } from '../components/FillBlankInput';
import { MathContent } from '../components/MathContent';
import { SealStamp } from '../components/SealStamp';
import { useApp } from '../context/AppContext';
import { fetchVolumeMap } from '../lib/dataLoader';
import { getFillSpec, gradeFillBlanks, gradeMultiChoiceGsat } from '../lib/grading';
import type { Question, QuestionSection } from '../types/question';

const SPRINT_SECONDS = 180;

interface SprintItem {
  question: Question;
  section: QuestionSection;
  versionLabel: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function SpeedRunPage() {
  const {
    indexData,
    cultivation,
    rewardsData,
    rewardsSummary,
    recordGradedAttempt,
    recordSpeedRunResult,
  } = useApp();

  const [phase, setPhase] = useState<'ready' | 'loading' | 'running' | 'done'>('ready');
  const [pool, setPool] = useState<SprintItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SPRINT_SECONDS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  const [selectedChoice, setSelectedChoice] = useState<string[]>([]);
  const [fillValues, setFillValues] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const remainingToUnlock = Math.max(0, 5 - cultivation.totalAttempts);
  const current = pool[idx] ?? null;

  const currentFillSpec = useMemo(
    () => (current ? getFillSpec(current.section) : null),
    [current]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') {
      recordSpeedRunResult(score, bestCombo);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startSprint = async () => {
    if (!indexData) return;
    setPhase('loading');
    try {
      const candidates = indexData.items.filter(
        (it) => it.difficulty <= 2 && it.questionType !== '計算'
      );
      const pickedMeta = shuffle(candidates.length > 0 ? candidates : indexData.items).slice(0, 40);
      const vols = [...new Set(pickedMeta.map((m) => m.volume))];
      const maps = await Promise.all(vols.map((v) => fetchVolumeMap(v)));
      const qMap = new Map<string, Question>();
      for (const m of maps) {
        for (const [k, q] of m.entries()) qMap.set(k, q);
      }

      const items: SprintItem[] = [];
      for (const m of pickedMeta) {
        const q = qMap.get(m.id);
        if (!q || q.original.interactiveMode === 'proof') continue;
        items.push({ question: q, section: q.original, versionLabel: '原題' });
      }
      setPool(items);
      setIdx(0);
      setTimeLeft(SPRINT_SECONDS);
      setScore(0);
      setCombo(0);
      setBestCombo(0);
      setAnswered(0);
      setCorrect(0);
      setSelectedChoice([]);
      setFillValues([]);
      setFeedback(null);
      setPhase('running');
    } catch {
      setPhase('ready');
    }
  };

  const advance = () => {
    setSelectedChoice([]);
    setFillValues([]);
    setFeedback(null);
    if (idx + 1 >= pool.length) {
      setPhase('done');
    } else {
      setIdx((i) => i + 1);
    }
  };

  const submitCurrent = () => {
    if (!current || feedback !== null) return;
    let isCorrect = false;
    let ratio = 0;

    if (current.section.interactiveMode === 'single') {
      const cSet = new Set(current.section.correctOptions ?? []);
      const uSet = new Set(selectedChoice);
      isCorrect = cSet.size > 0 && cSet.size === uSet.size && [...cSet].every((x) => uSet.has(x));
      ratio = isCorrect ? 1 : 0;
    } else if (current.section.interactiveMode === 'multi') {
      const g = gradeMultiChoiceGsat(
        selectedChoice,
        current.section.correctOptions ?? [],
        current.section.options?.length ?? 5
      );
      isCorrect = g.grade === 'correct';
      ratio = g.scoreRatio;
    } else if (currentFillSpec) {
      const g = gradeFillBlanks(fillValues, currentFillSpec.fillBlanks);
      isCorrect = g.isAllCorrect;
      ratio = isCorrect ? 1 : 0;
    }

    recordGradedAttempt(`${current.question.id}#original`, current.question.difficulty, ratio);
    setAnswered((a) => a + 1);
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setCorrect((c) => c + 1);
      setScore((s) => s + 10 + Math.min(20, nextCombo * 2));
    } else {
      setCombo(0);
    }
  };

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  if (!rewardsSummary.speedRunUnlocked) {
    return (
      <div className="max-w-xl mx-auto classical-frame classical-corner-frame rounded-md p-8 text-center space-y-4">
        <Lock className="w-10 h-10 text-[var(--gold-ochre)] mx-auto" />
        <h1 className="font-serif-tc text-2xl font-bold">快劍連擊模式（尚未解鎖）</h1>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          再完成 <strong className="text-[var(--seal-red)]">{remainingToUnlock}</strong> 題系統自動判題作答（單題練習或模擬出題），即可解鎖 3 分鐘限時快刷的「快劍連擊模式」！
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-4 py-2 rounded-sm bg-[var(--mineral-blue)] text-[#faf7f0] text-sm font-serif-tc"
          >
            前往題庫刷題
          </Link>
          <Link
            to="/stats"
            className="px-4 py-2 rounded-sm border border-[var(--border-ink)] text-sm font-serif-tc"
          >
            返回學習統計
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/rewards"
          className="inline-flex items-center gap-1.5 text-xs font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回功名錄</span>
        </Link>
        {phase === 'running' && (
          <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)] font-bold">
              <Timer className="w-3.5 h-3.5" />
              {mm}:{ss}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[var(--gold-ochre)]/40 bg-[var(--gold-ochre)]/10 text-[var(--gold-ochre)] font-bold">
              <Flame className="w-3.5 h-3.5" />
              連擊 ×{combo}
            </span>
            <span className="font-bold text-[var(--text-ink)]">{score} 分</span>
          </div>
        )}
      </div>

      {phase === 'ready' || phase === 'loading' ? (
        <div className="classical-frame classical-corner-frame rounded-md p-6 sm:p-8 text-center space-y-4">
          <div className="flex justify-center">
            <SealStamp text="快劍" size="md" variant="solid" />
          </div>
          <h1 className="font-serif-tc text-2xl sm:text-3xl font-bold tracking-wider">
            快劍連擊模式
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
            限時 <strong>3 分鐘</strong>，專刷 ★1～★2 基礎題型。連續答對累積 Combo 加分，單局達成 <strong>10 連擊</strong> 即可解鎖「快劍如風」成就印信！
          </p>
          <div className="flex justify-center gap-6 text-xs font-mono text-[var(--text-muted)] py-1">
            <span>歷史最高分：<strong className="text-[var(--gold-ochre)]">{rewardsData.speedRunBest.bestScore}</strong></span>
            <span>最高連擊：<strong className="text-[var(--seal-red)]">×{rewardsData.speedRunBest.bestCombo}</strong></span>
          </div>
          <button
            type="button"
            disabled={phase === 'loading' || !indexData}
            onClick={startSprint}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[var(--seal-red)] hover:opacity-90 disabled:opacity-50 text-[#faf7f0] text-sm font-serif-tc font-semibold cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{phase === 'loading' ? '備題中⋯' : '開始快劍挑戰'}</span>
          </button>
        </div>
      ) : phase === 'done' ? (
        <div className="classical-frame classical-corner-frame rounded-md p-6 sm:p-8 text-center space-y-4">
          <Zap className="w-9 h-9 text-[var(--gold-ochre)] mx-auto" />
          <h2 className="font-serif-tc text-2xl font-bold">收劍！本局戰績</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
            <div className="p-3 rounded-sm bg-[var(--bg-subtle)]/60 border border-[var(--border-ink)]">
              <div className="text-[11px] text-[var(--text-muted)]">總得分</div>
              <div className="text-xl font-bold font-mono text-[var(--gold-ochre)]">{score}</div>
            </div>
            <div className="p-3 rounded-sm bg-[var(--bg-subtle)]/60 border border-[var(--border-ink)]">
              <div className="text-[11px] text-[var(--text-muted)]">最高連擊</div>
              <div className="text-xl font-bold font-mono text-[var(--seal-red)]">×{bestCombo}</div>
            </div>
            <div className="p-3 rounded-sm bg-[var(--bg-subtle)]/60 border border-[var(--border-ink)]">
              <div className="text-[11px] text-[var(--text-muted)]">答對題數</div>
              <div className="text-xl font-bold font-mono text-[var(--jade-green)]">{correct} / {answered}</div>
            </div>
            <div className="p-3 rounded-sm bg-[var(--bg-subtle)]/60 border border-[var(--border-ink)]">
              <div className="text-[11px] text-[var(--text-muted)]">歷史最佳</div>
              <div className="text-xl font-bold font-mono">{Math.max(score, rewardsData.speedRunBest.bestScore)}</div>
            </div>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startSprint}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-[var(--seal-red)] text-[#faf7f0] text-sm font-serif-tc cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>再戰一局</span>
            </button>
            <Link
              to="/rewards"
              className="px-5 py-2 rounded-sm border border-[var(--border-ink)] text-sm font-serif-tc"
            >
              返回功名錄
            </Link>
          </div>
        </div>
      ) : current ? (
        <div className="classical-frame rounded-md p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] border-b border-[var(--border-ink)]/60 pb-2.5">
            <span className="font-mono font-bold text-[var(--text-ink)]">
              {current.question.id} · {current.question.chapter} · ★{current.question.difficulty}
            </span>
            <span>第 {idx + 1} / {pool.length} 題</span>
          </div>

          <MathContent content={current.section.stem} className="text-sm sm:text-base leading-relaxed" />

          {current.section.interactiveMode === 'single' || current.section.interactiveMode === 'multi' ? (
            <div className="space-y-2">
              {(current.section.options ?? []).map((opt) => {
                const active = selectedChoice.includes(opt.label);
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={feedback !== null}
                    onClick={() => {
                      if (current.section.interactiveMode === 'single') {
                        setSelectedChoice([opt.label]);
                      } else {
                        setSelectedChoice((prev) =>
                          prev.includes(opt.label)
                            ? prev.filter((x) => x !== opt.label)
                            : [...prev, opt.label]
                        );
                      }
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-sm border text-sm flex items-start gap-2.5 cursor-pointer ${
                      active
                        ? 'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/15'
                        : 'border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]/60'
                    }`}
                  >
                    <span className="font-mono font-bold shrink-0">({opt.label})</span>
                    <MathContent content={opt.content} className="flex-1" />
                  </button>
                );
              })}
            </div>
          ) : currentFillSpec ? (
            <FillBlankInput
              template={currentFillSpec.fillTemplate}
              blanks={currentFillSpec.fillBlanks}
              values={fillValues}
              onChange={setFillValues}
              disabled={feedback !== null}
            />
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-ink)]/60">
            {feedback === null ? (
              <button
                type="button"
                onClick={submitCurrent}
                className="px-5 py-2 rounded-sm bg-[var(--mineral-blue)] text-[#faf7f0] text-sm font-serif-tc font-semibold cursor-pointer"
              >
                確認送出
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-serif-tc font-bold ${
                    feedback === 'correct' ? 'text-[var(--jade-green)]' : 'text-[var(--seal-red)]'
                  }`}
                >
                  {feedback === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>答對！連擊 ×{combo}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span className="inline-flex flex-wrap items-center gap-1">
                        <span>答錯，參考答案：</span>
                        <MathContent content={current.section.answer} inline className="text-current" />
                      </span>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={advance}
                  className="px-5 py-2 rounded-sm bg-[var(--seal-red)] text-[#faf7f0] text-sm font-serif-tc font-semibold cursor-pointer"
                >
                  下一題 →
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
