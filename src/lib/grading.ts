import type { ExamItemRecord, QuestionSection } from '../types/question';

export function getFillSpec(sec: QuestionSection): {
  fillTemplate: string;
  fillBlanks: string[];
} {
  if (sec.fillTemplate && sec.fillBlanks && sec.fillBlanks.length > 0) {
    return { fillTemplate: sec.fillTemplate, fillBlanks: sec.fillBlanks };
  }
  const clean = String(sec.answer || '').replace(/^\$|\$$/g, '').trim();
  return {
    fillTemplate: '$\\htmlClass{gsat-blank}{\\text{1}}$',
    fillBlanks: [clean || ''],
  };
}

export function normalizeBlankValue(val: string): string {
  if (!val) return '';
  // Convert full-width ASCII variants to half-width
  const half = val.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
  return half
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
    .replace(/^\+/, '')
    .trim();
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

/**
 * GSAT 5-option multiple-choice partial credit:
 * 0 errors -> 100%, 1 error -> 60%, 2 errors -> 20%, 3+ errors -> 0%.
 */
export function gradeMultiChoiceGsat(
  userChoice: string[] | undefined,
  correctOptions: string[],
  optionCount = 5
): { grade: 'correct' | 'wrong'; scoreRatio: number } {
  const uSet = new Set(userChoice ?? []);
  const cSet = new Set(correctOptions);
  if (cSet.size === 0) return { grade: 'wrong', scoreRatio: 0 };

  let diff = 0;
  for (const u of uSet) {
    if (!cSet.has(u)) diff++;
  }
  for (const c of cSet) {
    if (!uSet.has(c)) diff++;
  }

  if (diff === 0) return { grade: 'correct', scoreRatio: 1 };
  if (optionCount >= 5) {
    if (diff === 1) return { grade: 'wrong', scoreRatio: 0.6 };
    if (diff === 2) return { grade: 'wrong', scoreRatio: 0.2 };
  }
  return { grade: 'wrong', scoreRatio: 0 };
}

export function computeExamScore100(items: ExamItemRecord[]): number {
  if (items.length === 0) return 0;
  let sum = 0;
  for (const it of items) {
    if (typeof it.scoreRatio === 'number') {
      sum += it.scoreRatio;
    } else if (it.grade === 'correct') {
      sum += 1;
    }
  }
  return Math.round((sum / items.length) * 1000) / 10;
}
