import { handleOptions, jsonResponse, type PagesContext } from '../_lib/qumen';

interface LeaderboardRow {
  id: number;
  name: string;
  score: number;
  rank_title: string;
  solved_count: number;
  accuracy_pct: number;
  badges?: string;
  updated_at: number;
}

function parseBadges(raw?: string | null): string[] {
  if (!raw || typeof raw !== 'string') return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
}

function sanitizeBadges(raw: unknown): string {
  if (!Array.isArray(raw)) return '';
  return raw
    .filter((s): s is string => typeof s === 'string')
    .map((s) => s.replace(/[,\x00-\x1f\x7f]/g, '').trim().slice(0, 4))
    .filter(Boolean)
    .slice(0, 3)
    .join(',');
}

function mapRows(rows: LeaderboardRow[]) {
  return rows.map((r, i) => ({
    rank: i + 1,
    name: r.name,
    score: Number(r.score ?? 0),
    rankTitle: r.rank_title,
    solvedCount: Number(r.solved_count ?? 0),
    accuracyPct: Number(r.accuracy_pct ?? 0),
    badges: parseBadges(r.badges),
    updatedAt: Number(r.updated_at ?? 0),
  }));
}

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet(ctx: PagesContext) {
  try {
    const db = ctx.env.DB;
    if (!db) {
      return jsonResponse({ entries: [], total: 0, available: false }, 200, {
        'Cache-Control': 'no-store',
      });
    }

    const res = await db
      .prepare(
        `SELECT id, name, score, rank_title, solved_count, accuracy_pct, badges, updated_at
         FROM score_leaderboard
         ORDER BY score DESC, updated_at ASC
         LIMIT 100`
      )
      .all<LeaderboardRow>();

    const entries = mapRows(res.results ?? []);
    return jsonResponse(
      { entries, total: entries.length, available: true },
      200,
      { 'Cache-Control': 'no-store' }
    );
  } catch (err) {
    return jsonResponse(
      {
        entries: [],
        total: 0,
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
      return jsonResponse({ ok: false, available: false, error: 'Database unavailable' }, 503);
    }

    let body: {
      clientToken?: unknown;
      name?: unknown;
      totalAttempts?: unknown;
      score?: unknown;
      rankTitle?: unknown;
      solvedCount?: unknown;
      accuracyPct?: unknown;
      badges?: unknown;
    } = {};
    try {
      body = (await ctx.request.json()) as typeof body;
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const clientToken = typeof body.clientToken === 'string' ? body.clientToken.trim() : '';
    if (clientToken.length < 8 || clientToken.length > 64) {
      return jsonResponse({ ok: false, error: 'Invalid clientToken' }, 400);
    }

    const totalAttempts = Number(body.totalAttempts ?? 0);
    if (!Number.isInteger(totalAttempts) || totalAttempts < 1) {
      return jsonResponse(
        { ok: false, error: '至少須完成 1 題系統自動判題作答，才能登錄排行榜。' },
        400
      );
    }

    const rawScore = Number(body.score);
    const score = Number.isFinite(rawScore) ? Math.min(50000, Math.max(0, Math.round(rawScore))) : 0;
    const rawSolved = Number(body.solvedCount ?? 0);
    const solvedCount = Number.isFinite(rawSolved)
      ? Math.min(5000, Math.max(0, Math.round(rawSolved)))
      : 0;
    const rawAcc = Number(body.accuracyPct ?? 0);
    const accuracyPct = Number.isFinite(rawAcc)
      ? Math.min(100, Math.max(0, Math.round(rawAcc)))
      : 0;
    const rankTitle =
      typeof body.rankTitle === 'string'
        ? body.rankTitle.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, 24) || '初入江湖'
        : '初入江湖';
    const badgesStr = sanitizeBadges(body.badges);

    const existing = await db
      .prepare(
        `SELECT id, name, score, rank_title, solved_count, accuracy_pct, updated_at
         FROM score_leaderboard WHERE client_token = ?`
      )
      .bind(clientToken)
      .first<LeaderboardRow>();

    const now = Date.now();
    let registered = false;
    let updated = false;

    if (!existing) {
      const rawName = typeof body.name === 'string' ? body.name : '';
      const name = rawName.replace(/[\x00-\x1f\x7f]/g, '').trim();
      if (name.length < 1 || name.length > 24) {
        return jsonResponse({ ok: false, error: '名號長度須介於 1 至 24 字之間' }, 400);
      }
      await db
        .prepare(
          `INSERT INTO score_leaderboard (client_token, name, score, rank_title, solved_count, accuracy_pct, badges, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(clientToken, name, score, rankTitle, solvedCount, accuracyPct, badgesStr, now)
        .run();
      registered = true;
    } else {
      await db
        .prepare(
          `UPDATE score_leaderboard
           SET score = ?, rank_title = ?, solved_count = ?, accuracy_pct = ?, badges = ?, updated_at = ?
           WHERE client_token = ?`
        )
        .bind(score, rankTitle, solvedCount, accuracyPct, badgesStr, now, clientToken)
        .run();
      updated = true;
    }

    const listRes = await db
      .prepare(
        `SELECT id, name, score, rank_title, solved_count, accuracy_pct, badges, updated_at
         FROM score_leaderboard
         ORDER BY score DESC, updated_at ASC
         LIMIT 100`
      )
      .all<LeaderboardRow>();

    const rows = listRes.results ?? [];
    const entries = mapRows(rows);
    const mine = await db
      .prepare(
        `SELECT id, name, score, rank_title, solved_count, accuracy_pct, updated_at
         FROM score_leaderboard WHERE client_token = ?`
      )
      .bind(clientToken)
      .first<LeaderboardRow>();

    const myRank = mine ? rows.findIndex((r) => r.id === mine.id) + 1 : 0;

    return jsonResponse(
      {
        ok: true,
        registered,
        updated,
        entry: mine
          ? {
              rank: myRank || entries.length,
              name: mine.name,
              score: Number(mine.score),
              rankTitle: mine.rank_title,
              solvedCount: Number(mine.solved_count),
              accuracyPct: Number(mine.accuracy_pct),
              badges: parseBadges(mine.badges),
              updatedAt: Number(mine.updated_at),
            }
          : null,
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
