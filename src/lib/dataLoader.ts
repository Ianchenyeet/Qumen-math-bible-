import type { IndexData, NotesData, Question, VolumeData } from '../types/question';

export const DATA_VERSION = '6';
export const OFFLINE_CACHE_NAME = 'qumen-math-v3';

const OFFLINE_DATA_URLS = [
  `/data/index.json?v=${DATA_VERSION}`,
  `/data/vol1.json?v=${DATA_VERSION}`,
  `/data/vol2.json?v=${DATA_VERSION}`,
  `/data/vol3.json?v=${DATA_VERSION}`,
  `/data/notes.json?v=${DATA_VERSION}`,
] as const;

let indexCache: IndexData | null = null;
let notesCache: NotesData | null = null;
const volumeCache = new Map<number, Map<string, Question>>();
const singleQuestionCache = new Map<string, Question>();
const inFlight = new Map<string, Promise<unknown>>();

const RETRY_DELAYS_MS = [600, 1500];

function dedupe<T>(key: string, factory: () => Promise<T>): Promise<T> {
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const promise = factory().finally(() => {
    inFlight.delete(key);
  });
  inFlight.set(key, promise);
  return promise;
}

async function fetchJsonWithRetry<T>(
  url: string,
  retries = 2,
  timeoutMs = 15000
): Promise<T> {
  let lastErr: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetch(url, { signal: controller.signal });
      window.clearTimeout(timer);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return (await res.json()) as T;
    } catch (err) {
      window.clearTimeout(timer);
      lastErr = err;
      if (attempt < retries) {
        const delay = RETRY_DELAYS_MS[attempt] ?? 1500;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('網路請求失敗，請稍後重試');
}

export function hasFullIndexCache(): boolean {
  return indexCache !== null;
}

export async function fetchIndexFirst(): Promise<IndexData> {
  if (indexCache) return indexCache;
  return dedupe('index-first', async () => {
    if (indexCache) return indexCache;
    return await fetchJsonWithRetry<IndexData>(`/data/index-first.json?v=${DATA_VERSION}`, 1, 10000);
  });
}

export async function fetchIndex(): Promise<IndexData> {
  if (indexCache) return indexCache;
  return dedupe('index', async () => {
    if (indexCache) return indexCache;
    const data = await fetchJsonWithRetry<IndexData>(`/data/index.json?v=${DATA_VERSION}`);
    indexCache = data;
    return data;
  });
}

export async function fetchNotes(): Promise<NotesData> {
  if (notesCache) return notesCache;
  return dedupe('notes', async () => {
    if (notesCache) return notesCache;
    const data = await fetchJsonWithRetry<NotesData>(`/data/notes.json?v=${DATA_VERSION}`);
    notesCache = data;
    return data;
  });
}

export async function fetchVolumeMap(volume: number): Promise<Map<string, Question>> {
  const cached = volumeCache.get(volume);
  if (cached) return cached;

  return dedupe(`vol:${volume}`, async () => {
    const again = volumeCache.get(volume);
    if (again) return again;

    const data = await fetchJsonWithRetry<VolumeData>(`/data/vol${volume}.json?v=${DATA_VERSION}`);
    const map = new Map<string, Question>();
    for (const q of data.questions) {
      map.set(q.id, q);
      singleQuestionCache.set(q.id, q);
    }
    volumeCache.set(volume, map);
    return map;
  });
}

export function inferVolumeFromId(id: string): number | null {
  const m = id.match(/^V(\d+)-/i);
  if (m) return Number.parseInt(m[1], 10);
  return null;
}

export async function fetchQuestionById(id: string, knownVolume?: number): Promise<Question | null> {
  const cachedSingle = singleQuestionCache.get(id);
  if (cachedSingle) return cachedSingle;

  const vol = knownVolume ?? inferVolumeFromId(id);
  if (vol) {
    const loadedMap = volumeCache.get(vol);
    const foundInLoaded = loadedMap?.get(id);
    if (foundInLoaded) {
      singleQuestionCache.set(id, foundInLoaded);
      return foundInLoaded;
    }
  }
  for (const map of volumeCache.values()) {
    const found = map.get(id);
    if (found) {
      singleQuestionCache.set(id, found);
      return found;
    }
  }

  return dedupe(`q:${id}`, async () => {
    const again = singleQuestionCache.get(id);
    if (again) return again;

    // 1. Try lightweight Edge API (~3 KB instead of ~1.1 MB volume JSON)
    try {
      const data = await fetchJsonWithRetry<{ question?: Question }>(
        `/api/questions/${encodeURIComponent(id)}`,
        1,
        6000
      );
      if (data?.question?.id) {
        singleQuestionCache.set(data.question.id, data.question);
        singleQuestionCache.set(id, data.question);
        return data.question;
      }
    } catch {
      // Fallback to volume JSON (e.g., local vite dev without Pages Functions or offline)
    }

    // 2. Fallback to volume JSON
    if (vol) {
      const map = await fetchVolumeMap(vol);
      const found = map.get(id);
      if (found) {
        singleQuestionCache.set(id, found);
        return found;
      }
    }

    for (const v of [1, 2, 3]) {
      const map = await fetchVolumeMap(v);
      const found = map.get(id);
      if (found) {
        singleQuestionCache.set(id, found);
        return found;
      }
    }
    return null;
  });
}

export async function checkOfflineCacheStatus(): Promise<{
  cachedCount: number;
  total: number;
  isComplete: boolean;
}> {
  const total = OFFLINE_DATA_URLS.length;
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { cachedCount: 0, total, isComplete: false };
  }
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    let cachedCount = 0;
    for (const url of OFFLINE_DATA_URLS) {
      const match = await cache.match(url);
      if (match) cachedCount++;
    }
    return { cachedCount, total, isComplete: cachedCount === total };
  } catch {
    return { cachedCount: 0, total, isComplete: false };
  }
}

