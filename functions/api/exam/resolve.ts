import {
  BASE_URL,
  handleOptions,
  jsonResponse,
  resolveExamItems,
  type PagesContext,
} from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const url = new URL(ctx.request.url);
    const itemsParam = url.searchParams.get('items') ?? '';
    if (!itemsParam.trim()) {
      return jsonResponse({ error: 'Missing ?items=V1-001:original,... query parameter' }, 400);
    }

    const items = await resolveExamItems(ctx, itemsParam);
    return jsonResponse({
      count: items.length,
      items,
      gradeEndpoint: `${BASE_URL}/api/exam/grade`,
      aiGuide: `${BASE_URL}/llms.txt`,
    });
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Internal error' }, 500);
  }
}
