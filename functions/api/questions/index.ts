import {
  BASE_URL,
  handleOptions,
  jsonResponse,
  searchQuestions,
  type PagesContext,
} from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const url = new URL(ctx.request.url);
    const q = url.searchParams.get('q') ?? undefined;
    const chapter = url.searchParams.get('chapter') ?? undefined;
    const type = url.searchParams.get('type') ?? undefined;
    const volRaw = url.searchParams.get('volume');
    const diffRaw = url.searchParams.get('difficulty');
    const limitRaw = url.searchParams.get('limit');
    const offsetRaw = url.searchParams.get('offset');

    const result = await searchQuestions(ctx, {
      q,
      chapter,
      type,
      volume: volRaw ? Number.parseInt(volRaw, 10) : undefined,
      difficulty: diffRaw ? Number.parseInt(diffRaw, 10) : undefined,
      limit: limitRaw ? Number.parseInt(limitRaw, 10) : 20,
      offset: offsetRaw ? Number.parseInt(offsetRaw, 10) : 0,
    });

    return jsonResponse({
      ...result,
      aiGuide: `${BASE_URL}/llms.txt`,
      mcpEndpoint: `${BASE_URL}/mcp`,
    });
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Internal error' }, 500);
  }
}
