import { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { marked } from 'marked';

interface MathContentProps {
  content: string;
  className?: string;
  inline?: boolean;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInlineMath(raw: string): string {
  if (!raw) return '';
  const mathTokens: string[] = [];
  let text = raw.replace(/\$(?!\$)((?:\\.|[^$\\\n])+?)\$/g, (_, expr: string) => {
    const idx = mathTokens.length;
    let rendered: string;
    try {
      rendered = katex.renderToString(expr.trim(), {
        displayMode: false,
        throwOnError: false,
        strict: false,
        trust: (ctx) => ctx.command === '\\htmlClass',
      });
    } catch {
      rendered = `<code>${escapeHtml(expr)}</code>`;
    }
    mathTokens.push(rendered);
    return `@@MATH_INLINE_${idx}@@`;
  });
  text = escapeHtml(text);
  return text.replace(/@@MATH_INLINE_(\d+)@@/g, (_, idxStr: string) => {
    return mathTokens[Number(idxStr)] ?? '';
  });
}

function renderLatexAndMarkdown(raw: string): string {
  if (!raw) return '';

  const svgs: string[] = [];
  const blockMaths: string[] = [];
  const inlineMaths: string[] = [];

  // 1. Extract inline <svg>...</svg> blocks
  let text = raw.replace(/<svg[\s\S]*?<\/svg>/g, (match) => {
    const idx = svgs.length;
    svgs.push(match);
    return `\n\n@@SVG_${idx}@@\n\n`;
  });

  // 2. Extract display math $$...$$
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr: string) => {
    const idx = blockMaths.length;
    let rendered: string;
    try {
      rendered = katex.renderToString(expr.trim(), {
        displayMode: true,
        throwOnError: false,
        strict: false,
        trust: (ctx) => ctx.command === '\\htmlClass',
      });
    } catch {
      rendered = `<code>${expr}</code>`;
    }
    blockMaths.push(`<div class="math-block my-3 py-1">${rendered}</div>`);
    return `\n\n@@MATH_BLOCK_${idx}@@\n\n`;
  });

  // 3. Extract inline math $...$
  text = text.replace(/\$(?!\$)((?:\\.|[^$\\\n])+?)\$/g, (_, expr: string) => {
    const idx = inlineMaths.length;
    let rendered: string;
    try {
      rendered = katex.renderToString(expr.trim(), {
        displayMode: false,
        throwOnError: false,
        strict: false,
        trust: (ctx) => ctx.command === '\\htmlClass',
      });
    } catch {
      rendered = `<code>${expr}</code>`;
    }
    inlineMaths.push(rendered);
    return `@@MATH_INLINE_${idx}@@`;
  });

  // 4. Parse remaining Markdown
  let html = marked.parse(text, {
    gfm: true,
    breaks: true,
  }) as string;

  // 5. Restore inline math
  html = html.replace(/@@MATH_INLINE_(\d+)@@/g, (_, idxStr: string) => {
    return inlineMaths[Number(idxStr)] ?? '';
  });

  // 6. Restore block math (unwrap surrounding <p> if present)
  html = html.replace(/<p>\s*@@MATH_BLOCK_(\d+)@@\s*<\/p>/g, (_, idxStr: string) => {
    return blockMaths[Number(idxStr)] ?? '';
  });
  html = html.replace(/@@MATH_BLOCK_(\d+)@@/g, (_, idxStr: string) => {
    return blockMaths[Number(idxStr)] ?? '';
  });

  // 7. Restore SVGs with dark/light color inheritance container
  html = html.replace(/<p>\s*@@SVG_(\d+)@@\s*<\/p>/g, (_, idxStr: string) => {
    const svg = svgs[Number(idxStr)] ?? '';
    return `<div class="svg-container my-4 flex justify-center text-[var(--text-ink)]">${svg}</div>`;
  });
  html = html.replace(/@@SVG_(\d+)@@/g, (_, idxStr: string) => {
    const svg = svgs[Number(idxStr)] ?? '';
    return `<div class="svg-container my-4 flex justify-center text-[var(--text-ink)]">${svg}</div>`;
  });

  return html;
}

export function MathContent({ content, className = '', inline = false }: MathContentProps) {
  const html = useMemo(
    () => (inline ? renderInlineMath(content) : renderLatexAndMarkdown(content)),
    [content, inline]
  );

  if (inline) {
    return (
      <span
        className={className || 'text-current'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div
      className={`math-content text-[var(--text-ink)] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
