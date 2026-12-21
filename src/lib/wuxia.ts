export interface WuxiaRank {
  title: string;
  quote: string;
  minMastered: number;
  nextThreshold: number | null;
  nextTitle: string | null;
}

const RANK_TIERS: Array<{ min: number; title: string; quote: string }> = [
  { min: 0, title: '初入江湖', quote: '千里之行，始於足下，且從第一題練起。' },
  { min: 1, title: '略懂皮毛', quote: '招式初成，基本功正夯實。' },
  { min: 10, title: '登堂入室', quote: '內力漸生，漸窺瞿門心法門徑。' },
  { min: 30, title: '融會貫通', quote: '打通任督二脈，題型變化已難不倒你。' },
  { min: 80, title: '爐火純青', quote: '重劍無鋒，大巧不工，出招沉穩凌厲。' },
  { min: 150, title: '一代宗師', quote: '手中無筆，心中有圖，已臻化境。' },
  { min: 300, title: '獨孤求敗', quote: '無招勝有招，數海縱橫罕逢敵手。' },
  { min: 600, title: '華山論劍 · 天下第一', quote: '九陰九陽合璧，瞿門秘笈盡入囊中！' },
];

export function getWuxiaRank(masteredCount: number): WuxiaRank {
  const safe = Math.max(0, Math.floor(masteredCount));
  let idx = 0;
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (safe >= RANK_TIERS[i].min) idx = i;
  }
  const cur = RANK_TIERS[idx];
  const next = RANK_TIERS[idx + 1] ?? null;
  return {
    title: cur.title,
    quote: cur.quote,
    minMastered: cur.min,
    nextThreshold: next ? next.min : null,
    nextTitle: next ? next.title : null,
  };
}

export interface CultivationItemRecord {
  difficulty: number;
  firstTryRatio: number;
  everWrong: boolean;
  corrected: boolean;
}

export interface CultivationData {
  totalAttempts: number;
  totalCorrectWeighted: number;
  items: Record<string, CultivationItemRecord>;
  bountyBonus?: number;
}

export interface CultivationSummary {
  score: number;
  baseScore: number;
  correctionScore: number;
  bountyBonus: number;
  smoothAccuracy: number;
  multiplier: number;
  rawAccuracyPct: number;
  totalAttempts: number;
  solvedUniqueCount: number;
  rank: WuxiaRank;
}

const SCORE_RANK_TIERS: Array<{ min: number; title: string; quote: string }> = [
  { min: 0, title: '初入江湖', quote: '千里之行，始於足下，且從第一題練起。' },
  { min: 15, title: '略懂皮毛', quote: '招式初成，基本功正夯實。' },
  { min: 50, title: '登堂入室', quote: '內力漸生，漸窺瞿門心法門徑。' },
  { min: 120, title: '融會貫通', quote: '打通任督二脈，題型變化已難不倒你。' },
  { min: 250, title: '爐火純青', quote: '重劍無鋒，大巧不工，出招沉穩凌厲。' },
  { min: 450, title: '一代宗師', quote: '手中無筆，心中有圖，已臻化境。' },
  { min: 750, title: '獨孤求敗', quote: '無招勝有招，數海縱橫罕逢敵手。' },
  { min: 1200, title: '華山論劍 · 天下第一', quote: '九陰九陽合璧，瞿門秘笈盡入囊中！' },
];

export function getWuxiaRankByScore(score: number): WuxiaRank {
  const safe = Math.max(0, Math.round(score));
  let idx = 0;
  for (let i = 0; i < SCORE_RANK_TIERS.length; i++) {
    if (safe >= SCORE_RANK_TIERS[i].min) idx = i;
  }
  const cur = SCORE_RANK_TIERS[idx];
  const next = SCORE_RANK_TIERS[idx + 1] ?? null;
  return {
    title: cur.title,
    quote: cur.quote,
    minMastered: cur.min,
    nextThreshold: next ? next.min : null,
    nextTitle: next ? next.title : null,
  };
}

