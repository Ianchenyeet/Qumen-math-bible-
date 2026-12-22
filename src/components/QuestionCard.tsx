import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Dices,
  Eye,
  Lightbulb,
  PenTool,
  RotateCcw,
  ScrollText,
  Share2,
  Sparkles,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { recordGlobalSolved } from '../lib/dataLoader';
import { getDailyBountyItem } from '../lib/rewards';
import { getFillSpec, gradeFillBlanks, gradeMultiChoiceGsat } from '../lib/grading';
import { pickWuxiaPraise } from '../lib/wuxia';
import type { Question, QuestionSection } from '../types/question';
import { FillBlankInput } from './FillBlankInput';
import { MathContent } from './MathContent';
import { SealStamp } from './SealStamp';

const ScratchpadCanvas = lazy(() =>
  import('./ScratchpadCanvas').then((m) => ({ default: m.ScratchpadCanvas }))
);

export type VersionKey = 'original' | 'A' | 'B';

interface QuestionCardProps {
  question: Question;
  initialVersion?: VersionKey;
  onAttempted?: (isCorrect: boolean) => void;
}

export function QuestionCard({
  question,
  initialVersion = 'original',
  onAttempted,
}: QuestionCardProps) {
  const { indexData, progress, toggleQuestionFlag, recordGradedAttempt, recordDailyBountySolved } = useApp();
  const [bountyAwarded, setBountyAwarded] = useState(false);
  const dailyBounty = useMemo(
    () => (indexData ? getDailyBountyItem(indexData.items) : null),
    [indexData]
  );
  const status = progress[question.id] ?? {};
  const hasChapterNotes = Boolean(indexData?.noteChapters?.includes(question.chapter));

  const [activeVersion, setActiveVersion] = useState<VersionKey>(initialVersion);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [fillValues, setFillValues] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const [showTip, setShowTip] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAi, setCopiedAi] = useState(false);

  useEffect(() => {
    setActiveVersion(initialVersion);
  }, [question.id, initialVersion]);

  useEffect(() => {
    setSelectedOptions([]);
    setFillValues([]);
    setSubmitted(false);
    setShowTip(false);
    setShowAnswer(false);
    setShowExplanation(false);
    setCopiedLink(false);
  }, [question.id, activeVersion]);

  const handleCopyShareLink = async () => {
    const suffix = activeVersion !== 'original' ? `?v=${activeVersion}` : '';
    const url = `${window.location.origin}/q/${encodeURIComponent(question.id)}${suffix}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      window.prompt('複製此題連結：', url);
    }
  };

  const handleCopyForAi = async () => {
    const suffix = activeVersion !== 'original' ? `?v=${activeVersion}` : '';
    const url = `${window.location.origin}/q/${encodeURIComponent(question.id)}${suffix}`;
    const verLabel = activeVersion === 'original' ? '原題' : `變體 ${activeVersion}`;
    const opts =
      currentSection.options && currentSection.options.length > 0
        ? `\n選項：\n${currentSection.options.map((o) => `(${o.label}) ${o.content}`).join('\n')}`
        : '';
    const promptText = [
      `請協助講解這題高中數學《瞿門秘笈》題目（${question.id} · ${verLabel}｜${question.chapter}）：`,
      `題目連結：${url}`,
      `題幹：\n${currentSection.stem}${opts}`,
      `參考答案：${currentSection.answer}`,
      currentSection.explanation ? `參考解析：\n${currentSection.explanation}` : '',
      '請用循序漸進的方式帶我理解這題的解題關鍵。',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedAi(true);
      window.setTimeout(() => setCopiedAi(false), 2000);
    } catch {
      window.prompt('複製給 AI 的提問內容：', promptText);
    }
  };

  const currentSection: QuestionSection = useMemo(() => {
    if (activeVersion === 'A') {
      return question.variants.find((v) => v.key === 'A') ?? question.original;
    }
    if (activeVersion === 'B') {
      return question.variants.find((v) => v.key === 'B') ?? question.original;
    }
    return question.original;
  }, [question, activeVersion]);

  const activeVariantObj = useMemo(() => {
    if (activeVersion === 'original') return null;
    return question.variants.find((v) => v.key === activeVersion) ?? null;
  }, [question, activeVersion]);

  const handleRandomVersion = () => {
    const pool: VersionKey[] = ['original'];
    for (const v of question.variants) pool.push(v.key);
    const others = pool.filter((k) => k !== activeVersion);
    const next = others[Math.floor(Math.random() * others.length)] ?? 'original';
    setActiveVersion(next);
  };

  const handleOptionToggle = (label: string) => {
    if (submitted) return;
    if (currentSection.interactiveMode === 'single') {
      setSelectedOptions([label]);
    } else if (currentSection.interactiveMode === 'multi') {
      setSelectedOptions((prev) =>
        prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
      );
    }
  };

  const handleCheckChoice = () => {
    if (selectedOptions.length === 0) return;
    setSubmitted(true);
    const correctSet = new Set(currentSection.correctOptions ?? []);
    const selectedSet = new Set(selectedOptions);
    const isCorrect =
      correctSet.size === selectedSet.size &&
      [...correctSet].every((c) => selectedSet.has(c));
    const scoreRatio =
      currentSection.interactiveMode === 'multi'
        ? gradeMultiChoiceGsat(
            selectedOptions,
            currentSection.correctOptions ?? [],
            currentSection.options?.length ?? 5
          ).scoreRatio
        : isCorrect
          ? 1
          : 0;
    recordGradedAttempt(`${question.id}#${activeVersion}`, question.difficulty, scoreRatio);
    if (
      isCorrect &&
      dailyBounty &&
      dailyBounty.questionId === question.id &&
      dailyBounty.version === activeVersion
    ) {
      recordDailyBountySolved(dailyBounty.dateKey, dailyBounty.bonusPoints);
      setBountyAwarded(true);
    }
    void recordGlobalSolved(1, 'single', isCorrect ? 1 : 0, isCorrect ? 0 : 1);
    onAttempted?.(isCorrect);
  };

  const handleResetChoice = () => {
    setSelectedOptions([]);
    setFillValues([]);
    setSubmitted(false);
  };

  const isProofMode = currentSection.interactiveMode === 'proof';
  const isFillMode =
    !isProofMode &&
    currentSection.interactiveMode !== 'single' &&
    currentSection.interactiveMode !== 'multi';

  const currentFillSpec = useMemo(() => getFillSpec(currentSection), [currentSection]);

  const fillGradeResult = useMemo(() => {
    if (!submitted || !isFillMode) return null;
    return gradeFillBlanks(fillValues, currentFillSpec.fillBlanks);
  }, [submitted, isFillMode, fillValues, currentFillSpec]);

  const handleCheckFill = () => {
    if (fillValues.every((v) => !v.trim())) return;
    setSubmitted(true);
    const res = gradeFillBlanks(fillValues, currentFillSpec.fillBlanks);
    recordGradedAttempt(
      `${question.id}#${activeVersion}`,
      question.difficulty,
      res.isAllCorrect ? 1 : 0
    );
    if (
      res.isAllCorrect &&
      dailyBounty &&
      dailyBounty.questionId === question.id &&
      dailyBounty.version === activeVersion
    ) {
      recordDailyBountySolved(dailyBounty.dateKey, dailyBounty.bonusPoints);
      setBountyAwarded(true);
    }
    void recordGlobalSolved(1, 'single', res.isAllCorrect ? 1 : 0, res.isAllCorrect ? 0 : 1);
    onAttempted?.(res.isAllCorrect);
  };

  const isChoiceCorrect = useMemo(() => {
    if (!submitted) return false;
    const correctSet = new Set(currentSection.correctOptions ?? []);
    const selectedSet = new Set(selectedOptions);
    return (
      correctSet.size === selectedSet.size &&
      [...correctSet].every((c) => selectedSet.has(c))
    );
  }, [submitted, currentSection.correctOptions, selectedOptions]);

  return (
    <article className="classical-frame classical-corner-frame rounded-md overflow-hidden">
      {bountyAwarded && (
        <div className="px-5 py-2 bg-[var(--gold-ochre)]/15 border-b border-[var(--gold-ochre)]/40 text-xs font-serif-tc font-bold text-[var(--gold-ochre)] flex items-center justify-center gap-2">
          <span>🎯 今日武林懸賞達成！額外修為 +{dailyBounty?.bonusPoints ?? 8}</span>
        </div>
      )}
      {/* Header metadata bar */}
      <div className="px-5 py-3.5 border-b border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <SealStamp text={question.id} size="sm" variant="solid" className="font-mono tracking-normal" />
          <span className="font-serif-tc text-[var(--text-ink)] font-medium">
            第 {question.volume} 冊
          </span>
          <span className="text-[var(--border-ink)]">｜</span>
          <span className="font-serif-tc text-[var(--mineral-blue)] font-semibold">
            {question.chapter}
          </span>
          <span className="text-[var(--border-ink)]">｜</span>
          <span className="px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--text-muted)]">
            {question.questionType}
          </span>
          {question.category && (
            <span className="text-[var(--text-muted)]">{question.category}</span>
          )}
        </div>

        <div className="flex items-center gap-1" title={`難度 ${question.difficulty} / 5`}>
          <span className="text-xs text-[var(--text-muted)] mr-1 font-serif-tc">難度</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`w-3.5 h-3.5 ${
                n <= question.difficulty
                  ? 'fill-[var(--gold-ochre)] text-[var(--gold-ochre)]'
                  : 'text-[var(--border-ink)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Classical Version Switcher */}
      <div className="px-5 border-b border-[var(--border-ink)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-card)]">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveVersion('original')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-serif-tc border-b-2 transition-colors cursor-pointer ${
              activeVersion === 'original'
                ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
            }`}
          >
            原題
          </button>
          {question.variants.map((v) => (
            <button
              key={v.key}
              type="button"
              onClick={() => setActiveVersion(v.key)}
              className={`px-3.5 py-2.5 text-xs sm:text-sm font-serif-tc border-b-2 transition-colors cursor-pointer ${
                activeVersion === v.key
                  ? 'border-[var(--seal-red)] text-[var(--text-ink)] font-bold'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              變體 {v.key}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleRandomVersion}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 my-1.5 rounded-sm text-xs border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        >
          <Dices className="w-3.5 h-3.5" />
          <span className="font-serif-tc">隨機換題</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-7 space-y-5">
        {activeVariantObj && (
          <div className="inline-flex items-center gap-2 text-xs font-serif-tc text-[var(--mineral-blue)] border-l-2 border-[var(--mineral-blue)] pl-2.5 py-0.5 bg-[var(--bg-subtle)]/50 pr-3 rounded-r-sm">
            <span>變體 {activeVariantObj.key}</span>
            <span>·</span>
            <MathContent content={activeVariantObj.title} inline className="text-current" />
          </div>
        )}

        {/* Stem */}
        <div className="text-base sm:text-[17px]">
          <MathContent content={currentSection.stem} />
        </div>

        {/* Interactive Single/Multi Choice */}
        {(currentSection.interactiveMode === 'single' ||
          currentSection.interactiveMode === 'multi') &&
          currentSection.options && (
            <div className="space-y-3 pt-1">
              <div className="text-xs text-[var(--text-muted)] font-serif-tc">
                {currentSection.interactiveMode === 'multi'
                  ? '多選題：請點選所有正確選項後按下「核對答案」'
                  : '單選題：請點選一個選項後按下「核對答案」'}
              </div>

              <div className="space-y-2.5">
                {currentSection.options.map((opt) => {
                  const isSelected = selectedOptions.includes(opt.label);
                  const isCorrectOpt = (currentSection.correctOptions ?? []).includes(opt.label);

                  let cardStyle =
                    'border-[var(--border-ink)] bg-[var(--bg-subtle)]/35 hover:border-[var(--mineral-blue)]';
                  if (submitted) {
                    if (isCorrectOpt && isSelected) {
                      cardStyle =
                        'border-[var(--jade-green)] bg-[var(--jade-green)]/12';
                    } else if (isCorrectOpt && !isSelected) {
                      cardStyle =
                        'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/12';
                    } else if (!isCorrectOpt && isSelected) {
                      cardStyle =
                        'border-[var(--seal-red)] bg-[var(--seal-red)]/12';
                    }
                  } else if (isSelected) {
                    cardStyle =
                      'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/12 ring-1 ring-[var(--mineral-blue)]/30';
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleOptionToggle(opt.label)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-md border transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif-tc font-bold border ${
                          isSelected
                            ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                            : 'bg-[var(--bg-card)] text-[var(--text-ink)] border-[var(--border-ink)]'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <MathContent content={opt.content} />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {!submitted ? (
                  <button
                    type="button"
                    disabled={selectedOptions.length === 0}
                    onClick={handleCheckChoice}
                    className="px-4 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-[#faf7f0] text-sm font-serif-tc font-medium transition-opacity cursor-pointer"
                  >
                    核對答案
                  </button>
                ) : (
                  <>
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm font-semibold border ${
                        isChoiceCorrect
                          ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/12 text-[var(--jade-green)]'
                          : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/12 text-[var(--seal-red)]'
                      }`}
                    >
                      {isChoiceCorrect ? (
                        `答對了！${pickWuxiaPraise(`${question.id}-${activeVersion}`)}`
                      ) : (
                        <span className="inline-flex flex-wrap items-center gap-1">
                          <span>答錯了，正確答案：</span>
                          <MathContent content={currentSection.answer} inline className="text-current" />
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleResetChoice}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs font-medium border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>重作</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

        {/* Free-text scratchpad for proof questions */}
        {isProofMode && (
          <div className="space-y-2 pt-1">
            <label className="block text-xs font-serif-tc text-[var(--text-muted)]">
              證明／作答筆記（可書寫推導思路後，點擊下方「顯示答案」與「詳解推演」自行對照）：
            </label>
            <textarea
              rows={3}
              placeholder="在此輸入證明過程或計算結果⋯⋯"
              className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/40 text-sm focus:outline-none focus:border-[var(--mineral-blue)]"
            />
          </div>
        )}

        {/* GSAT-style Fill-in-the-blank for non-choice questions */}
        {isFillMode && (
          <div className="space-y-3 pt-1">
            {currentSection.options && currentSection.options.length > 0 && (
              <div className="space-y-2.5">
                {currentSection.options.map((opt) => (
                  <div
                    key={opt.label}
                    className="flex items-start gap-3 p-3.5 rounded-md border border-[var(--border-ink)] bg-[var(--bg-subtle)]/35"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif-tc font-bold border border-[var(--border-ink)] bg-[var(--bg-card)] text-[var(--text-ink)]">
                      {opt.label}
                    </span>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <MathContent content={opt.content} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <>
              <FillBlankInput
                template={currentFillSpec.fillTemplate}
                blanks={currentFillSpec.fillBlanks}
                values={fillValues}
                onChange={setFillValues}
                disabled={submitted}
                graded={submitted}
                perBlankResults={fillGradeResult?.perBlank}
              />
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {!submitted ? (
                    <button
                      type="button"
                      disabled={fillValues.every((v) => !v.trim())}
                      onClick={handleCheckFill}
                      className="px-4 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-[#faf7f0] text-sm font-serif-tc font-medium transition-opacity cursor-pointer"
                    >
                      核對答案
                    </button>
                  ) : (
                    <>
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm font-semibold border ${
                          fillGradeResult?.isAllCorrect
                            ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/12 text-[var(--jade-green)]'
                            : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/12 text-[var(--seal-red)]'
                        }`}
                      >
                        {fillGradeResult?.isAllCorrect
                          ? `全對！${pickWuxiaPraise(`${question.id}-${activeVersion}-fill`)}`
                          : '有誤，請對照正解訂正'}
                      </div>
                      <button
                        type="button"
                        onClick={handleResetChoice}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs font-medium border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>重作</span>
                      </button>
                    </>
                  )}
                </div>
            </>
          </div>
        )}

        {/* 3-stage independent toggles: Tip / Answer / Explanation / Scratchpad */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setShowScratchpad((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-sm font-serif-tc border transition-colors cursor-pointer ${
              showScratchpad
                ? 'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/14 text-[var(--mineral-blue)] font-semibold'
                : 'border-[var(--border-ink)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>{showScratchpad ? '收合計算紙' : '手寫計算紙'}</span>
          </button>
          {question.teacherTip && (
            <button
              type="button"
              onClick={() => setShowTip((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-sm font-serif-tc border transition-colors cursor-pointer ${
                showTip
                  ? 'border-[var(--gold-ochre)] bg-[var(--gold-ochre)]/14 text-[var(--gold-ochre)] font-semibold'
                  : 'border-[var(--border-ink)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showTip ? '收合提示' : '師門點撥'}</span>
              {showTip ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}

          {(isFillMode || isProofMode) && (
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-sm font-serif-tc border transition-colors cursor-pointer ${
                showAnswer
                  ? 'border-[var(--jade-green)] bg-[var(--jade-green)]/14 text-[var(--jade-green)] font-semibold'
                  : 'border-[var(--border-ink)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{showAnswer ? '隱藏答案' : '顯示答案'}</span>
              {showAnswer ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {currentSection.explanation && (
            <button
              type="button"
              onClick={() => setShowExplanation((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-sm font-serif-tc border transition-colors cursor-pointer ${
                showExplanation
                  ? 'border-[var(--mineral-blue)] bg-[var(--mineral-blue)]/14 text-[var(--mineral-blue)] font-semibold'
                  : 'border-[var(--border-ink)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span>{showExplanation ? '收合解析' : '詳解推演'}</span>
              {showExplanation ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Collapsible Panels */}
        {showScratchpad && (
          <Suspense
            fallback={
              <div className="p-4 text-xs font-serif-tc text-[var(--text-muted)]">
                載入計算紙中⋯⋯
              </div>
            }
          >
            <ScratchpadCanvas />
          </Suspense>
        )}

        {showTip && question.teacherTip && (
          <div className="p-4 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--gold-ochre)] bg-[var(--bg-subtle)]/40">
            <div className="text-xs font-serif-tc font-bold text-[var(--gold-ochre)] mb-1.5 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              師門點撥
            </div>
            <MathContent content={question.teacherTip} className="text-sm" />
          </div>
        )}

        {showAnswer && (isFillMode || isProofMode) && (
          <div className="p-4 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--jade-green)] bg-[var(--bg-subtle)]/40">
            <div className="text-xs font-serif-tc font-bold text-[var(--jade-green)] mb-1.5">
              參考答案
            </div>
            <MathContent content={currentSection.answer} />
          </div>
        )}

        {showExplanation && currentSection.explanation && (
          <div className="p-4 sm:p-5 rounded-r-md border border-[var(--border-ink)] border-l-[3px] border-l-[var(--mineral-blue)] bg-[var(--bg-subtle)]/40">
            <div className="text-xs font-serif-tc font-bold text-[var(--mineral-blue)] mb-2">
              詳解推演
            </div>
            <MathContent content={currentSection.explanation} className="text-sm sm:text-base" />
          </div>
        )}

        {/* Topics tags */}
        {question.topics.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="text-xs font-serif-tc text-[var(--text-muted)] mr-1">考點：</span>
            {question.topics.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Status Actions */}
      <div className="px-5 py-3.5 border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]/40 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'mastered')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border transition-colors cursor-pointer ${
            status.mastered
              ? 'bg-[var(--jade-green)] text-[#faf7f0] border-[var(--jade-green)]'
              : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-card)]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{status.mastered ? '已熟練' : '標記已熟練'}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'wrong')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border transition-colors cursor-pointer ${
            status.wrong
              ? 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]'
              : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-card)]'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{status.wrong ? '已入錯題本' : '收入錯題本'}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'bookmarked')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border transition-colors cursor-pointer ${
            status.bookmarked
              ? 'bg-[var(--gold-ochre)] text-[#faf7f0] border-[var(--gold-ochre)]'
              : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-card)]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{status.bookmarked ? '已珍藏' : '珍藏書籤'}</span>
        </button>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyForAi}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
          >
            {copiedAi ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                <span className="text-[var(--jade-green)] font-semibold">已複製 AI 提問</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[var(--gold-ochre)]" />
                <span>複製給 AI 講解</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                <span className="text-[var(--jade-green)] font-semibold">已複製連結</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>分享此題</span>
              </>
            )}
          </button>

          {hasChapterNotes && (
            <Link
              to={`/notes?chapter=${encodeURIComponent(question.chapter)}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif-tc border border-[var(--mineral-blue)]/50 text-[var(--mineral-blue)] hover:bg-[var(--mineral-blue)]/10 transition-colors"
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>查看本章節重點</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