export async function downloadAllOfflineData(
  onProgress?: (done: number, total: number) => void
): Promise<{ cachedCount: number; total: number }> {
  const total = OFFLINE_DATA_URLS.length;
  const cache =
    typeof window !== 'undefined' && 'caches' in window
      ? await caches.open(OFFLINE_CACHE_NAME)
      : null;

  let done = 0;
  for (const url of OFFLINE_DATA_URLS) {
    const res = await fetch(url, { cache: 'reload' });
    if (!res.ok) {
      throw new Error(`下載失敗（HTTP ${res.status}）：${url}`);
    }
    if (cache) {
      await cache.put(url, res.clone());
    }
    const json = await res.json();
    if (url.includes('/index.json')) {
      indexCache = json as IndexData;
    } else if (url.includes('/notes.json')) {
      notesCache = json as NotesData;
    } else {
      const m = url.match(/\/vol(\d+)\.json/);
      if (m) {
        const volNum = Number.parseInt(m[1], 10);
        const volData = json as VolumeData;
        const map = new Map<string, Question>();
        for (const q of volData.questions) {
          map.set(q.id, q);
          singleQuestionCache.set(q.id, q);
        }
        volumeCache.set(volNum, map);
      }
    }
    done++;
    onProgress?.(done, total);
  }

  return { cachedCount: done, total };
}

export interface GlobalStats {
  totalSolved: number;
  totalCorrect: number;
  totalWrong: number;
  updatedAt: number;
  available: boolean;
}

export async function fetchGlobalStats(): Promise<GlobalStats> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch('/api/stats', { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) {
      return { totalSolved: 0, totalCorrect: 0, totalWrong: 0, updatedAt: 0, available: false };
    }
    const data = (await res.json()) as Partial<GlobalStats>;
    return {
      totalSolved: Number(data.totalSolved ?? 0),
      totalCorrect: Number(data.totalCorrect ?? 0),
      totalWrong: Number(data.totalWrong ?? 0),
      updatedAt: Number(data.updatedAt ?? 0),
      available: Boolean(data.available),
    };
  } catch {
    return { totalSolved: 0, totalCorrect: 0, totalWrong: 0, updatedAt: 0, available: false };
  }
}

