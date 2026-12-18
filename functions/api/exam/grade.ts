import {
  gradeExamData,
  handleOptions,
  jsonResponse,
  type ExamVersion,
  type PagesContext,
} from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestPost(ctx: PagesContext) {
  try {
    const body = (await ctx.request.json()) as {
      items?: Array<{
        questionId: string;
        version?: ExamVersion;
        userChoice?: string[];
        userBlanks?: string[];
      }>;
    };

    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return jsonResponse({ error: 'Request body must include non-empty items array' }, 400);
    }

    const result = await gradeExamData(ctx, body.items.slice(0, 50));
    return jsonResponse(result);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Invalid JSON body' }, 400);
  }
}
