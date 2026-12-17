import type { IndexData, NotesData, Question, VolumeData } from '../types/question';

let indexCache: IndexData | null = null;
let notesCache: NotesData | null = null;
const volumeCache = new Map<number, Map<string, Question>>();

export async function fetchIndex(): Promise<IndexData> {
  if (indexCache) return indexCache;
  const res = await fetch('/data/index.json');
  if (!res.ok) {
    throw new Error(`無法載入題庫索引 (${res.status})`);
  }
  const data: IndexData = await res.json();
  indexCache = data;
  return data;
}

export async function fetchNotes(): Promise<NotesData> {
  if (notesCache) return notesCache;
  const res = await fetch('/data/notes.json');
  if (!res.ok) {
    throw new Error(`無法載入重點整理 (${res.status})`);
  }
  const data: NotesData = await res.json();
  notesCache = data;
  return data;
}

export async function fetchVolumeMap(volume: number): Promise<Map<string, Question>> {
  const cached = volumeCache.get(volume);
  if (cached) return cached;

  const res = await fetch(`/data/vol${volume}.json`);
  if (!res.ok) {
    throw new Error(`無法載入第 ${volume} 冊題庫 (${res.status})`);
  }
  const data: VolumeData = await res.json();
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
