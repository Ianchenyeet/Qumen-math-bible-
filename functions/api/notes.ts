import {
  BASE_URL,
  handleOptions,
  jsonResponse,
  searchNotesData,
  type PagesContext,
} from '../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const url = new URL(ctx.request.url);
    const q = url.searchParams.get('q') ?? undefined;
    const chapter = url.searchParams.get('chapter') ?? undefined;
    const diagRaw = url.searchParams.get('hasDiagram');
    const limitRaw = url.searchParams.get('limit');

    const result = await searchNotesData(ctx, {
      q,
      chapter,
      hasDiagram: diagRaw === 'true' ? true : diagRaw === 'false' ? false : undefined,
      limit: limitRaw ? Number.parseInt(limitRaw, 10) : 20,
    });

    return jsonResponse({
      ...result,
      aiGuide: `${BASE_URL}/llms.txt`,
    });
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Internal error' }, 500);
  }
}
