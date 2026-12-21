import type {
  ExamRecord,
  NotesProgressMap,
  NoteStatus,
  QuestionStatus,
  Theme,
  UserProgressMap,
} from '../types/question';
import type { CultivationData } from './wuxia';
import { emptyRewardsData, type RewardsData, type SpecialTheme } from './rewards';

const THEME_KEY = 'qumen_theme';
const PROGRESS_KEY = 'qumen_progress_v1';
const NOTES_PROGRESS_KEY = 'qumen_notes_progress_v1';
const EXAM_HISTORY_KEY = 'qumen_exam_history_v1';
const BOSS_PROGRESS_KEY = 'qumen_boss_progress_v1';
const BOSS_CLIENT_TOKEN_KEY = 'qumen_boss_client_token';
const BOSS_SIGNATURE_KEY = 'qumen_boss_signature_v1';
const CULTIVATION_KEY = 'qumen_cultivation_v1';
const SCORE_LB_PROFILE_KEY = 'qumen_score_lb_profile_v1';
const GOLD_THEME_KEY = 'qumen_gold_theme';
const SPECIAL_THEME_KEY = 'qumen_special_theme_v1';
const REWARDS_KEY = 'qumen_rewards_v1';
const LOW_DATA_KEY = 'qumen_low_data';
const MAX_EXAM_HISTORY = 30;

export interface LeaderboardProfile {
  clientToken: string;
  name: string;
  registeredAt: number;
}

export function emptyCultivationData(): CultivationData {
  return { totalAttempts: 0, totalCorrectWeighted: 0, items: {} };
}

export function loadCultivation(): CultivationData {
  try {
    const raw = localStorage.getItem(CULTIVATION_KEY);
    if (!raw) return emptyCultivationData();
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.totalAttempts === 'number' &&
      typeof parsed.totalCorrectWeighted === 'number' &&
      parsed.items &&
      typeof parsed.items === 'object'
    ) {
      return parsed as CultivationData;
    }
  } catch {
    // ignore
  }
  return emptyCultivationData();
}