export function computeCultivationSummary(data: CultivationData): CultivationSummary {
  let baseScore = 0;
  let correctionScore = 0;
  let solvedUniqueCount = 0;

  for (const item of Object.values(data.items)) {
    const diff = Math.max(1, Math.min(5, item.difficulty || 3));
    const ratio = Math.max(0, Math.min(1, item.firstTryRatio || 0));
    baseScore += ratio * diff;
    if (item.everWrong && item.corrected && ratio < 1) {
      correctionScore += (1 - ratio) * 0.6 * diff;
    }
    if (ratio > 0 || item.corrected) {
      solvedUniqueCount += 1;
    }
  }

  const bountyBonus = Math.max(0, Math.round(data.bountyBonus || 0));
  const smoothAccuracy = (data.totalCorrectWeighted + 2) / (data.totalAttempts + 4);
  const multiplier = 0.4 + 0.8 * smoothAccuracy;
  const score =
    (data.totalAttempts > 0 ? Math.round((baseScore + correctionScore) * multiplier) : 0) +
    bountyBonus;
  const rawAccuracyPct =
    data.totalAttempts > 0 ? Math.round((data.totalCorrectWeighted / data.totalAttempts) * 100) : 0;

  return {
    score,
    baseScore: Math.round(baseScore * 10) / 10,
    correctionScore: Math.round(correctionScore * 10) / 10,
    bountyBonus,
    smoothAccuracy: Math.round(smoothAccuracy * 100) / 100,
    multiplier: Math.round(multiplier * 100) / 100,
    rawAccuracyPct,
    totalAttempts: data.totalAttempts,
    solvedUniqueCount,
    rank: getWuxiaRankByScore(score),
  };
}

export interface WuxiaScrollQuote {
  seal: string;
  style: string;
  quote: string;
}

export const WUXIA_SCROLL_QUOTES: WuxiaScrollQuote[] = [
  {
    seal: '獨孤',
    style: '金庸風',
    quote: '「無招勝有招，破盡天下招式。」——背公式不如看透題意，原題變體自然迎刃而解。',
  },
  {
    seal: '九陽',
    style: '金庸風',
    quote: '「他強由他強，清風拂山崗。」——考場上題目再長，穩住呼吸、逐句翻譯成式子便是真氣。',
  },
  {
    seal: '飛刀',
    style: '古龍風',
    quote: '小李飛刀，例不虛發。輔助線也是如此——真正致命的那一條，往往只需要一筆。',
  },
  {
    seal: '重劍',
    style: '金庸風',
    quote: '「重劍無鋒，大巧不工。」——花俏速解固然痛快，紮實的基本計算才是滿分的底氣。',
  },
  {
    seal: '靈犀',
    style: '古龍風',
    quote: '世上最鋒利的不是劍，而是直覺。四條眉毛的陸小鳳用靈犀一指，解數 A 用數形結合。',
  },
  {
    seal: '亢龍',
    style: '金庸風',
    quote: '「亢龍有悔，盈不可久。」——算到最後一步別忘了回頭檢查：正負號、分母、定義域。',
  },
  {
    seal: '西門',
    style: '古龍風',
    quote: '劍客出劍之前，眼睛早已看見勝負；高手下筆之前，草圖早已畫在心中。',
  },
  {
    seal: '微步',
    style: '金庸風',
    quote: '「凌波微步，羅襪生塵。」——遇見多選陷阱題，不妨以特例與對稱性輕巧騰挪破局。',
  },
  {
    seal: '楚帥',
    style: '古龍風',
    quote: '香帥總在最險處微笑，因為他早留了後手。你的後手，就是把錯題本再翻一遍。',
  },
  {
    seal: '師門',
    style: '瞿門風',
    quote: '江湖路遠，題海無涯。願你手握這卷《瞿門秘笈》，提筆從容，落筆生花。',
  },
];

export interface BossSealMeta {
  id: string;
  seal: string;
  name: string;
  skill: string;
}

export const BOSS_SEALS: BossSealMeta[] = [
  { id: 'BOSS-1', seal: '東邪', name: '東邪 · 黃藥師', skill: '落英神劍' },
  { id: 'BOSS-2', seal: '西毒', name: '西毒 · 歐陽鋒', skill: '蛤蟆功' },
  { id: 'BOSS-3', seal: '南帝', name: '南帝 · 一燈大師', skill: '一陽指' },
  { id: 'BOSS-4', seal: '北丐', name: '北丐 · 洪七公', skill: '降龍十八掌' },
  { id: 'BOSS-5', seal: '中神通', name: '中神通 · 王重陽', skill: '先天功' },
];

export interface WuxiaSecretHit {
  title: string;
  message: string;
  actionLabel: string;
  actionType: 'hard' | 'notes' | 'practice' | 'boss';
  secondaryBossLink?: boolean;
}

