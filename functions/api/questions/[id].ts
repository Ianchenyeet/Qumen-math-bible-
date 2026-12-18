import {
  BASE_URL,
  findQuestionById,
  handleOptions,
  jsonResponse,
  resolveSection,
  type ExamVersion,
  type PagesContext,
} from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const id = decodeURIComponent(ctx.params.id ?? '');
    if (!id) return jsonResponse({ error: 'Missing question id' }, 400);

    const question = await findQuestionById(ctx, id);
    if (!question) return jsonResponse({ error: `Question ${id} not found` }, 404);

    const url = new URL(ctx.request.url);
    const verParam = url.searchParams.get('version');
    const version: ExamVersion | null =
      verParam === 'original' || verParam === 'A' || verParam === 'B' ? verParam : null;

    return jsonResponse({
      question,
      ...(version ? { selectedVersion: version, section: resolveSection(question, version) } : {}),
      webUrl: `${BASE_URL}/q/${encodeURIComponent(question.id)}`,
      aiGuide: `${BASE_URL}/llms.txt`,
      mcpEndpoint: `${BASE_URL}/mcp`,
    });
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Internal error' }, 500);
  }
}
