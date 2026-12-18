import { memo, useMemo } from 'react';
import katex from 'katex';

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

function renderPreviewHtml(raw: string): string {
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
  const html = useMemo(() => renderPreviewHtml(content), [content]);

  return (
    <div
      className={`text-sm text-[var(--text-ink)]/90 line-clamp-2 leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
