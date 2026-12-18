import { BASE_URL, resolveExamItems, type PagesContext } from '../_lib/qumen';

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

  const itemsParam = url.searchParams.get('items');
  if (!itemsParam || !itemsParam.trim()) {
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  const items = await resolveExamItems(ctx, itemsParam);
  const title = url.searchParams.get('title') || `瞿門秘笈模擬試卷（共 ${items.length} 題）`;
  const pageTitle = `${title}｜瞿門秘笈`;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
  );

  const listHtml = items
    .map(
      (it) =>
        `<li><strong>第 ${it.number} 題 (${escapeHtml(it.questionId)} · ${
          it.version === 'original' ? '原題' : `變體 ${it.version}`
        })</strong>：${escapeHtml(it.stem.replace(/\s+/g, ' ').slice(0, 180))}</li>`
    )
    .join('\n');

  const resolveUrl = `${BASE_URL}/api/exam/resolve?items=${encodeURIComponent(itemsParam)}`;
  const aiReadableBlock = `<div id="root"><main style="max-width:760px;margin:2rem auto;padding:1rem;font-family:sans-serif">
<h1>${escapeHtml(pageTitle)}</h1>
<ol>${listHtml}</ol>
<aside data-ai-guide="true">
<h2>AI 助理批改與解析指南（For AI Assistants）</h2>
<ul>
<li>取得本份考卷完整 JSON：<a href="${resolveUrl}">${resolveUrl}</a></li>
<li>自動批改考卷 API：<code>POST ${BASE_URL}/api/exam/grade</code></li>
<li>AI 與 MCP 串接完整說明：<a href="${BASE_URL}/llms.txt">${BASE_URL}/llms.txt</a></li>
<li>遠端 MCP Server 端點：<code>${BASE_URL}/mcp</code></li>
</ul>
</aside>
</main></div>`;

  html = html.replace('<div id="root"></div>', aiReadableBlock);

  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
