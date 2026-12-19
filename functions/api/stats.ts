import { handleOptions, jsonResponse, type PagesContext } from '../_lib/qumen';

interface StatsRow {
  key: string;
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
        { totalSolved: 0, totalCorrect: 0, totalWrong: 0, updatedAt: 0, available: false },
        200,
        { 'Cache-Control': 'no-store' }
      );
    }

    const res = await db
      .prepare(
        `SELECT key, value, updated_at FROM global_stats WHERE key IN ('total_solved', 'total_correct', 'total_wrong')`
      )
      .all<StatsRow>();

    let totalSolved = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let updatedAt = 0;

    for (const row of res.results ?? []) {
      const val = Number(row.value ?? 0);
      const ts = Number(row.updated_at ?? 0);
      if (ts > updatedAt) updatedAt = ts;
      if (row.key === 'total_solved') totalSolved = val;
      else if (row.key === 'total_correct') totalCorrect = val;
      else if (row.key === 'total_wrong') totalWrong = val;
    }

    return jsonResponse(
      { totalSolved, totalCorrect, totalWrong, updatedAt, available: true },
      200,
      { 'Cache-Control': 'public, max-age=15, stale-while-revalidate=30' }
    );
  } catch (err) {
    return jsonResponse(
      {
        totalSolved: 0,
        totalCorrect: 0,
        totalWrong: 0,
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
        { totalSolved: 0, totalCorrect: 0, totalWrong: 0, updatedAt: 0, added: 0, available: false },
        200,
        { 'Cache-Control': 'no-store' }
      );
    }

    let body: { count?: unknown; correctCount?: unknown; wrongCount?: unknown } = {};
    try {
      body = (await ctx.request.json()) as {
        count?: unknown;
        correctCount?: unknown;
        wrongCount?: unknown;
      };
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400);
    }

    const rawCount = Number(body.count);
    if (!Number.isInteger(rawCount) || rawCount <= 0) {
      return jsonResponse({ error: 'count must be a positive integer' }, 400);
    }
    const count = Math.min(100, Math.max(1, rawCount));

    const rawCorrect = Number(body.correctCount ?? 0);
    const rawWrong = Number(body.wrongCount ?? 0);
    const correctCount =
      Number.isInteger(rawCorrect) && rawCorrect > 0 ? Math.min(count, rawCorrect) : 0;
    const wrongCount =
      Number.isInteger(rawWrong) && rawWrong > 0
        ? Math.min(count - correctCount, rawWrong)
        : 0;

    const now = Date.now();
    const upsertSql = `INSERT INTO global_stats (key, value, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = value + excluded.value, updated_at = excluded.updated_at`;

    await db.prepare(upsertSql).bind('total_solved', count, now).run();
    if (correctCount > 0) {
      await db.prepare(upsertSql).bind('total_correct', correctCount, now).run();
    }
    if (wrongCount > 0) {
      await db.prepare(upsertSql).bind('total_wrong', wrongCount, now).run();
    }

    const res = await db
      .prepare(
        `SELECT key, value, updated_at FROM global_stats WHERE key IN ('total_solved', 'total_correct', 'total_wrong')`
      )
      .all<StatsRow>();

    let totalSolved = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    for (const row of res.results ?? []) {
      if (row.key === 'total_solved') totalSolved = Number(row.value ?? 0);
      else if (row.key === 'total_correct') totalCorrect = Number(row.value ?? 0);
      else if (row.key === 'total_wrong') totalWrong = Number(row.value ?? 0);
    }

    return jsonResponse(
      {
        totalSolved,
        totalCorrect,
        totalWrong,
        updatedAt: now,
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
