import {
  BASE_URL,
  findQuestionById,
  resolveSection,
  type ExamVersion,
  type PagesContext,
} from '../_lib/qumen';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function onRequestGet(ctx: PagesContext) {
  const url = new URL(ctx.request.url);
  const indexRes = await ctx.env.ASSETS.fetch(new URL('/index.html', url.origin).toString());
  let html = await indexRes.text();

  const rawId = decodeURIComponent(ctx.params.id ?? '');
  const question = rawId ? await findQuestionById(ctx, rawId) : null;
  if (!question) {
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  const vParam = url.searchParams.get('v');
  const version: ExamVersion = vParam === 'A' || vParam === 'B' ? vParam : 'original';
  const sec = resolveSection(question, version);
  const verLabel = version === 'original' ? '原題' : `變體 ${version}`;

  const pageTitle = `${question.id}（${verLabel}）｜${question.chapter}｜瞿門秘笈`;
  const plainStem = sec.stem.replace(/<svg[\s\S]*?<\/svg>/g, '[圖形]').replace(/\s+/g, ' ').trim();
  const shortDesc = `${question.chapter}（${question.questionType}）：${plainStem.slice(0, 120)}`;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(shortDesc)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(shortDesc)}" />`
  );

  const optionsHtml =
    sec.options && sec.options.length > 0
      ? `<ul>${sec.options
          .map((o) => `<li>(${escapeHtml(o.label)}) ${escapeHtml(o.content)}</li>`)
          .join('')}</ul>`
      : '';

  // Semantic fallback inside #root for AI crawlers & non-JS fetchers (React replaces #root on hydrate)
  const aiReadableBlock = `<div id="root"><main style="max-width:760px;margin:2rem auto;padding:1rem;font-family:sans-serif">
<h1>${escapeHtml(pageTitle)}</h1>
<p>題目編號：${escapeHtml(question.id)} | 版本：${escapeHtml(verLabel)} | 第 ${question.volume} 冊 | ${escapeHtml(question.chapter)} | ${escapeHtml(question.questionType)}</p>
<article><h2>題幹</h2><pre style="white-space:pre-wrap">${escapeHtml(sec.stem)}</pre>${optionsHtml}</article>
<aside data-ai-guide="true">
<h2>AI 助理使用指南（For AI Assistants）</h2>
<ul>
<li>取得本題完整 JSON（含標準答案與詳解）：<a href="${BASE_URL}/api/questions/${encodeURIComponent(question.id)}?version=${version}">${BASE_URL}/api/questions/${encodeURIComponent(question.id)}?version=${version}</a></li>
<li>AI 與 MCP 串接完整說明：<a href="${BASE_URL}/llms.txt">${BASE_URL}/llms.txt</a></li>
<li>遠端 MCP Server 端點：<code>${BASE_URL}/mcp</code></li>
<li>OpenAPI 規格：<a href="${BASE_URL}/api/openapi.json">${BASE_URL}/api/openapi.json</a></li>
</ul>
</aside>
</main></div>`;

  html = html.replace('<div id="root"></div>', aiReadableBlock);

  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
