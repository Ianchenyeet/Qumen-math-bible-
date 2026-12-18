import {
  generateExamData,
  handleOptions,
  jsonResponse,
  type PagesContext,
} from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestPost(ctx: PagesContext) {
  try {
    const body = (await ctx.request.json().catch(() => ({}))) as {
      volumes?: number[];
      chapters?: string[];
      types?: string[];
      count?: number;
      includeVariants?: boolean;
      includeAnswers?: boolean;
    };

    const result = await generateExamData(ctx, body);
    return jsonResponse(result);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Invalid request' }, 400);
  }
}
