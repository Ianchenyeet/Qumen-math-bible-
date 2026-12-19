import { handleOptions, jsonResponse, type PagesContext } from '../_lib/qumen';

interface StatsRow {
  value: number;
  updated_at: number;
}

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const db = ctx.env.DB;
    if (!db) {
      return jsonResponse(
        { totalSolved: 0, updatedAt: 0, available: false },
        200,
        { 'Cache-Control': 'no-store' }
      );
    }

    const row = await db
      .prepare(`SELECT value, updated_at FROM global_stats WHERE key = 'total_solved'`)
      .first<StatsRow>();

    return jsonResponse(
      {
        totalSolved: Number(row?.value ?? 0),
        updatedAt: Number(row?.updated_at ?? 0),
        available: true,
      },
      200,
      { 'Cache-Control': 'public, max-age=15, stale-while-revalidate=30' }
    );
  } catch (err) {
    return jsonResponse(
      {
        totalSolved: 0,
        updatedAt: 0,
        available: false,
        error: err instanceof Error ? err.message : 'Internal error',
      },
      500
    );
  }
}

export async function onRequestPost(ctx: PagesContext) {
  try {
    const db = ctx.env.DB;
    if (!db) {
      return jsonResponse(
        { totalSolved: 0, updatedAt: 0, added: 0, available: false },
        200,
        { 'Cache-Control': 'no-store' }
      );
    }

    let body: { count?: unknown; source?: unknown } = {};
    try {
      body = (await ctx.request.json()) as { count?: unknown; source?: unknown };
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400);
    }

    const rawCount = Number(body.count);
    if (!Number.isInteger(rawCount) || rawCount <= 0) {
      return jsonResponse({ error: 'count must be a positive integer' }, 400);
    }
    const count = Math.min(100, Math.max(1, rawCount));
    const now = Date.now();

    await db
      .prepare(
        `INSERT INTO global_stats (key, value, updated_at) VALUES ('total_solved', ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = value + excluded.value, updated_at = excluded.updated_at`
      )
      .bind(count, now)
      .run();

    const row = await db
      .prepare(`SELECT value, updated_at FROM global_stats WHERE key = 'total_solved'`)
      .first<StatsRow>();

    return jsonResponse(
      {
        totalSolved: Number(row?.value ?? count),
        updatedAt: Number(row?.updated_at ?? now),
        added: count,
        available: true,
      },
      200,
      { 'Cache-Control': 'no-store' }
    );
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Internal error' },
      500
    );
  }
}
