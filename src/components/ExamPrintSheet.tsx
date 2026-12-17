import type { ExamItemRecord, ExamRecord, Question, QuestionSection } from '../types/question';
import { MathContent } from './MathContent';

export type PrintMode = 'questions' | 'answers' | null;

interface ExamPrintSheetProps {
  mode: PrintMode;
  exam: ExamRecord;
  questionsMap: Map<string, Question>;
}

function resolveSection(q: Question, version: ExamItemRecord['version']): QuestionSection {
  if (version === 'A') return q.variants.find((v) => v.key === 'A') ?? q.original;
  if (version === 'B') return q.variants.find((v) => v.key === 'B') ?? q.original;
  return q.original;
}

function versionLabel(version: ExamItemRecord['version']): string {
  if (version === 'original') return '原題';
  return `變體 ${version}`;
}

export function ExamPrintSheet({ mode, exam, questionsMap }: ExamPrintSheetProps) {
  if (!mode) return null;

  const dateStr = new Date(exam.createdAt).toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  return (
    <div className="hidden print:block bg-white text-[#111111] p-4 max-w-none">
      {/* Print Header */}
      <div className="border-b-2 border-[#222222] pb-3 mb-5">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-serif-tc text-xl font-bold">
            {mode === 'questions'
              ? '《瞿門秘笈》模擬試卷（題目卷）'
              : '《瞿門秘笈》參考答案與詳解卷'}
          </h1>
          <span className="text-xs text-[#444444]">日期：{dateStr}</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#333333]">
          <span>
            試卷名稱：{exam.title} · 共 {exam.items.length} 題
          </span>
          {mode === 'questions' && (
            <span>班級：__________　姓名：__________　得分：__________</span>
          )}
        </div>
      </div>

      {/* Quick Answer Summary Grid for Answers Mode */}
      {mode === 'answers' && (
        <div className="mb-6 p-3 border border-[#bbbbbb] rounded-sm print-break-avoid">
          <div className="font-serif-tc font-bold text-sm mb-2">一、快速對答案總表</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
            {exam.items.map((item, idx) => {
              const q = questionsMap.get(item.questionId);
              if (!q) return null;
              const sec = resolveSection(q, item.version);
              return (
                <div key={item.key} className="flex items-baseline gap-1.5 border-b border-[#eeeeee] py-1">
                  <span className="font-bold shrink-0">第 {idx + 1} 題：</span>
                  <div className="min-w-0">
                    <MathContent content={sec.answer} className="text-xs" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Questions or Detailed Answers */}
      <div className="space-y-6">
        {exam.items.map((item, idx) => {
          const q = questionsMap.get(item.questionId);
          if (!q) return null;
          const sec = resolveSection(q, item.version);

          return (
            <div
              key={item.key}
              className="print-break-avoid border-b border-[#dddddd] pb-5 last:border-b-0"
            >
              <div className="flex items-center justify-between gap-2 mb-2 text-xs text-[#444444]">
                <span className="font-serif-tc font-bold text-sm text-[#111111]">
                  第 {idx + 1} 題
                </span>
                <span>
                  {q.id} · {versionLabel(item.version)} · {q.chapter} · {q.questionType}
                </span>
              </div>

              {mode === 'questions' ? (
                <div className="space-y-3">
                  <MathContent content={sec.stem} className="text-sm" />
                  {sec.options && sec.options.length > 0 && (
                    <div className="grid grid-cols-1 gap-1.5 pl-2">
                      {sec.options.map((opt) => (
                        <div key={opt.label} className="flex items-start gap-2 text-sm">
                          <span className="font-semibold shrink-0">({opt.label})</span>
                          <div className="min-w-0">
                            <MathContent content={opt.content} className="text-sm" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {sec.interactiveMode === 'fill' && sec.fillTemplate ? (
                    <div className="p-2.5 border border-[#cccccc] rounded-sm bg-[#fafafa] text-xs">
                      <span className="font-bold mr-1.5">作答格式：</span>
                      <MathContent content={sec.fillTemplate} className="inline-block text-xs" />
                    </div>
                  ) : (!sec.options || sec.options.length === 0) ? (
                    <div className="h-16 border border-dashed border-[#cccccc] rounded-sm px-2 py-1 text-[10px] text-[#777777]">
                      作答區
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-2.5 text-sm">
                  <div>
                    <span className="font-bold text-[#111111]">【參考答案】</span>
                    <MathContent content={sec.answer} className="inline-block text-sm" />
                  </div>
                  {q.teacherTip && (
                    <div className="text-xs text-[#333333] bg-[#f7f7f7] p-2 border-l-2 border-[#777777]">
                      <span className="font-bold">【師門點撥】</span>
                      <MathContent content={q.teacherTip} className="text-xs" />
                    </div>
                  )}
                  {sec.explanation && (
                    <div className="pt-1">
                      <div className="font-bold text-xs text-[#333333] mb-1">【詳解推演】</div>
                      <MathContent content={sec.explanation} className="text-xs" />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-3 border-t border-[#cccccc] text-center text-[11px] text-[#555555]">
        原題來源：瞿基德老師《瞿門秘笈》，經老師授權公開分享 · https://qumen-math-bible.pages.dev
      </div>
    </div>
  );
}