export async function recordGlobalSolved(
  count: number,
  source: 'single' | 'exam',
  correctCount = 0,
  wrongCount = 0
): Promise<number | null> {
  const safeCount = Math.min(100, Math.max(0, Math.floor(count)));
  if (safeCount <= 0) return null;
  const safeCorrect = Math.min(safeCount, Math.max(0, Math.floor(correctCount)));
  const safeWrong = Math.min(safeCount - safeCorrect, Math.max(0, Math.floor(wrongCount)));
  try {
    const res = await fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        count: safeCount,
        correctCount: safeCorrect,
        wrongCount: safeWrong,
        source,
      }),
      keepalive: true,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { totalSolved?: number; available?: boolean };
    return data.available && typeof data.totalSolved === 'number' ? data.totalSolved : null;
  } catch {
    return null;
  }
}

export interface HallOfFameEntry {
  rank: number;
  name: string;
  clearedAt: number;
}

export interface HallOfFameResponse {
  entries: HallOfFameEntry[];
  total: number;
  available: boolean;
}

export async function fetchHallOfFame(): Promise<HallOfFameResponse> {
  try {
    const res = await fetch('/api/hall-of-fame', { cache: 'no-store' });
    if (!res.ok) return { entries: [], total: 0, available: false };
    const data = (await res.json()) as Partial<HallOfFameResponse>;
    return {
      entries: Array.isArray(data.entries) ? data.entries : [],
      total: Number(data.total ?? 0),
      available: Boolean(data.available),
    };
  } catch {
    return { entries: [], total: 0, available: false };
  }
}

export async function signHallOfFame(
  clientToken: string,
  name: string
): Promise<{
  ok: boolean;
  alreadySigned?: boolean;
  error?: string;
  entry?: HallOfFameEntry;
  entries?: HallOfFameEntry[];
}> {
  try {
    const res = await fetch('/api/hall-of-fame', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientToken, name }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      alreadySigned?: boolean;
      error?: string;
      entry?: HallOfFameEntry;
      entries?: HallOfFameEntry[];
    };
    return {
      ok: Boolean(data.ok),
      alreadySigned: data.alreadySigned,
      error: data.error,
      entry: data.entry,
      entries: data.entries,
    };
  } catch {
    return { ok: false, error: '網路連線失敗，請稍後再試。' };
  }
}

export interface ScoreLeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  rankTitle: string;
  solvedCount: number;
  accuracyPct: number;
  badges?: string[];
  updatedAt: number;
}

export async function fetchScoreLeaderboard(): Promise<{
  entries: ScoreLeaderboardEntry[];
  total: number;
  available: boolean;
}> {
  try {
    const res = await fetch('/api/leaderboard', { cache: 'no-store' });
    if (!res.ok) return { entries: [], total: 0, available: false };
    const data = (await res.json()) as {
      entries?: ScoreLeaderboardEntry[];
      total?: number;
      available?: boolean;
    };
    return {
      entries: Array.isArray(data.entries) ? data.entries : [],
      total: Number(data.total ?? 0),
      available: Boolean(data.available),
    };
  } catch {
    return { entries: [], total: 0, available: false };
  }
}

export async function submitScoreLeaderboard(payload: {
  clientToken: string;
  name?: string;
  totalAttempts: number;
  score: number;
  rankTitle: string;
  solvedCount: number;
  accuracyPct: number;
  badges?: string[];
}): Promise<{
  ok: boolean;
  registered?: boolean;
  updated?: boolean;
  error?: string;
  entry?: ScoreLeaderboardEntry;
  entries?: ScoreLeaderboardEntry[];
}> {
  try {
    const res = await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      registered?: boolean;
      updated?: boolean;
      error?: string;
      entry?: ScoreLeaderboardEntry;
      entries?: ScoreLeaderboardEntry[];
    };
    return {
      ok: Boolean(data.ok),
      registered: data.registered,
      updated: data.updated,
      error: data.error,
      entry: data.entry,
      entries: data.entries,
    };
  } catch {
    return { ok: false, error: '網路連線失敗，請稍後再試。' };
  }
}