export function saveCultivation(data: CultivationData): void {
  try {
    localStorage.setItem(CULTIVATION_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function loadLeaderboardProfile(): LeaderboardProfile | null {
  try {
    const raw = localStorage.getItem(SCORE_LB_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.clientToken === 'string' &&
      typeof parsed.name === 'string' &&
      typeof parsed.registeredAt === 'number'
    ) {
      return parsed as LeaderboardProfile;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveLeaderboardProfile(profile: LeaderboardProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(SCORE_LB_PROFILE_KEY);
    } else {
      localStorage.setItem(SCORE_LB_PROFILE_KEY, JSON.stringify(profile));
      localStorage.setItem(BOSS_CLIENT_TOKEN_KEY, profile.clientToken);
    }
  } catch {
    // ignore
  }
}

export type BossProgressMap = Record<string, { solvedAt: number }>;

export interface BossSignatureRecord {
  clientToken: string;
  name: string;
  rank: number;
  clearedAt: number;
}

export function getOrCreateBossClientToken(): string {
  try {
    const existing = localStorage.getItem(BOSS_CLIENT_TOKEN_KEY);
    if (existing && existing.length >= 8) return existing;
    const token =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `qm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem(BOSS_CLIENT_TOKEN_KEY, token);
    return token;
  } catch {
    return `qm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

export function loadBossSignature(): BossSignatureRecord | null {
  try {
    const raw = localStorage.getItem(BOSS_SIGNATURE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.clientToken === 'string' &&
      typeof parsed.name === 'string' &&
      typeof parsed.rank === 'number' &&
      typeof parsed.clearedAt === 'number'
    ) {
      return parsed as BossSignatureRecord;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveBossSignature(sig: BossSignatureRecord | null): void {
  try {
    if (!sig) {
      localStorage.removeItem(BOSS_SIGNATURE_KEY);
    } else {
      localStorage.setItem(BOSS_SIGNATURE_KEY, JSON.stringify(sig));
      localStorage.setItem(BOSS_CLIENT_TOKEN_KEY, sig.clientToken);
    }
  } catch {
    // ignore
  }
}

export function loadBossProgress(): BossProgressMap {
  try {
    const raw = localStorage.getItem(BOSS_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as BossProgressMap;
    }
  } catch {
    // ignore
  }
  return {};
}

export function saveBossProgress(map: BossProgressMap): void {
  try {
    localStorage.setItem(BOSS_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getSavedGoldTheme(): boolean {
  try {
    return localStorage.getItem(GOLD_THEME_KEY) === 'true';
  } catch {
    return false;
  }
}

export function applyGoldTheme(enabled: boolean): void {
  try {
    localStorage.setItem(GOLD_THEME_KEY, String(enabled));
  } catch {
    // ignore
  }
  const root = document.documentElement;
  if (enabled) {
    root.classList.add('gold-theme');
  } else {
    root.classList.remove('gold-theme');
  }
}

const VALID_SPECIAL_THEMES: SpecialTheme[] = ['none', 'gold', 'bamboo', 'porcelain', 'crimson'];

export function getSavedSpecialTheme(): SpecialTheme {
  try {
    const raw = localStorage.getItem(SPECIAL_THEME_KEY) as SpecialTheme | null;
    if (raw && VALID_SPECIAL_THEMES.includes(raw)) return raw;
    if (localStorage.getItem(GOLD_THEME_KEY) === 'true') return 'gold';
  } catch {
    // ignore
  }
  return 'none';
}

export function applySpecialTheme(theme: SpecialTheme, persist = true): void {
  if (persist) {
    try {
      localStorage.setItem(SPECIAL_THEME_KEY, theme);
      localStorage.setItem(GOLD_THEME_KEY, String(theme === 'gold'));
    } catch {
      // ignore
    }
  }
  const root = document.documentElement;
  root.classList.remove('gold-theme', 'theme-bamboo', 'theme-porcelain', 'theme-crimson');
  if (theme === 'gold') root.classList.add('gold-theme');
  else if (theme === 'bamboo') root.classList.add('theme-bamboo');
  else if (theme === 'porcelain') root.classList.add('theme-porcelain');
  else if (theme === 'crimson') root.classList.add('theme-crimson');
}

export function loadRewardsData(): RewardsData {
  try {
    const raw = localStorage.getItem(REWARDS_KEY);
    if (!raw) return emptyRewardsData();
    const parsed = JSON.parse(raw) as Partial<RewardsData>;
    if (!parsed || typeof parsed !== 'object') return emptyRewardsData();
    return {
      activeDays: Array.isArray(parsed.activeDays)
        ? parsed.activeDays.filter((s): s is string => typeof s === 'string')
        : [],
      dailyBountySolvedDates: Array.isArray(parsed.dailyBountySolvedDates)
        ? parsed.dailyBountySolvedDates.filter((s): s is string => typeof s === 'string')
        : [],
      speedRunBest:
        parsed.speedRunBest && typeof parsed.speedRunBest === 'object'
          ? {
              bestScore: Number(parsed.speedRunBest.bestScore ?? 0) || 0,
              bestCombo: Number(parsed.speedRunBest.bestCombo ?? 0) || 0,
              runsCount: Number(parsed.speedRunBest.runsCount ?? 0) || 0,
            }
          : { bestScore: 0, bestCombo: 0, runsCount: 0 },
    };
  } catch {
    return emptyRewardsData();
  }
}

export function saveRewardsData(data: RewardsData): void {
  try {
    localStorage.setItem(REWARDS_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function hasExplicitLowDataPreference(): boolean {
  try {
    const raw = localStorage.getItem(LOW_DATA_KEY);
    return raw === 'true' || raw === 'false';
  } catch {
    return false;
  }
}

export function getSavedLowDataMode(): boolean {
  try {
    const raw = localStorage.getItem(LOW_DATA_KEY);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    if (
      nav.connection &&
      (nav.connection.saveData ||
        nav.connection.effectiveType === 'slow-2g' ||
        nav.connection.effectiveType === '2g')
    ) {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export function applyLowDataMode(enabled: boolean, persist = true): void {
  if (persist) {
    try {
      localStorage.setItem(LOW_DATA_KEY, String(enabled));
    } catch {
      // ignore
    }
  }
  const root = document.documentElement;
  if (enabled) {
    root.classList.add('low-data');
  } else {
    root.classList.remove('low-data');
    if (!document.getElementById('qumen-google-fonts')) {
      const link = document.createElement('link');
      link.id = 'qumen-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700&display=swap';
      link.media = 'print';
      link.onload = () => {
        link.media = 'all';
      };
      document.head.appendChild(link);
    }
  }
}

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

export function loadExamHistory(): ExamRecord[] {
  try {
    const raw = localStorage.getItem(EXAM_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (e): e is ExamRecord =>
          Boolean(e) &&
          typeof e === 'object' &&
          typeof e.id === 'string' &&
          Array.isArray(e.items)
      );
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveExamHistory(history: ExamRecord[]): void {
  try {
    localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(history.slice(0, MAX_EXAM_HISTORY)));
  } catch {
    // ignore
  }
}

export interface ImportedBackup {
  progress: UserProgressMap;
  notesProgress: NotesProgressMap;
  examHistory: ExamRecord[];
  bossProgress: BossProgressMap;
  bossSignature: BossSignatureRecord | null;
  cultivation: CultivationData | null;
  leaderboardProfile: LeaderboardProfile | null;
  rewardsData: RewardsData | null;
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

  const rawExams = Array.isArray(obj.examHistory) ? obj.examHistory : [];
  const cleanedExams: ExamRecord[] = rawExams
    .filter(
      (e): e is ExamRecord =>
        Boolean(e) &&
        typeof e === 'object' &&
        typeof (e as ExamRecord).id === 'string' &&
        Array.isArray((e as ExamRecord).items)
    )
    .slice(0, MAX_EXAM_HISTORY);

  const cleanedBoss: BossProgressMap = {};
  const bossSource =
    'bossProgress' in obj &&
    obj.bossProgress &&
    typeof obj.bossProgress === 'object' &&
    !Array.isArray(obj.bossProgress)
      ? (obj.bossProgress as Record<string, unknown>)
      : {};
  for (const [key, val] of Object.entries(bossSource)) {
    if (!/^BOSS-\d+$/i.test(key)) continue;
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const solvedAt = (val as { solvedAt?: unknown }).solvedAt;
    if (typeof solvedAt === 'number') {
      cleanedBoss[key] = { solvedAt };
    }
  }

  let cleanedSig: BossSignatureRecord | null = null;
  if (obj.bossSignature && typeof obj.bossSignature === 'object' && !Array.isArray(obj.bossSignature)) {
    const s = obj.bossSignature as Record<string, unknown>;
    if (
      typeof s.clientToken === 'string' &&
      typeof s.name === 'string' &&
      typeof s.rank === 'number' &&
      typeof s.clearedAt === 'number'
    ) {
      cleanedSig = {
        clientToken: s.clientToken,
        name: s.name,
        rank: s.rank,
        clearedAt: s.clearedAt,
      };
    }
  }

  let cleanedCultivation: CultivationData | null = null;
  if (obj.cultivation && typeof obj.cultivation === 'object' && !Array.isArray(obj.cultivation)) {
    const c = obj.cultivation as Record<string, unknown>;
    if (
      typeof c.totalAttempts === 'number' &&
      typeof c.totalCorrectWeighted === 'number' &&
      c.items &&
      typeof c.items === 'object' &&
      !Array.isArray(c.items)
    ) {
      cleanedCultivation = c as unknown as CultivationData;
    }
  }

  let cleanedLbProfile: LeaderboardProfile | null = null;
  if (
    obj.leaderboardProfile &&
    typeof obj.leaderboardProfile === 'object' &&
    !Array.isArray(obj.leaderboardProfile)
  ) {
    const p = obj.leaderboardProfile as Record<string, unknown>;
    if (
      typeof p.clientToken === 'string' &&
      typeof p.name === 'string' &&
      typeof p.registeredAt === 'number'
    ) {
      cleanedLbProfile = {
        clientToken: p.clientToken,
        name: p.name,
        registeredAt: p.registeredAt,
      };
    }
  }

  let cleanedRewards: RewardsData | null = null;
  if (obj.rewardsData && typeof obj.rewardsData === 'object' && !Array.isArray(obj.rewardsData)) {
    const r = obj.rewardsData as Partial<RewardsData>;
    cleanedRewards = {
      activeDays: Array.isArray(r.activeDays)
        ? r.activeDays.filter((s): s is string => typeof s === 'string')
        : [],
      dailyBountySolvedDates: Array.isArray(r.dailyBountySolvedDates)
        ? r.dailyBountySolvedDates.filter((s): s is string => typeof s === 'string')
        : [],
      speedRunBest:
        r.speedRunBest && typeof r.speedRunBest === 'object'
          ? {
              bestScore: Number(r.speedRunBest.bestScore ?? 0) || 0,
              bestCombo: Number(r.speedRunBest.bestCombo ?? 0) || 0,
              runsCount: Number(r.speedRunBest.runsCount ?? 0) || 0,
            }
          : { bestScore: 0, bestCombo: 0, runsCount: 0 },
    };
  }

  return {
    progress: cleaned,
    notesProgress: cleanedNotes,
    examHistory: cleanedExams,
    bossProgress: cleanedBoss,
    bossSignature: cleanedSig,
    cultivation: cleanedCultivation,
    leaderboardProfile: cleanedLbProfile,
    rewardsData: cleanedRewards,
  };
}

export function exportProgressJson(
  progress: UserProgressMap,
  notesProgress: NotesProgressMap = {},
  examHistory: ExamRecord[] = [],
  bossProgress: BossProgressMap = {},
  bossSignature: BossSignatureRecord | null = null,
  cultivation: CultivationData | null = null,
  leaderboardProfile: LeaderboardProfile | null = null,
  rewardsData: RewardsData | null = null
): void {
  const payload = {
    app: 'qumen-math',
    version: 7,
    exportedAt: new Date().toISOString(),
    progress,
    notesProgress,
    examHistory,
    bossProgress,
    ...(bossSignature ? { bossSignature } : {}),
    ...(cultivation ? { cultivation } : {}),
    ...(leaderboardProfile ? { leaderboardProfile } : {}),
    ...(rewardsData ? { rewardsData } : {}),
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
