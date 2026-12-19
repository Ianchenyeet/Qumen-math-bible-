import { handleOptions, jsonResponse, type PagesContext } from '../_lib/qumen';

interface HallRow {
  id: number;
  name: string;
  cleared_at: number;
}

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const url = new URL(ctx.request.url);
    if (url.searchParams.get('cleared') !== '5') {
      return jsonResponse({ error: '僅限五絕全破者查閱華山英雄榜' }, 403);
    }

    const db = ctx.env.DB;
    if (!db) {
      return jsonResponse({ entries: [], total: 0, available: false }, 200, {
        'Cache-Control': 'no-store',
      });
    }

    const res = await db
      .prepare(`SELECT id, name, cleared_at FROM boss_hall_of_fame ORDER BY id ASC LIMIT 200`)
      .all<HallRow>();

    const rows = res.results ?? [];
    const entries = rows.map((row, idx) => ({
      rank: idx + 1,
      name: row.name,
      clearedAt: Number(row.cleared_at),
    }));

    return jsonResponse(
      { entries, total: entries.length, available: true },
      200,
      { 'Cache-Control': 'no-store' }
    );
  } catch (err) {
    return jsonResponse(
      { entries: [], total: 0, available: false, error: err instanceof Error ? err.message : 'Internal error' },
      500
    );
  }
}

export async function onRequestPost(ctx: PagesContext) {
  try {
    const db = ctx.env.DB;
    if (!db) {
      return jsonResponse({ ok: false, available: false, error: 'Database unavailable' }, 503);
    }

    let body: { clientToken?: unknown; name?: unknown } = {};
    try {
      body = (await ctx.request.json()) as { clientToken?: unknown; name?: unknown };
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const clientToken = typeof body.clientToken === 'string' ? body.clientToken.trim() : '';
    const rawName = typeof body.name === 'string' ? body.name : '';
    const name = rawName.replace(/[\x00-\x1f\x7f]/g, '').trim();

    if (clientToken.length < 8 || clientToken.length > 64) {
      return jsonResponse({ ok: false, error: 'Invalid clientToken' }, 400);
    }
    if (name.length < 1 || name.length > 24) {
      return jsonResponse({ ok: false, error: '名號長度須介於 1 至 24 字之間' }, 400);
    }

    const existing = await db
      .prepare(`SELECT id, name, cleared_at FROM boss_hall_of_fame WHERE client_token = ?`)
      .bind(clientToken)
      .first<HallRow>();

    if (existing) {
      const cntRow = await db
        .prepare(`SELECT COUNT(*) AS cnt FROM boss_hall_of_fame WHERE id <= ?`)
        .bind(existing.id)
        .first<{ cnt: number }>();
      return jsonResponse(
        {
          ok: false,
          alreadySigned: true,
          error: '此本機紀錄已於華山英雄榜留名，每個本機檔案限簽一次。',
          entry: {
            rank: Number(cntRow?.cnt ?? 1),
            name: existing.name,
            clearedAt: Number(existing.cleared_at),
          },
          available: true,
        },
        409
      );
    }

    const now = Date.now();
    await db
      .prepare(`INSERT INTO boss_hall_of_fame (client_token, name, cleared_at) VALUES (?, ?, ?)`)
      .bind(clientToken, name, now)
      .run();

    const inserted = await db
      .prepare(`SELECT id, name, cleared_at FROM boss_hall_of_fame WHERE client_token = ?`)
      .bind(clientToken)
      .first<HallRow>();

    const listRes = await db
      .prepare(`SELECT id, name, cleared_at FROM boss_hall_of_fame ORDER BY id ASC LIMIT 200`)
      .all<HallRow>();

    const rows = listRes.results ?? [];
    const entries = rows.map((row, idx) => ({
      rank: idx + 1,
      name: row.name,
      clearedAt: Number(row.cleared_at),
    }));

    const rank =
      inserted
        ? rows.findIndex((r) => r.id === inserted.id) + 1 || entries.length
        : entries.length;

    return jsonResponse(
      {
        ok: true,
        entry: {
          rank,
          name: inserted?.name ?? name,
          clearedAt: Number(inserted?.cleared_at ?? now),
        },
        entries,
        available: true,
      },
      200,
      { 'Cache-Control': 'no-store' }
    );
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : 'Internal error' },
      500
    );
  }
}
