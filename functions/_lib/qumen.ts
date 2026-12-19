export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
}

export interface D1DatabaseLike {
  prepare(sql: string): D1PreparedStatementLike;
}

export interface PagesEnv {
  ASSETS: {
    fetch(input: RequestInfo | URL): Promise<Response>;
  };
  DB?: D1DatabaseLike;
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
  params: Record<string, string>;
}

export type ExamVersion = 'original' | 'A' | 'B';

export interface OptionItem {
  label: string;
  content: string;
}

export interface QuestionSection {
  stem: string;
  options?: OptionItem[];
  answer: string;
  explanation: string;
  interactiveMode: 'single' | 'multi' | 'fill' | 'proof';
  correctOptions?: string[];
  fillTemplate?: string;
  fillBlanks?: string[];
}

export interface VariantSection extends QuestionSection {
  key: 'A' | 'B';
  title: string;
}

export interface Question {
  id: string;
  sourceNumber: string | number;
  volume: number;
  chapter: string;
  questionType: string;
  category: string;
  topics: string[];
  keywords: string[];
  difficulty: number;
  teacherTip: string;
  hasSvg: boolean;
  original: QuestionSection;
  variants: VariantSection[];
}

export interface IndexItem {
  id: string;
  sourceNumber: string | number;
  volume: number;
  chapter: string;
  questionType: string;
  category: string;
  topics: string[];
  keywords: string[];
  difficulty: number;
  hasSvg?: boolean;
  variantTitles: string[];
  preview: string;
}

export interface IndexData {
  stats: Record<string, number>;
  volumes: number[];
  chapters: string[];
  chaptersByVolume: Record<string, string[]>;
  questionTypes: string[];
  noteChapters?: string[];
  items: IndexItem[];
}

export interface NoteItem {
  id: string;
  noteNumber: number;
  title: string;
  chapter: string;
  keywords: string[];
  hasDiagram: boolean;
  svgCount: number;
  content: string;
}

export interface NotesData {
  stats: Record<string, number>;
  chapters: string[];
  notes: NoteItem[];
}

export const BASE_URL = 'https://qumen-math-bible.pages.dev';

export function corsHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
    ...extra,
  };
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: corsHeaders({
      'Content-Type': 'application/json; charset=utf-8',
    }),
  });
}

