import type { IndexData, NotesData, Question, VolumeData } from '../types/question';

let indexCache: IndexData | null = null;
let notesCache: NotesData | null = null;
const volumeCache = new Map<number, Map<string, Question>>();

const RETRY_DELAYS_MS = [600, 1500];
const DATA_VERSION = '6';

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

export async function fetchIndex(): Promise<IndexData> {
  if (indexCache) return indexCache;
  const data = await fetchJsonWithRetry<IndexData>(`/data/index.json?v=${DATA_VERSION}`);
  indexCache = data;
  return data;
}

export async function fetchNotes(): Promise<NotesData> {
  if (notesCache) return notesCache;
  const data = await fetchJsonWithRetry<NotesData>(`/data/notes.json?v=${DATA_VERSION}`);
  notesCache = data;
  return data;
}

export async function fetchVolumeMap(volume: number): Promise<Map<string, Question>> {
  const cached = volumeCache.get(volume);
  if (cached) return cached;

  const data = await fetchJsonWithRetry<VolumeData>(`/data/vol${volume}.json?v=${DATA_VERSION}`);
  const map = new Map<string, Question>();
  for (const q of data.questions) {
    map.set(q.id, q);
  }
  volumeCache.set(volume, map);
  return map;
}

export function inferVolumeFromId(id: string): number | null {
  const m = id.match(/^V(\d+)-/i);
  if (m) return Number.parseInt(m[1], 10);
  return null;
}

export async function fetchQuestionById(id: string, knownVolume?: number): Promise<Question | null> {
  const vol = knownVolume ?? inferVolumeFromId(id);
  if (vol) {
    const map = await fetchVolumeMap(vol);
    const found = map.get(id);
    if (found) return found;
  }

  for (const v of [1, 2, 3]) {
    const map = await fetchVolumeMap(v);
    const found = map.get(id);
    if (found) return found;
  }
  return null;
}
