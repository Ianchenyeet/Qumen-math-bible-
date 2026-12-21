import type { BossProgressMap } from './storage';
import type { CultivationData, CultivationSummary } from './wuxia';
import type { ExamRecord, IndexItem } from '../types/question';

export type SpecialTheme = 'none' | 'gold' | 'bamboo' | 'porcelain' | 'crimson';

export interface SpecialThemeDef {
  id: Exclude<SpecialTheme, 'none'>;
  name: string;
  shortName: string;
  subtitle: string;
  unlockRule: string;
  swatchBg: string;
  swatchAccent: string;
}

export const SPECIAL_THEME_DEFS: SpecialThemeDef[] = [
  {
    id: 'gold',
    name: '黑金秘笈',
    shortName: '黑金',
    subtitle: '鎏金墨玉',
    unlockRule: '華山五絕破滿 3 關',
    swatchBg: '#0c0b09',
    swatchAccent: '#e5be67',
  },
  {
    id: 'bamboo',
    name: '竹林青韻',
    shortName: '竹林',
    subtitle: '護眼墨竹',
    unlockRule: '連續 7 天有作答紀錄',
    swatchBg: '#0b1410',
    swatchAccent: '#68b88a',
  },
  {
    id: 'porcelain',
    name: '青花宣紙',
    shortName: '青花',
    subtitle: '雅緻日覽',
    unlockRule: '自動判題累計答對 50 題',
    swatchBg: '#f3f6fa',
    swatchAccent: '#1d4e89',
  },
  {
    id: 'crimson',
    name: '硃砂御卷',
    shortName: '硃砂',
    subtitle: '暗紅鎏金',
    unlockRule: '累計訂正 20 題錯題',
    swatchBg: '#160d0d',
    swatchAccent: '#e05a47',
  },
];

export interface SpeedRunBest {
  bestScore: number;
  bestCombo: number;
  runsCount: number;
}

export interface RewardsData {
  activeDays: string[];
  dailyBountySolvedDates: string[];
  speedRunBest: SpeedRunBest;
}

export interface AchievementDef {
  id: string;
  seal: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
  extraLabel?: string;
}

export interface MindsetEntry {
  seal: string;
  style: string;
  quote: string;
}

export const MASTER_MINDSETS: MindsetEntry[] = [
  { seal: '獨孤', style: '金庸風', quote: '「無招勝有招，破盡天下招式。」——背公式不如看透題意，原題變體自然迎刃而解。' },
  { seal: '九陽', style: '金庸風', quote: '「他強由他強，清風拂山崗。」——考場上題目再長，穩住呼吸、逐句翻譯成式子便是真氣。' },
  { seal: '飛刀', style: '古龍風', quote: '小李飛刀，例不虛發。輔助線也是如此——真正致命的那一條，往往只需要一筆。' },
  { seal: '重劍', style: '金庸風', quote: '「重劍無鋒，大巧不工。」——花俏速解固然痛快，紮實的基本計算才是滿分的底氣。' },
  { seal: '靈犀', style: '古龍風', quote: '世上最鋒利的不是劍，而是直覺。陸小鳳用靈犀一指，解數 A 用數形結合。' },
  { seal: '亢龍', style: '金庸風', quote: '「亢龍有悔，盈不可久。」——算到最後一步別忘了回頭檢查：正負號、分母、定義域。' },
  { seal: '西門', style: '古龍風', quote: '劍客出劍之前，眼睛早已看見勝負；高手下筆之前，草圖早已畫在心中。' },
  { seal: '微步', style: '金庸風', quote: '「凌波微步，羅襪生塵。」——遇見多選陷阱題，不妨以特例與對稱性輕巧騰挪破局。' },
  { seal: '楚帥', style: '古龍風', quote: '香帥總在最險處微笑，因為他早留了後手。你的後手，就是把錯題本再翻一遍。' },
  { seal: '師門', style: '瞿門風', quote: '江湖路遠，題海無涯。願你手握這卷《瞿門秘笈》，提筆從容，落筆生花。' },
  { seal: '太極', style: '金庸風', quote: '「以靜制動，以柔克剛。」——看到複雜代數別硬乘，先尋對稱與因式分解之勢。' },
  { seal: '乾坤', style: '金庸風', quote: '「乾坤大挪移」——正算卡關時，不妨換成反面扣除法或坐標化轉換戰場。' },
  { seal: '易筋', style: '金庸風', quote: '內功不在一日之功。每天一題懸賞題，勝過考前一晚挑燈熬夜。' },
  { seal: '天山', style: '金庸風', quote: '折梅手包羅萬象，三角恆等式亦然——抓緊和角與倍角兩根主幹，萬變不離其宗。' },
  { seal: '白雲', style: '古龍風', quote: '天外飛仙之所以絕妙，在於簡潔到沒有多餘動作。好解法永遠只有三五步。' },
  { seal: '無情', style: '古龍風', quote: '計算最忌情緒用事。錯了就標記訂正，改掉一個盲點就少丟一次分。' },
  { seal: '破陣', style: '瞿門風', quote: '排列組合的訣竅是「分類不重複、不遺漏」；先定大格局，再算小細節。' },
  { seal: '定風', style: '瞿門風', quote: '畫圖時把關鍵點標清楚，座標與斜率自己會開口說話。' },
  { seal: '涵虛', style: '金庸風', quote: '「他橫任他橫，明月照大江。」——難題放在眼前先跳過，穩拿會的每一分才是王道。' },
  { seal: '藏鋒', style: '古龍風', quote: '真正的高手，草稿紙像書法一樣整齊；檢查時一眼就能抓出筆誤。' },
  { seal: '歸元', style: '瞿門風', quote: '指對數題先統一底數、守住真數大於零，十之八九已成定局。' },
  { seal: '凌雲', style: '金庸風', quote: '登華山者不畏險徑，攻數 A 者不避 ★5 壓軸。' },
  { seal: '問心', style: '古龍風', quote: '別問這題會不會考，先問自己是不是真的懂了它背後的道理。' },
  { seal: '圓融', style: '瞿門風', quote: '「原題練熟、變體練通、錯題練透」——此乃瞿門三絕心法。' },
];

