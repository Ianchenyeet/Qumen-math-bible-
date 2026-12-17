import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Dices,
  Eye,
  Lightbulb,
  RotateCcw,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Question, QuestionSection } from '../types/question';
import { MathContent } from './MathContent';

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
  const { progress, toggleQuestionFlag } = useApp();
  const status = progress[question.id] ?? {};

  const [activeVersion, setActiveVersion] = useState<VersionKey>(initialVersion);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const [showTip, setShowTip] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Reset interactive state when switching question or version
  useEffect(() => {
    setActiveVersion(initialVersion);
  }, [question.id, initialVersion]);

  useEffect(() => {
    setSelectedOptions([]);
    setSubmitted(false);
    setShowTip(false);
    setShowAnswer(false);
    setShowExplanation(false);
  }, [question.id, activeVersion]);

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
    onAttempted?.(isCorrect);
  };

  const handleResetChoice = () => {
    setSelectedOptions([]);
    setSubmitted(false);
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
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header metadata */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-bold px-2.5 py-0.5 rounded-md bg-indigo-600 text-white">
            {question.id}
          </span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            第 {question.volume} 冊
          </span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60">
            {question.chapter}
          </span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60">
            {question.questionType}
          </span>
          {question.category && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {question.category}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1" title={`難度 ${question.difficulty} / 5`}>
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">難度</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`w-3.5 h-3.5 ${
                n <= question.difficulty
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-slate-300 dark:text-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Version Switcher */}
      <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/40 dark:bg-slate-950/30">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveVersion('original')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              activeVersion === 'original'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            原題
          </button>
          {question.variants.map((v) => (
            <button
              key={v.key}
              type="button"
              onClick={() => setActiveVersion(v.key)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeVersion === v.key
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              變體 {v.key}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleRandomVersion}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Dices className="w-3.5 h-3.5" />
          <span>隨機切換變體</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-6 space-y-5">
        {activeVariantObj && (
          <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 px-3 py-1.5 rounded-lg inline-block">
            變體 {activeVariantObj.key}：{activeVariantObj.title}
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
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {currentSection.interactiveMode === 'multi'
                  ? '多選題：請點選所有正確選項後按下「檢查答案」'
                  : '單選題：請點選一個選項後按下「檢查答案」'}
              </div>

              <div className="space-y-2.5">
                {currentSection.options.map((opt) => {
                  const isSelected = selectedOptions.includes(opt.label);
                  const isCorrectOpt = (currentSection.correctOptions ?? []).includes(opt.label);

                  let cardStyle =
                    'border-slate-200 dark:border-slate-700/80 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50/50 dark:bg-slate-800/40';
                  if (submitted) {
                    if (isCorrectOpt && isSelected) {
                      cardStyle =
                        'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 dark:border-emerald-500';
                    } else if (isCorrectOpt && !isSelected) {
                      cardStyle =
                        'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-500';
                    } else if (!isCorrectOpt && isSelected) {
                      cardStyle =
                        'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 dark:border-rose-500';
                    }
                  } else if (isSelected) {
                    cardStyle =
                      'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 dark:border-indigo-400 ring-1 ring-indigo-500/30';
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleOptionToggle(opt.label)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600'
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
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    檢查答案
                  </button>
                ) : (
                  <>
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold ${
                        isChoiceCorrect
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {isChoiceCorrect ? '答對了！' : `答錯了，正確答案：${currentSection.answer}`}
                    </div>
                    <button
                      type="button"
                      onClick={handleResetChoice}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>重作</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

        {/* Read-only options when interactiveMode === 'reveal' (e.g. V2-189) */}
        {currentSection.interactiveMode === 'reveal' &&
          currentSection.options &&
          currentSection.options.length > 0 && (
            <div className="space-y-2.5 pt-1">
              {currentSection.options.map((opt) => (
                <div
                  key={opt.label}
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30"
                >
                  <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {opt.label}
                  </span>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <MathContent content={opt.content} />
                  </div>
                </div>
              ))}
            </div>
          )}

        {/* 3-stage independent toggles: Tip / Answer / Explanation */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {question.teacherTip && (
            <button
              type="button"
              onClick={() => setShowTip((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                showTip
                  ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showTip ? '隱藏提示' : '顯示提示'}</span>
              {showTip ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}

          {currentSection.interactiveMode === 'reveal' && (
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                showAnswer
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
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
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                showExplanation
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-800 dark:bg-indigo-950/50 dark:border-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{showExplanation ? '隱藏完整解析' : '顯示完整解析'}</span>
              {showExplanation ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Collapsible Panels */}
        {showTip && question.teacherTip && (
          <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              解題提示
            </div>
            <MathContent content={question.teacherTip} className="text-sm" />
          </div>
        )}

        {showAnswer && currentSection.interactiveMode === 'reveal' && (
          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">
              參考答案
            </div>
            <MathContent content={currentSection.answer} />
          </div>
        )}

        {showExplanation && currentSection.explanation && (
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              完整解析
            </div>
            <MathContent content={currentSection.explanation} className="text-sm sm:text-base" />
          </div>
        )}

        {/* Topics tags */}
        {question.topics.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="text-xs text-slate-400 dark:text-slate-500 mr-1">考點：</span>
            {question.topics.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Status Actions */}
      <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/80 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'mastered')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            status.mastered
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{status.mastered ? '已熟練' : '標記已熟練'}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'wrong')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            status.wrong
              ? 'bg-rose-600 text-white border-rose-600'
              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{status.wrong ? '在錯題本中' : '加入錯題本'}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id, 'bookmarked')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            status.bookmarked
              ? 'bg-amber-500 text-white border-amber-500'
              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{status.bookmarked ? '已收藏' : '收藏'}</span>
        </button>
      </div>
    </div>
  );
}
