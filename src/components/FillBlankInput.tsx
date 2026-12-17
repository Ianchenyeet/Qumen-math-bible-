import { useRef } from 'react';
import { MathContent } from './MathContent';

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

  const gridClass =
    blanks.length === 1 ? 'grid-cols-1 max-w-xs' : 'grid-cols-2 sm:grid-cols-3';

  return (
    <div className="space-y-3">
      {/* Pre-formatted GSAT answer template */}
      <div className="rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/35 overflow-hidden">
        <div className="px-3.5 py-1.5 border-b border-[var(--border-ink)]/60 bg-[var(--bg-subtle)]/50 flex items-center justify-between text-[11px] font-serif-tc text-[var(--text-muted)]">
          <span>作答格式（請依序填入下方對應編號）</span>
          <span className="tabular-nums">共 {blanks.length} 格</span>
        </div>
        <div className="px-3.5 py-3 space-y-2">
          <MathContent content={template} className="text-sm sm:text-base leading-[2.35]" />
          {template.includes('證明見解析') && (
            <p className="text-xs text-[var(--gold-ochre)] border-t border-[var(--border-ink)]/50 pt-2">
              含證明小題：請於紙上書寫推導過程，下方僅針對數值空格自動批改，交卷後可展開詳解對照證明步驟。
            </p>
          )}
        </div>
      </div>

      {/* Balanced responsive grid of numbered input boxes */}
      <div className={`grid gap-2.5 ${gridClass}`}>
        {blanks.map((expected, idx) => {
          const val = values[idx] ?? '';
          const ok = perBlankResults?.[idx];

          let boxClass =
            'border-[var(--border-ink)] bg-[var(--bg-card)] focus-within:border-[var(--gold-ochre)] focus-within:ring-1 focus-within:ring-[var(--gold-ochre)]/30';
          if (graded) {
            boxClass = ok
              ? 'border-[var(--jade-green)] bg-[var(--jade-green)]/10'
              : 'border-[var(--seal-red)] bg-[var(--seal-red)]/10';
          }

          return (
            <div key={idx} className="flex flex-col gap-1 min-w-0">
              <div
                className={`flex items-center rounded-sm border transition-colors overflow-hidden ${boxClass}`}
              >
                <span className="shrink-0 w-7 py-2 text-center text-xs font-mono font-bold bg-[var(--bg-subtle)]/80 border-r border-[var(--border-ink)] text-[var(--gold-ochre)] select-none tabular-nums">
                  {idx + 1}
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
                  placeholder={`第 ${idx + 1} 格`}
                  aria-label={`第 ${idx + 1} 格答案`}
                  className="w-full min-w-0 px-2.5 py-2 text-sm font-mono bg-transparent text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/55 focus:outline-none disabled:cursor-default"
                />
              </div>
              {graded && !ok && (
                <span className="text-[11px] font-mono text-[var(--jade-green)] px-1 truncate">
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
