import { memo, useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

type KatexModule = typeof import('katex').default;

let loadedKatex: KatexModule | null = null;
let katexLoadPromise: Promise<KatexModule> | null = null;

function loadKatex(): Promise<KatexModule> {
  if (loadedKatex) return Promise.resolve(loadedKatex);
  if (!katexLoadPromise) {
    katexLoadPromise = Promise.all([
      import('katex'),
      import('katex/dist/katex.min.css'),
    ]).then(([mod]) => {
      loadedKatex = mod.default;
      return loadedKatex;
    });
  }
  return katexLoadPromise;
}

interface MathPreviewProps {
  content: string;
  className?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function latexToReadableHtml(expr: string): string {
  let s = expr;
  // Convert \frac{a}{b} (non-nested single pass + second pass for simple nesting)
  for (let i = 0; i < 2; i++) {
    s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2');
  }
  // Convert \sqrt{x}
  s = s.replace(/\\sqrt(?:\[([^\]]+)\])?\{([^{}]+)\}/g, (_, n: string | undefined, inner: string) =>
    n ? `${n}√(${inner})` : `√(${inner})`
  );
  // Strip \text{...}, \mathrm{...}, \mathbf{...}, \left, \right
  s = s.replace(/\\(?:text|mathrm|mathbf|mathit|operatorname)\{([^{}]*)\}/g, '$1');
  s = s.replace(/\\(?:left|right)\b/g, '');
  // Common math symbols -> Unicode
  const replacements: Array<[RegExp, string]> = [
    [/\\leq?\b/g, '≤'],
    [/\\geq?\b/g, '≥'],
    [/\\neq?\b/g, '≠'],
    [/\\approx\b/g, '≈'],
    [/\\equiv\b/g, '≡'],
    [/\\times\b/g, '×'],
    [/\\cdot\b/g, '·'],
    [/\\div\b/g, '÷'],
    [/\\pm\b/g, '±'],
    [/\\mp\b/g, '∓'],
    [/\\infty\b/g, '∞'],
    [/\\pi\b/g, 'π'],
    [/\\theta\b/g, 'θ'],
    [/\\alpha\b/g, 'α'],
    [/\\beta\b/g, 'β'],
    [/\\gamma\b/g, 'γ'],
    [/\\delta\b/g, 'δ'],
    [/\\lambda\b/g, 'λ'],
    [/\\sigma\b/g, 'σ'],
    [/\\omega\b/g, 'ω'],
    [/\\triangle\b/g, '△'],
    [/\\angle\b/g, '∠'],
    [/\\parallel\b/g, '∥'],
    [/\\perp\b/g, '⊥'],
    [/\\circ\b/g, '°'],
    [/\\in\b/g, '∈'],
    [/\\notin\b/g, '∉'],
    [/\\subset\b/g, '⊂'],
    [/\\subseteq\b/g, '⊆'],
    [/\\cup\b/g, '∪'],
    [/\\cap\b/g, '∩'],
    [/\\sum\b/g, '∑'],
    [/\\prod\b/g, '∏'],
    [/\\int\b/g, '∫'],
    [/\\to\b|\\rightarrow\b/g, '→'],
    [/\\Rightarrow\b/g, '⇒'],
    [/\\Leftrightarrow\b/g, '⇔'],
    [/\\ldots\b|\\cdots\b/g, '⋯'],
    [/\\(sin|cos|tan|cot|sec|csc|log|ln|lim|max|min)\b/g, '$1'],
    [/\\[,;:!\s]/g, ' '],
  ];
  for (const [re, rep] of replacements) {
    s = s.replace(re, rep);
  }
  // Escape HTML before wrapping <sup>/<sub>
  s = escapeHtml(s);
  s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  s = s.replace(/\^([A-Za-z0-9+\-])/g, '<sup>$1</sup>');
  s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  s = s.replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');
  s = s.replace(/[{}]/g, '');
  return `<span class="font-serif-tc italic tracking-tight">${s}</span>`;
}

function renderFastUnicodePreview(raw: string): string {
  if (!raw) return '';
  const mathRegex = /\$(?!\$)((?:\\.|[^$\\])+?)\$/g;
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = mathRegex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(raw.slice(lastIndex, match.index));
    }
    result += latexToReadableHtml(match[1].trim());
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < raw.length) {
    result += escapeHtml(raw.slice(lastIndex));
  }
  return result;
}

function renderKatexPreviewHtml(raw: string, katex: KatexModule): string {
  if (!raw) return '';
  const mathRegex = /\$(?!\$)((?:\\.|[^$\\])+?)\$/g;
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = mathRegex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(raw.slice(lastIndex, match.index));
    }
    const expr = match[1].trim();
    try {
      result += katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      result += escapeHtml(match[0]);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < raw.length) {
    result += escapeHtml(raw.slice(lastIndex));
  }

  return result;
}

export const MathPreview = memo(function MathPreview({
  content,
  className = '',
}: MathPreviewProps) {
  const { lowDataMode } = useApp();
  const [katexReady, setKatexReady] = useState<KatexModule | null>(() => loadedKatex);

  useEffect(() => {
    if (lowDataMode || katexReady) return;
    let cancelled = false;

    const schedule = (fn: () => void) => {
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof w.requestIdleCallback === 'function') {
        const id = w.requestIdleCallback(fn, { timeout: 1200 });
        return () => w.cancelIdleCallback?.(id);
      }
      const id = window.setTimeout(fn, 120);
      return () => window.clearTimeout(id);
    };

    const cancelSchedule = schedule(() => {
      void loadKatex().then((k) => {
        if (!cancelled) setKatexReady(() => k);
      });
    });

    return () => {
      cancelled = true;
      cancelSchedule();
    };
  }, [lowDataMode, katexReady]);

  const html = useMemo(() => {
    if (!lowDataMode && katexReady) {
      return renderKatexPreviewHtml(content, katexReady);
    }
    return renderFastUnicodePreview(content);
  }, [content, lowDataMode, katexReady]);

  return (
    <div
      className={`text-sm text-[var(--text-ink)]/90 line-clamp-2 leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