export function emptyRewardsData(): RewardsData {
  return {
    activeDays: [],
    dailyBountySolvedDates: [],
    speedRunBest: { bestScore: 0, bestCombo: 0, runsCount: 0 },
  };
}

export function getLocalDateKey(ts: number = Date.now()): string {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDateKey(key: string): number {
  const [y, m, d] = key.split('-').map((n) => Number.parseInt(n, 10));
  return Date.UTC(y || 1970, (m || 1) - 1, d || 1);
}

export function computeStreaks(activeDays: string[]): {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
} {
  const unique = [...new Set(activeDays.filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s)))].sort();
  if (unique.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeToday: false };
  }

  const DAY_MS = 86_400_000;
  let longest = 1;
  let run = 1;
  for (let i = 1; i < unique.length; i++) {
    const diff = Math.round((parseDateKey(unique[i]) - parseDateKey(unique[i - 1])) / DAY_MS);
    if (diff === 1) {
      run += 1;
      if (run > longest) longest = run;
    } else if (diff > 1) {
      run = 1;
    }
  }

  const todayKey = getLocalDateKey();
  const yesterdayKey = getLocalDateKey(Date.now() - DAY_MS);
  const activeToday = unique[unique.length - 1] === todayKey;
  const set = new Set(unique);

  let current = 0;
  let cursorKey = set.has(todayKey) ? todayKey : set.has(yesterdayKey) ? yesterdayKey : '';
  while (cursorKey && set.has(cursorKey)) {
    current += 1;
    const prevMs = parseDateKey(cursorKey) - DAY_MS;
    const prevD = new Date(prevMs);
    cursorKey = `${prevD.getUTCFullYear()}-${String(prevD.getUTCMonth() + 1).padStart(2, '0')}-${String(prevD.getUTCDate()).padStart(2, '0')}`;
  }

  return { currentStreak: current, longestStreak: longest, activeToday };
}

export interface DailyBountyItem {
  dateKey: string;
  questionId: string;
  version: 'original' | 'A' | 'B';
  chapter: string;
  difficulty: number;
  questionType: string;
  bonusPoints: number;
}

export function getDailyBountyItem(
  items: IndexItem[],
  dateKey: string = getLocalDateKey()
): DailyBountyItem | null {
  if (!items || items.length === 0) return null;
  // Deterministic hash from YYYY-MM-DD so every visitor gets the exact same daily bounty
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const positive = Math.abs(hash);
  // Prefer non-proof questions for auto-grading
  const pool = items.filter((it) => it.questionType !== '計算');
  const source = pool.length > 0 ? pool : items;
  const picked = source[positive % source.length];
  const verIdx = picked.variantTitles.length >= 2 ? (positive >>> 5) % 3 : 0;
  const version: 'original' | 'A' | 'B' = verIdx === 1 ? 'A' : verIdx === 2 ? 'B' : 'original';

  return {
    dateKey,
    questionId: picked.id,
    version,
    chapter: picked.chapter,
    difficulty: picked.difficulty,
    questionType: picked.questionType,
    bonusPoints: 8,
  };
}

