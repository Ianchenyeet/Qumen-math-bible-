import { useRef } from 'react';
import { MathContent } from './MathContent';

const CIRCLED_NUMS = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';

export function getCircledLabel(idx: number): string {
  return idx >= 0 && idx < CIRCLED_NUMS.length ? CIRCLED_NUMS[idx] : `(${idx + 1})`;
}

interface FillBlankInputProps {
  template: string;
  blanks: string[];
  values: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
  graded?: boolean;
  perBlankResults?: boolean[];
}

export function FillBlankInput({
  template,
  blanks,
  values,
  onChange,
  disabled = false,
  graded = false,
  perBlankResults,
}: FillBlankInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleBlankChange = (idx: number, val: string) => {
    const next = blanks.map((_, i) => (i === idx ? val : (values[i] ?? '')));
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {/* Pre-formatted GSAT answer template */}
      <div className="p-3.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/40">
        <div className="text-[11px] font-serif-tc text-[var(--text-muted)] mb-1.5">
          作答格式（請依序填入下方對應空格）：
        </div>
        <MathContent content={template} className="text-sm sm:text-base" />
      </div>

      {/* Numbered input boxes */}
      <div className="flex flex-wrap gap-2.5">
        {blanks.map((expected, idx) => {
          const val = values[idx] ?? '';
          const ok = perBlankResults?.[idx];

          let boxClass =
            'border-[var(--border-ink)] bg-[var(--bg-card)] focus-within:border-[var(--mineral-blue)]';
          if (graded) {
            boxClass = ok
              ? 'border-[var(--jade-green)] bg-[var(--jade-green)]/10'
              : 'border-[var(--seal-red)] bg-[var(--seal-red)]/10';
          }

          return (
            <div key={idx} className="flex flex-col gap-1">
              <div
                className={`inline-flex items-center rounded-sm border transition-colors overflow-hidden ${boxClass}`}
              >
                <span className="px-2 py-1.5 text-xs font-serif-tc font-bold bg-[var(--bg-subtle)]/70 border-r border-[var(--border-ink)] text-[var(--text-ink)] select-none">
                  {getCircledLabel(idx)}
                </span>
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  value={val}
                  disabled={disabled}
                  onChange={(e) => handleBlankChange(idx, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && idx + 1 < blanks.length) {
                      e.preventDefault();
                      inputRefs.current[idx + 1]?.focus();
                    }
                  }}
                  placeholder="填入答案"
                  aria-label={`第 ${idx + 1} 格答案`}
                  className="w-24 sm:w-28 px-2.5 py-1.5 text-sm font-mono bg-transparent text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:outline-none disabled:cursor-default"
                />
              </div>
              {graded && !ok && (
                <span className="text-[11px] font-mono text-[var(--jade-green)] px-1">
                  正解：{expected}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
