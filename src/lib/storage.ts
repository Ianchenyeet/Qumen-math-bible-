import type {
  NotesProgressMap,
  NoteStatus,
  QuestionStatus,
  Theme,
  UserProgressMap,
} from '../types/question';

const THEME_KEY = 'qumen_theme';
const PROGRESS_KEY = 'qumen_progress_v1';
const NOTES_PROGRESS_KEY = 'qumen_notes_progress_v1';

export function getSavedTheme(): Theme {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function applyTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function loadProgress(): UserProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as UserProgressMap;
    }
  } catch {
    // ignore
  }
  return {};
}

export function saveProgress(progress: UserProgressMap): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function loadNotesProgress(): NotesProgressMap {
  try {
    const raw = localStorage.getItem(NOTES_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as NotesProgressMap;
    }
  } catch {
    // ignore
  }
  return {};
}

export function saveNotesProgress(progress: NotesProgressMap): void {
  try {
    localStorage.setItem(NOTES_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export interface ImportedBackup {
  progress: UserProgressMap;
  notesProgress: NotesProgressMap;
}

export function validateImportedProgress(data: unknown): ImportedBackup | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;

  const obj = data as Record<string, unknown>;
  const source =
    'progress' in obj && typeof obj.progress === 'object'
      ? (obj.progress as Record<string, unknown>)
      : obj;

  if (!source || typeof source !== 'object' || Array.isArray(source)) return null;

  const cleaned: UserProgressMap = {};
  for (const [key, val] of Object.entries(source)) {
    if (!/^V\d+-\d+[a-zA-Z]*$/i.test(key)) continue;
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const item = val as Record<string, unknown>;
    const status: QuestionStatus = {};
    if (item.mastered === true) status.mastered = true;
    if (item.wrong === true) status.wrong = true;
    if (item.bookmarked === true) status.bookmarked = true;
    if (typeof item.updatedAt === 'number') status.updatedAt = item.updatedAt;
    if (status.mastered || status.wrong || status.bookmarked) {
      cleaned[key] = status;
    }
  }

  const cleanedNotes: NotesProgressMap = {};
  const notesSource =
    'notesProgress' in obj &&
    obj.notesProgress &&
    typeof obj.notesProgress === 'object' &&
    !Array.isArray(obj.notesProgress)
      ? (obj.notesProgress as Record<string, unknown>)
      : {};

  for (const [key, val] of Object.entries(notesSource)) {
    if (!/^N-\d+$/i.test(key)) continue;
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const item = val as Record<string, unknown>;
    const status: NoteStatus = {};
    if (item.read === true) status.read = true;
    if (item.bookmarked === true) status.bookmarked = true;
    if (typeof item.updatedAt === 'number') status.updatedAt = item.updatedAt;
    if (status.read || status.bookmarked) {
      cleanedNotes[key] = status;
    }
  }

  return { progress: cleaned, notesProgress: cleanedNotes };
}

export function exportProgressJson(
  progress: UserProgressMap,
  notesProgress: NotesProgressMap = {}
): void {
  const payload = {
    app: 'qumen-math',
    version: 2,
    exportedAt: new Date().toISOString(),
    progress,
    notesProgress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const dateStr = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `qumen-math-backup-${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