export interface RewardsSummary {
  achievements: AchievementDef[];
  unlockedAchievementCount: number;
  unlockedThemes: Record<SpecialTheme, boolean>;
  leaderboardBadges: string[];
  unlockedMindsetCount: number;
  speedRunUnlocked: boolean;
  streaks: { currentStreak: number; longestStreak: number; activeToday: boolean };
  correctedCount: number;
  masteredChapters: string[];
  dailyBountySolvedToday: boolean;
}

export function evaluateRewards(params: {
  cultivation: CultivationData;
  cultivationSummary: CultivationSummary;
  examHistory: ExamRecord[];
  bossProgress: BossProgressMap;
  rewardsData: RewardsData;
  indexItems: IndexItem[];
}): RewardsSummary {
  const { cultivation, cultivationSummary, examHistory, bossProgress, rewardsData, indexItems } =
    params;

  const streaks = computeStreaks(rewardsData.activeDays);
  const bossCount = Object.keys(bossProgress).length;
  const todayKey = getLocalDateKey();
  const dailyBountySolvedToday = rewardsData.dailyBountySolvedDates.includes(todayKey);

  // Count corrected items, ★5 solved items, and chapter stats
  let correctedCount = 0;
  let hardFiveSolved = 0;
  const itemMetaMap = new Map<string, IndexItem>();
  for (const it of indexItems) itemMetaMap.set(it.id, it);

  const chapterStats = new Map<string, { total: number; correctWeight: number }>();
  for (const [key, rec] of Object.entries(cultivation.items)) {
    if (rec.everWrong && rec.corrected) correctedCount += 1;
    if (rec.difficulty >= 5 && (rec.firstTryRatio >= 1 || rec.corrected)) {
      hardFiveSolved += 1;
    }
    const qId = key.split('#')[0];
    const meta = itemMetaMap.get(qId);
    if (meta) {
      const cur = chapterStats.get(meta.chapter) ?? { total: 0, correctWeight: 0 };
      cur.total += 1;
      cur.correctWeight += Math.max(rec.firstTryRatio, rec.corrected ? 1 : 0);
      chapterStats.set(meta.chapter, cur);
    }
  }

  const masteredChapters: string[] = [];
  for (const [ch, st] of chapterStats.entries()) {
    if (st.total >= 15 && st.correctWeight / st.total >= 0.8) {
      masteredChapters.push(ch);
    }
  }

  // Check exam history for 10+ question 100% score and midnight submission (00:00-04:59)
  let hasPerfectExam10 = false;
  let hasMidnightExam = false;
  for (const ex of examHistory) {
    if (ex.status !== 'graded') continue;
    if (ex.submittedAt) {
      const hr = new Date(ex.submittedAt).getHours();
      if (hr >= 0 && hr < 5) hasMidnightExam = true;
    }
    if (ex.items.length >= 10) {
      const allCorrect = ex.items.every(
        (it) => it.grade === 'correct' || (it.scoreRatio ?? 0) >= 1
      );
      if (allCorrect) hasPerfectExam10 = true;
    }
  }

  const achievements: AchievementDef[] = [
    {
      id: 'first-blood',
      seal: '初試',
      title: '初試啼聲',
      description: '完成第 1 題系統自動判題作答',
      unlocked: cultivation.totalAttempts >= 1,
      progressText: `${Math.min(1, cultivation.totalAttempts)} / 1`,
    },
    {
      id: 'sharpshooter',
      seal: '滿分',
      title: '百步穿楊',
      description: '在「出題」頁完成 1 份 ≥10 題的模擬考並拿到 100 分',
      unlocked: hasPerfectExam10,
      progressText: hasPerfectExam10 ? '已達成' : '未達成',
    },
    {
      id: 'no-repeat-10',
      seal: '改過',
      title: '知錯能改',
      description: '累計訂正 10 題曾答錯的題目',
      unlocked: correctedCount >= 10,
      progressText: `${Math.min(10, correctedCount)} / 10`,
    },
    {
      id: 'no-repeat-30',
      seal: '不貳',
      title: '不貳過',
      description: '累計訂正 30 題曾答錯的題目',
      unlocked: correctedCount >= 30,
      progressText: `${Math.min(30, correctedCount)} / 30`,
    },
    {
      id: 'streak-7',
      seal: '連修',
      title: '七日閉關',
      description: '連續 7 天皆有作答紀錄',
      unlocked: streaks.longestStreak >= 7,
      progressText: `${Math.min(7, streaks.longestStreak)} / 7 天`,
    },
    {
      id: 'streak-30',
      seal: '精進',
      title: '三十日精進',
      description: '連續 30 天皆有作答紀錄',
      unlocked: streaks.longestStreak >= 30,
      progressText: `${Math.min(30, streaks.longestStreak)} / 30 天`,
    },
    {
      id: 'solved-50',
      seal: '半百',
      title: '五十題斬',
      description: '自動判題累計答對 50 題（原題與變體獨立計算）',
      unlocked: cultivationSummary.solvedUniqueCount >= 50,
      progressText: `${Math.min(50, cultivationSummary.solvedUniqueCount)} / 50`,
    },
    {
      id: 'boss-killer-5',
      seal: '壓軸',
      title: '壓軸獵手',
      description: '自動判題答對或訂正 5 題 ★5 壓軸題',
      unlocked: hardFiveSolved >= 5,
      progressText: `${Math.min(5, hardFiveSolved)} / 5`,
    },
    {
      id: 'midnight-scholar',
      seal: '子夜',
      title: '子夜修習',
      description: '隱藏成就：凌晨 0:00～5:00 之間完成模擬考交卷',
      unlocked: hasMidnightExam,
      progressText: hasMidnightExam ? '已達成' : '隱藏條件',
    },
    {
      id: 'bounty-7',
      seal: '懸賞',
      title: '懸賞常客',
      description: '累計完成 7 次「每日武林懸賞」',
      unlocked: rewardsData.dailyBountySolvedDates.length >= 7,
      progressText: `${Math.min(7, rewardsData.dailyBountySolvedDates.length)} / 7 天`,
    },
    {
      id: 'chapter-master',
      seal: '掌門',
      title: '章節掌門',
      description: '任一章節作答 ≥15 題且正確率 ≥80%',
      unlocked: masteredChapters.length >= 1,
      progressText: masteredChapters.length >= 1 ? `${masteredChapters.length} 章` : '0 / 1 章',
      extraLabel: masteredChapters[0],
    },
    {
      id: 'huashan-5',
      seal: '宗師',
      title: '五絕宗師',
      description: '通過「華山五絕魔王試煉」全部 5 關',
      unlocked: bossCount >= 5,
      progressText: `${Math.min(5, bossCount)} / 5 關`,
    },
    {
      id: 'speed-combo-10',
      seal: '快劍',
      title: '快劍如風',
      description: '在「快劍連擊模式」單局達成 ≥10 連擊',
      unlocked: rewardsData.speedRunBest.bestCombo >= 10,
      progressText: `${Math.min(10, rewardsData.speedRunBest.bestCombo)} / 10 連擊`,
    },
  ];

  const unlockedAchievementCount = achievements.filter((a) => a.unlocked).length;

  const unlockedThemes: Record<SpecialTheme, boolean> = {
    none: true,
    gold: bossCount >= 3,
    bamboo: streaks.longestStreak >= 7,
    porcelain: cultivationSummary.solvedUniqueCount >= 50,
    crimson: correctedCount >= 20,
  };

  const leaderboardBadges: string[] = [];
  if (bossCount >= 5) leaderboardBadges.push('宗師');
  if (hasPerfectExam10) leaderboardBadges.push('滿分');
  if (streaks.longestStreak >= 7) leaderboardBadges.push('連修');
  if (masteredChapters.length >= 1 && leaderboardBadges.length < 3) leaderboardBadges.push('掌門');
  if (cultivationSummary.solvedUniqueCount >= 100 && leaderboardBadges.length < 3) {
    leaderboardBadges.push('百斬');
  }
  if (rewardsData.speedRunBest.bestCombo >= 10 && leaderboardBadges.length < 3) {
    leaderboardBadges.push('快劍');
  }

  const unlockedMindsetCount = Math.min(MASTER_MINDSETS.length, 3 + unlockedAchievementCount * 2);

  return {
    achievements,
    unlockedAchievementCount,
    unlockedThemes,
    leaderboardBadges: leaderboardBadges.slice(0, 3),
    unlockedMindsetCount,
    speedRunUnlocked: cultivation.totalAttempts >= 5,
    streaks,
    correctedCount,
    masteredChapters,
    dailyBountySolvedToday,
  };
}