export function handleOptions(): Response {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function loadAssetJson<T>(ctx: PagesContext, assetPath: string): Promise<T> {
  const url = new URL(assetPath, ctx.request.url);
  const res = await ctx.env.ASSETS.fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to load ${assetPath}: HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function loadIndex(ctx: PagesContext): Promise<IndexData> {
  return loadAssetJson<IndexData>(ctx, '/data/index.json');
}

export async function loadVolume(
  ctx: PagesContext,
  vol: number
): Promise<{ volume: number; questions: Question[] }> {
  return loadAssetJson<{ volume: number; questions: Question[] }>(ctx, `/data/vol${vol}.json`);
}

export async function loadNotes(ctx: PagesContext): Promise<NotesData> {
  return loadAssetJson<NotesData>(ctx, '/data/notes.json');
}

export function inferVolumeFromId(id: string): number | null {
  const m = id.match(/^V(\d+)-/i);
  return m ? Number.parseInt(m[1], 10) : null;
}

export async function findQuestionById(ctx: PagesContext, id: string): Promise<Question | null> {
  const vol = inferVolumeFromId(id);
  if (vol) {
    try {
      const vData = await loadVolume(ctx, vol);
      const found = vData.questions.find((q) => q.id.toUpperCase() === id.toUpperCase());
      if (found) return found;
    } catch {
      // fall through
    }
  }
  for (const v of [1, 2, 3]) {
    try {
      const vData = await loadVolume(ctx, v);
      const found = vData.questions.find((q) => q.id.toUpperCase() === id.toUpperCase());
      if (found) return found;
    } catch {
      // ignore
    }
  }
  return null;
}

export function resolveSection(q: Question, version: ExamVersion = 'original'): QuestionSection {
  if (version === 'A') return q.variants.find((v) => v.key === 'A') ?? q.original;
  if (version === 'B') return q.variants.find((v) => v.key === 'B') ?? q.original;
  return q.original;
}

export function normalizeBlankValue(val: string): string {
  if (!val) return '';
  const half = val.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
  return half.replace(/−/g, '-').replace(/\s+/g, '').replace(/^\+/, '').trim();
}

export function isBlankCorrect(userInput: string | undefined, expected: string): boolean {
  const u = normalizeBlankValue(userInput ?? '');
  const e = normalizeBlankValue(expected);
  if (!u || !e) return false;
  const uNum = Number(u);
  const eNum = Number(e);
  if (u !== '' && e !== '' && Number.isFinite(uNum) && Number.isFinite(eNum)) {
    return uNum === eNum;
  }
  return u.toLowerCase() === e.toLowerCase();
}

export function gradeFillBlanks(
  userBlanks: string[] | undefined,
  expectedBlanks: string[]
): { isAllCorrect: boolean; perBlank: boolean[] } {
  const perBlank = expectedBlanks.map((exp, idx) => isBlankCorrect(userBlanks?.[idx], exp));
  return {
    isAllCorrect: perBlank.length > 0 && perBlank.every(Boolean),
    perBlank,
  };
}

export function gradeMultiChoiceGsat(
  userChoice: string[] | undefined,
  correctOptions: string[],
  optionCount = 5
): { grade: 'correct' | 'wrong'; scoreRatio: number } {
  const uSet = new Set(userChoice ?? []);
  const cSet = new Set(correctOptions);
  if (cSet.size === 0) return { grade: 'wrong', scoreRatio: 0 };

  let diff = 0;
  for (const u of uSet) if (!cSet.has(u)) diff++;
  for (const c of cSet) if (!uSet.has(c)) diff++;

  if (diff === 0) return { grade: 'correct', scoreRatio: 1 };
  if (optionCount >= 5) {
    if (diff === 1) return { grade: 'wrong', scoreRatio: 0.6 };
    if (diff === 2) return { grade: 'wrong', scoreRatio: 0.2 };
  }
  return { grade: 'wrong', scoreRatio: 0 };
}

export async function searchQuestions(
  ctx: PagesContext,
  params: {
    q?: string;
    volume?: number;
    chapter?: string;
    type?: string;
    difficulty?: number;
    limit?: number;
    offset?: number;
  }
) {
  const index = await loadIndex(ctx);
  const qLower = (params.q ?? '').trim().toLowerCase();
  const limit = Math.min(50, Math.max(1, params.limit ?? 20));
  const offset = Math.max(0, params.offset ?? 0);

  const matched = index.items.filter((item) => {
    if (params.volume && item.volume !== params.volume) return false;
    if (params.chapter && item.chapter !== params.chapter) return false;
    if (params.type) {
      if (params.type === 'choice') {
        if (item.questionType !== '單選' && item.questionType !== '多選') return false;
      } else if (item.questionType !== params.type) {
        return false;
      }
    }
    if (params.difficulty && item.difficulty !== params.difficulty) return false;
    if (qLower) {
      const hay = [
        item.id,
        String(item.sourceNumber),
        item.chapter,
        item.category,
        item.preview,
        ...item.variantTitles,
        ...item.topics,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  const slice = matched.slice(offset, offset + limit).map((item) => ({
    ...item,
    webUrl: `${BASE_URL}/q/${encodeURIComponent(item.id)}`,
    apiUrl: `${BASE_URL}/api/questions/${encodeURIComponent(item.id)}`,
  }));

  return {
    total: matched.length,
    offset,
    count: slice.length,
    items: slice,
  };
}

export async function searchNotesData(
  ctx: PagesContext,
  params: { q?: string; chapter?: string; hasDiagram?: boolean; limit?: number }
) {
  const data = await loadNotes(ctx);
  const qLower = (params.q ?? '').trim().toLowerCase();
  const limit = Math.min(64, Math.max(1, params.limit ?? 20));

  const matched = data.notes.filter((n) => {
    if (params.chapter && n.chapter !== params.chapter) return false;
    if (typeof params.hasDiagram === 'boolean' && n.hasDiagram !== params.hasDiagram) return false;
    if (qLower) {
      const hay = [
        n.id,
        String(n.noteNumber),
        n.title,
        n.chapter,
        ...n.keywords,
        n.content.slice(0, 800),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  return {
    total: matched.length,
    count: Math.min(limit, matched.length),
    chapters: data.chapters,
    notes: matched.slice(0, limit).map((n) => ({
      ...n,
      webUrl: `${BASE_URL}/notes#${encodeURIComponent(n.id)}`,
    })),
  };
}

export async function generateExamData(
  ctx: PagesContext,
  opts: {
    volumes?: number[];
    chapters?: string[];
    types?: string[];
    count?: number;
    includeVariants?: boolean;
    includeAnswers?: boolean;
  }
) {
  const index = await loadIndex(ctx);
  const includeVariants = opts.includeVariants ?? true;
  const includeAnswers = opts.includeAnswers ?? false;
  const reqCount = Math.min(50, Math.max(1, opts.count ?? 10));

  const filtered = index.items.filter((item) => {
    if (opts.volumes && opts.volumes.length > 0 && !opts.volumes.includes(item.volume)) {
      return false;
    }
    if (opts.chapters && opts.chapters.length > 0 && !opts.chapters.includes(item.chapter)) {
      return false;
    }
    if (opts.types && opts.types.length > 0) {
      const isChoice = item.questionType === '單選' || item.questionType === '多選';
      const isCalc = item.questionType === '計算';
      const group = isChoice ? 'choice' : isCalc ? 'calc' : 'fill';
      if (!opts.types.includes(group) && !opts.types.includes(item.questionType)) return false;
    }
    return true;
  });

  const pool: Array<{ questionId: string; volume: number; version: ExamVersion }> = [];
  for (const it of filtered) {
    pool.push({ questionId: it.id, volume: it.volume, version: 'original' });
    if (includeVariants) {
      if (it.variantTitles.length >= 1) {
        pool.push({ questionId: it.id, volume: it.volume, version: 'A' });
      }
      if (it.variantTitles.length >= 2) {
        pool.push({ questionId: it.id, volume: it.volume, version: 'B' });
      }
    }
  }

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const picked = pool.slice(0, Math.min(reqCount, pool.length));
  const neededVols = [...new Set(picked.map((p) => p.volume))];
  const volMap = new Map<string, Question>();
  for (const v of neededVols) {
    const vData = await loadVolume(ctx, v);
    for (const q of vData.questions) volMap.set(q.id, q);
  }

  const examItems = picked
    .map((p, idx) => {
      const q = volMap.get(p.questionId);
      if (!q) return null;
      const sec = resolveSection(q, p.version);
      return {
        number: idx + 1,
        questionId: q.id,
        version: p.version,
        volume: q.volume,
        chapter: q.chapter,
        questionType: q.questionType,
        interactiveMode: sec.interactiveMode,
        stem: sec.stem,
        options: sec.options,
        fillTemplate: sec.fillTemplate,
        blankCount: sec.fillBlanks?.length ?? 0,
        ...(includeAnswers
          ? {
              answer: sec.answer,
              correctOptions: sec.correctOptions,
              fillBlanks: sec.fillBlanks,
              teacherTip: q.teacherTip,
              explanation: sec.explanation,
            }
          : {}),
      };
    })
    .filter(Boolean);

  const itemsParam = picked.map((p) => `${p.questionId}:${p.version}`).join(',');
  return {
    poolSize: pool.length,
    count: examItems.length,
    shareUrl: `${BASE_URL}/practice?items=${encodeURIComponent(itemsParam)}`,
    resolveApiUrl: `${BASE_URL}/api/exam/resolve?items=${encodeURIComponent(itemsParam)}`,
    gradeApiUrl: `${BASE_URL}/api/exam/grade`,
    items: examItems,
  };
}

export async function resolveExamItems(ctx: PagesContext, itemsParam: string) {
  const tokens = itemsParam
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 50);

  const parsed = tokens.map((tok) => {
    const [idPart, verPart] = tok.split(':');
    const version: ExamVersion =
      verPart === 'A' || verPart === 'B' ? verPart : 'original';
    return {
      questionId: idPart.trim(),
      version,
      volume: inferVolumeFromId(idPart.trim()),
    };
  });

  const neededVols = [
    ...new Set(parsed.map((p) => p.volume).filter((v): v is number => v !== null)),
  ];
  const volMap = new Map<string, Question>();
  for (const v of neededVols) {
    const vData = await loadVolume(ctx, v);
    for (const q of vData.questions) volMap.set(q.id, q);
  }

  const resolved = [];
  for (let i = 0; i < parsed.length; i++) {
    const p = parsed[i];
    const q = volMap.get(p.questionId) ?? (await findQuestionById(ctx, p.questionId));
    if (!q) continue;
    const sec = resolveSection(q, p.version);
    resolved.push({
      number: resolved.length + 1,
      questionId: q.id,
      version: p.version,
      volume: q.volume,
      chapter: q.chapter,
      questionType: q.questionType,
      interactiveMode: sec.interactiveMode,
      stem: sec.stem,
      options: sec.options,
      fillTemplate: sec.fillTemplate,
      blankCount: sec.fillBlanks?.length ?? 0,
      answer: sec.answer,
      teacherTip: q.teacherTip,
      explanation: sec.explanation,
    });
  }
  return resolved;
}

export async function gradeExamData(
  ctx: PagesContext,
  submissions: Array<{
    questionId: string;
    version?: ExamVersion;
    userChoice?: string[];
    userBlanks?: string[];
  }>
) {
  const neededVols = [
    ...new Set(
      submissions
        .map((s) => inferVolumeFromId(s.questionId))
        .filter((v): v is number => v !== null)
    ),
  ];
  const volMap = new Map<string, Question>();
  for (const v of neededVols) {
    const vData = await loadVolume(ctx, v);
    for (const q of vData.questions) volMap.set(q.id, q);
  }

  const results = [];
  let correctCount = 0;
  let wrongCount = 0;
  let ungradedCount = 0;
  let scoreSum = 0;

  for (let i = 0; i < submissions.length; i++) {
    const sub = submissions[i];
    const version: ExamVersion = sub.version === 'A' || sub.version === 'B' ? sub.version : 'original';
    const q = volMap.get(sub.questionId) ?? (await findQuestionById(ctx, sub.questionId));
    if (!q) {
      results.push({ number: i + 1, questionId: sub.questionId, error: 'Question not found' });
      continue;
    }
    const sec = resolveSection(q, version);

    let grade: 'correct' | 'wrong' | 'ungraded' = 'wrong';
    let scoreRatio = 0;
    let perBlank: boolean[] | undefined;

    if (sec.interactiveMode === 'single') {
      const cSet = new Set(sec.correctOptions ?? []);
      const uSet = new Set(sub.userChoice ?? []);
      const ok = cSet.size > 0 && cSet.size === uSet.size && [...cSet].every((c) => uSet.has(c));
      grade = ok ? 'correct' : 'wrong';
      scoreRatio = ok ? 1 : 0;
    } else if (sec.interactiveMode === 'multi') {
      const gsat = gradeMultiChoiceGsat(
        sub.userChoice,
        sec.correctOptions ?? [],
        sec.options?.length ?? 5
      );
      grade = gsat.grade;
      scoreRatio = gsat.scoreRatio;
    } else if (sec.interactiveMode === 'proof') {
      grade = 'ungraded';
      scoreRatio = 0;
    } else {
      const expected = sec.fillBlanks ?? [];
      const res = gradeFillBlanks(sub.userBlanks, expected);
      perBlank = res.perBlank;
      grade = res.isAllCorrect ? 'correct' : 'wrong';
      scoreRatio = res.isAllCorrect ? 1 : 0;
    }

    if (grade === 'correct') correctCount++;
    else if (grade === 'wrong') wrongCount++;
    else ungradedCount++;
    scoreSum += scoreRatio;

    results.push({
      number: i + 1,
      questionId: q.id,
      version,
      interactiveMode: sec.interactiveMode,
      grade,
      scoreRatio,
      perBlank,
      expectedAnswer: sec.answer,
      correctOptions: sec.correctOptions,
      expectedBlanks: sec.fillBlanks,
      teacherTip: q.teacherTip,
      explanation: sec.explanation,
    });
  }

  const total = results.length;
  const score100 = total > 0 ? Math.round((scoreSum / total) * 1000) / 10 : 0;

  return {
    total,
    correctCount,
    wrongCount,
    ungradedCount,
    score100,
    results,
  };
}
