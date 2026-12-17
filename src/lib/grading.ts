import type { QuestionSection } from '../types/question';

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