const SECRET_CODES: Array<{ keywords: string[]; hit: WuxiaSecretHit }> = [
  {
    keywords: ['思過崖', '五絕', '魔王題', '魔王', '終極試煉'],
    hit: {
      title: '華山絕頂 · 密室開啟',
      message: '石門緩緩開啟，華山五絕親撰五道跨冊融合試煉題在此候教！破關可得專屬五絕印信、黑金秘笈主題與破關帖。',
      actionLabel: '踏入五絕魔王試煉',
      actionType: 'boss',
    },
  },
  {
    keywords: ['華山論劍'],
    hit: {
      title: '華山論劍 · 絕頂試鋒',
      message: '華山絕頂風雪正急，可挑選全站最高難度 ★5 之題，或直接踏上密境挑戰「華山五絕」跨冊魔王試煉！',
      actionLabel: '篩選最高難度題（★5）',
      actionType: 'hard',
      secondaryBossLink: true,
    },
  },
  {
    keywords: ['九陰真經', '九陽真經'],
    hit: {
      title: '九陰九陽 · 數 A 心法',
      message: '「他強由他強，清風拂山崗。」六十四條數 A 核心重點，便是你的內功總綱。',
      actionLabel: '翻閱數 A 重點心法',
      actionType: 'notes',
    },
  },
  {
    keywords: ['小李飛刀'],
    hit: {
      title: '小李飛刀 · 例不虛發',
      message: '「小李飛刀，例不虛發；輔助線落，一劍封喉。」幾何題最講究一眼破局！',
      actionLabel: '前往演武試刀',
      actionType: 'practice',
    },
  },
  {
    keywords: ['獨孤九劍'],
    hit: {
      title: '獨孤九劍 · 破盡變體',
      message: '「無招勝有招，破盡天下招式。」原題與變體 A、B 齊練，方能臨陣不亂。',
      actionLabel: '前往演武隨機抽卷',
      actionType: 'practice',
    },
  },
  {
    keywords: ['降龍十八掌'],
    hit: {
      title: '降龍十八掌 · 剛柔並濟',
      message: '「亢龍有悔，盈不可久。」解題既要大開大闔，亦要小心正負號與定義域。',
      actionLabel: '前往演武抽題',
      actionType: 'practice',
    },
  },
  {
    keywords: ['凌波微步'],
    hit: {
      title: '凌波微步 · 閃轉騰挪',
      message: '「羅襪生塵，步步生蓮。」遇見多選難題，不妨以特例與對稱性輕巧破之。',
      actionLabel: '前往重點整理',
      actionType: 'notes',
    },
  },
  {
    keywords: ['陸小鳳', '靈犀一指'],
    hit: {
      title: '靈犀一指 · 一點即通',
      message: '四條眉毛的陸小鳳靠靈犀一指，解數 A 靠看穿題目背後的幾何意義。',
      actionLabel: '前往演武抽題',
      actionType: 'practice',
    },
  },
  {
    keywords: ['瞿門', '瞿基德'],
    hit: {
      title: '瞿門總壇 · 師門致意',
      message: '「百年樹人，一卷秘笈。」感謝瞿基德老師傾囊相授，願諸位同學金榜題名！',
      actionLabel: '查看數 A 重點',
      actionType: 'notes',
    },
  },
];

export function matchWuxiaSecretCode(rawQuery: string): WuxiaSecretHit | null {
  const q = rawQuery.trim();
  if (!q) return null;
  for (const entry of SECRET_CODES) {
    if (entry.keywords.some((kw) => q === kw || q.includes(kw))) {
      return entry.hit;
    }
  }
  return null;
}

export const WUXIA_CORRECT_PRAISES = [
  '一劍封喉',
  '例不虛發',
  '招式精妙',
  '見招拆招',
  '內力深厚',
  '正中紅心',
];

export function pickWuxiaPraise(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return WUXIA_CORRECT_PRAISES[hash % WUXIA_CORRECT_PRAISES.length];
}

export function getExamWuxiaComment(score100: number): string {
  if (score100 >= 100) return '無招勝有招，堪稱華山論劍之巔！';
  if (score100 >= 85) return '功力深厚，已得瞿門真傳！';
  if (score100 >= 60) return '根基穩固，再練數回必成大器！';
  return '勝敗乃兵家常事，且看詳解再戰江湖！';
}

export const FOOTER_WUXIA_LINES = [
  '天下武功，唯快不破；學測數學，唯準不敗。',
  '小李飛刀，例不虛發；輔助線落，迎刃而解。',
  '欲登華山尋五絕？五叩左上「瞿門」印，或於卷首搜尋「華山論劍」，石門自開。',
  '重劍無鋒，大巧不工；基本功夫，最是致勝。',
  '他強由他強，清風拂山崗；題長由題長，拆解自從容。',
  '無招勝有招，破盡天下變體。',
  '手中無筆，心中有圖，便是幾何化境。',
];
