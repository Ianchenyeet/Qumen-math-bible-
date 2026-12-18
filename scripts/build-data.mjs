import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import katex from 'katex';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT_DIR, 'content');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'data');

const VOLUME_DIRS = [
  { volume: 1, dir: path.join(CONTENT_DIR, 'vol1') },
  { volume: 2, dir: path.join(CONTENT_DIR, 'vol2') },
  { volume: 3, dir: path.join(CONTENT_DIR, 'vol3') },
];

/**
 * Natural comparator for sourceNumber such as 1, "122a", "122b", 123.
 */
function parseSourceNumber(sn) {
  const str = String(sn ?? '').trim();
  const match = str.match(/^(\d+)([a-zA-Z]*)$/);
  if (!match) {
    return { num: Number.MAX_SAFE_INTEGER, suffix: str };
  }
  return { num: Number.parseInt(match[1], 10), suffix: match[2].toLowerCase() };
}

function compareSourceNumbers(a, b) {
  const pa = parseSourceNumber(a);
  const pb = parseSourceNumber(b);
  if (pa.num !== pb.num) return pa.num - pb.num;
  return pa.suffix.localeCompare(pb.suffix, 'en');
}

function countSvgs(text) {
  if (!text) return 0;
  const matches = text.match(/<svg[\s>]/g);
  return matches ? matches.length : 0;
}

/**
 * Parse ### 選項 block into structured options, supporting multi-line content (e.g., Markdown tables).
 */
function parseOptions(optionsText) {
  if (!optionsText) return [];
  const lines = optionsText.split('\n');
  const options = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const optStart = line.match(/^-\s*\(([A-Za-z0-9]+)\)\s*(.*)$/);
    if (optStart) {
      if (current) {
        current.content = current.content.trim();
        options.push(current);
      }
      current = {
        label: optStart[1],
        content: optStart[2] || '',
      };
    } else if (current) {
      if (line.trim() === '' && current.content === '') {
        continue;
      }
      current.content = current.content ? `${current.content}\n${line}` : line;
    }
  }

  if (current) {
    current.content = current.content.trim();
    options.push(current);
  }

  return options;
}

function circledLabel(n) {
  const map = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
  return n >= 1 && n <= map.length ? map[n - 1] : `(${n})`;
}

/**
 * Generate a GSAT-style fill-in-the-blank template and expected blank answers
 * from a non-choice answer string.
 */
function buildFillTemplate(rawAnswer) {
  const blanks = [];
  const makeBlank = (expected, inMath) => {
    blanks.push(expected.trim());
    const idx = blanks.length;
    return inMath
      ? `{\\htmlClass{gsat-blank}{\\text{${idx}}}}`
      : `$\\htmlClass{gsat-blank}{\\text{${idx}}}$`;
  };

  // Strip parenthetical alternative forms e.g. （或 ...） from the template
  let src = String(rawAnswer || '')
    .replace(/（或[^）]+）/g, '')
    .replace(/\(或[^)]+\)/g, '')
    .trim();

  // Normalize -\frac{A}{B} -> \frac{-A}{B} so negative sign is inside numerator blank
  src = src.replace(/-\s*\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '\\frac{-$1}{$2}');

  let out = '';
  const mathRe = /\$(?!\$)((?:\\.|[^$\\])+?)\$/g;
  let last = 0;
  let m;

  const processMath = (expr) => {
    let res = '';
    let i = 0;
    while (i < expr.length) {
      if (expr[i] === '\\') {
        const cmd = expr.slice(i).match(/^\\[a-zA-Z]+/);
        if (cmd) {
          res += cmd[0];
          i += cmd[0].length;
          continue;
        }
      }
      // Keep identifier subscripts like x_0, y_0, a_1
      if (expr[i] === '_' && i > 0 && /[a-zA-Z]/.test(expr[i - 1])) {
        const sub = expr.slice(i).match(/^_(\d+|\{\d+\})/);
        if (sub) {
          res += sub[0];
          i += sub[0].length;
          continue;
        }
      }
      // Keep trailing "= 0" in general-form equations like 3x - 4y + 6 = 0
      const eqZero = expr.slice(i).match(/^=\s*0(?=$|[^.\d])/);
      if (eqZero && /[a-zA-Z}\]]\s*$/.test(res)) {
        res += eqZero[0];
        i += eqZero[0].length;
        continue;
      }
      // Unary minus followed by number
      const trimmedRes = res.trimEnd();
      const prevNonSpace = trimmedRes.slice(-1);
      const isUnaryPos =
        prevNonSpace === '' ||
        '=({,<>;:+-'.includes(prevNonSpace) ||
        /\\(le|ge|ne|approx|pm|mp|to|implies)$/.test(trimmedRes);
      if (expr[i] === '-' && isUnaryPos) {
        const numM = expr.slice(i).match(/^-\s*(\d+(?:\.\d+)?)/);
        if (numM) {
          res += makeBlank(`-${numM[1]}`, true);
          i += numM[0].length;
          continue;
        }
      }
      // Unsigned integer or decimal
      if (/\d/.test(expr[i])) {
        const numM = expr.slice(i).match(/^\d+(?:\.\d+)?/);
        if (numM) {
          res += makeBlank(numM[0], true);
          i += numM[0].length;
          continue;
        }
      }
      res += expr[i];
      i++;
    }
    return `$${res}$`;
  };

  const processText = (txt) => {
    // Keep sub-question prefixes like "(1) " at start, newline, or after Chinese semicolon/comma
    return txt.replace(/(^|\n|[；，]\s*)(\(\d+\))(\s*)|(\d+(?:\.\d+)?)/g, (full, pre, sub, sp, num) => {
      if (sub) return full;
      return makeBlank(num, false);
    });
  };

  while ((m = mathRe.exec(src)) !== null) {
    if (m.index > last) out += processText(src.slice(last, m.index));
    out += processMath(m[1]);
    last = m.index + m[0].length;
  }
  if (last < src.length) out += processText(src.slice(last));

  // Fallback for answers without digits
  if (blanks.length === 0) {
    if (/\\text\{[甲乙丙丁戊]\}/.test(src)) {
      out = src.replace(/\\text\{([甲乙丙丁戊])\}/g, (_, ch) => makeBlank(ch, true));
    } else if (/r_([A-E])/.test(src)) {
      out = src.replace(/r_([A-E])/g, (_, ch) => `r_{${makeBlank(ch, true)}}`);
    } else if (/^\$[a-e](\s*[<>]\s*[a-e])+\$$/.test(src.trim())) {
      out = src.replace(/([a-e])/g, (_, ch) => makeBlank(ch, true));
    } else {
      const clean = src.replace(/^\$|\$$/g, '').trim();
      out = makeBlank(clean, false);
    }
  }

  return { fillTemplate: out, fillBlanks: blanks };
}

/**
 * Parse a single section (原題 / 變體 A / 變體 B) into stem, options, answer, explanation, and interactiveMode.
 */
function parseSection(sectionBody, questionType) {
  const headingRegex = /^###\s+(選項|答案|解析)\s*$/gm;
  const markers = [];
  let match;
  while ((match = headingRegex.exec(sectionBody)) !== null) {
    markers.push({
      name: match[1],
      index: match.index,
      contentStart: match.index + match[0].length,
    });
  }

  const stemEnd = markers.length > 0 ? markers[0].index : sectionBody.length;
  const stem = sectionBody.slice(0, stemEnd).trim();

  let rawOptions = '';
  let answer = '';
  let explanation = '';

  for (let i = 0; i < markers.length; i++) {
    const cur = markers[i];
    const nextStart = i + 1 < markers.length ? markers[i + 1].index : sectionBody.length;
    const chunk = sectionBody.slice(cur.contentStart, nextStart).trim();
    if (cur.name === '選項') rawOptions = chunk;
    else if (cur.name === '答案') answer = chunk;
    else if (cur.name === '解析') explanation = chunk;
  }

  const options = parseOptions(rawOptions);

  let interactiveMode = answer.includes('證明見解析') ? 'proof' : 'fill';
  let correctOptions = [];

  if (options.length > 0 && /^(\([A-Za-z0-9]+\)[\s、,，]*)+$/.test(answer)) {
    const labelMatches = answer.match(/\(([A-Za-z0-9]+)\)/g) || [];
    correctOptions = labelMatches.map((m) => m.slice(1, -1));
    if (correctOptions.length > 0) {
      interactiveMode = questionType === '多選' ? 'multi' : 'single';
    }
  }

  const result = {
    stem,
    answer,
    explanation,
    interactiveMode,
  };

  if (options.length > 0) {
    result.options = options;
  }
  if (correctOptions.length > 0) {
    result.correctOptions = correctOptions;
  }
  if (interactiveMode === 'fill') {
    const { fillTemplate, fillBlanks } = buildFillTemplate(answer);
    result.fillTemplate = fillTemplate;
    result.fillBlanks = fillBlanks;
  }

  return result;
}

/**
 * Strip LaTeX / SVG / Markdown syntax for concise searchText indexing.
 */
function toSearchSnippet(text, maxLen = 280) {
  if (!text) return '';
  return text
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Produce a math-safe preview string (<= maxLen) without splitting inside $...$ expressions.
 */
function toMathPreview(stem, maxLen = 160) {
  if (!stem) return '';
  const normalized = stem
    .replace(/<svg[\s\S]*?<\/svg>/g, '［附圖］')
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => `$${expr.trim()}$`)
    .replace(/\s+/g, ' ')
    .trim();

  if (normalized.length <= maxLen) return normalized;

  const mathRegex = /\$(?!\$)((?:\\.|[^$\\])+?)\$/g;
  const parts = [];
  let lastIndex = 0;
  let m;
  while ((m = mathRegex.exec(normalized)) !== null) {
    if (m.index > lastIndex) {
      parts.push({ type: 'text', value: normalized.slice(lastIndex, m.index) });
    }
    parts.push({ type: 'math', value: m[0] });
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < normalized.length) {
    parts.push({ type: 'text', value: normalized.slice(lastIndex) });
  }

  let out = '';
  let truncated = false;
  for (const part of parts) {
    if (out.length + part.value.length <= maxLen) {
      out += part.value;
    } else {
      if (part.type === 'text') {
        const remaining = maxLen - out.length;
        if (remaining > 0) out += part.value.slice(0, remaining);
      }
      truncated = true;
      break;
    }
  }

  return truncated ? `${out.trimEnd()}…` : out;
}

function main() {
  const questions = [];
  const errors = [];
  let svgCount = 0;
  let variantCount = 0;

  for (const { volume, dir } of VOLUME_DIRS) {
    if (!fs.existsSync(dir)) {
      errors.push(`Missing directory: ${dir}`);
      continue;
    }
    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const file of files) {
      const filePath = path.join(dir, file);
      const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
      const blocks = raw
        .split(/\n===\n|^===\n|\n===$/m)
        .map((b) => b.trim())
        .filter(Boolean);

      for (let idx = 0; idx < blocks.length; idx++) {
        const block = blocks[idx];
        if (!block.startsWith('---')) {
          errors.push(`${file} block #${idx + 1}: missing leading YAML frontmatter`);
          continue;
        }

        const fmEnd = block.indexOf('\n---', 3);
        if (fmEnd === -1) {
          errors.push(`${file} block #${idx + 1}: unclosed YAML frontmatter`);
          continue;
        }

        const fmRaw = block.slice(4, fmEnd);
        const body = block.slice(fmEnd + 4).trim();

        let meta;
        try {
          meta = yaml.load(fmRaw);
        } catch (err) {
          errors.push(`${file} block #${idx + 1}: YAML parse error: ${err.message}`);
          continue;
        }

        if (!meta || !meta.id) {
          errors.push(`${file} block #${idx + 1}: missing id in YAML`);
          continue;
        }

        const sectionParts = body.split(/^##\s+/m).filter((s) => s.trim().length > 0);
        let original = null;
        const variants = [];

        for (const sec of sectionParts) {
          const nlIdx = sec.indexOf('\n');
          const headerLine = (nlIdx === -1 ? sec : sec.slice(0, nlIdx)).trim();
          const secBody = (nlIdx === -1 ? '' : sec.slice(nlIdx + 1)).trim();

          if (headerLine === '原題') {
            original = parseSection(secBody, meta.questionType);
          } else {
            const varMatch = headerLine.match(/^變體\s+([AB])\s*\|\s*(.+)$/);
            if (varMatch) {
              const parsed = parseSection(secBody, meta.questionType);
              variants.push({
                key: varMatch[1],
                title: varMatch[2].trim(),
                ...parsed,
              });
              variantCount++;
            } else {
              errors.push(`${meta.id} (${file}): unexpected section header "## ${headerLine}"`);
            }
          }
        }

        if (!original) {
          errors.push(`${meta.id} (${file}): missing "## 原題" section`);
          continue;
        }

        const blockSvgCount = countSvgs(body);
        svgCount += blockSvgCount;

        const qObj = {
          id: String(meta.id),
          sourceNumber: meta.sourceNumber,
          volume: Number(meta.volume ?? volume),
          chapter: String(meta.chapter ?? ''),
          questionType: String(meta.questionType ?? ''),
          category: String(meta.category ?? ''),
          topics: Array.isArray(meta.topics) ? meta.topics.map(String) : [],
          keywords: Array.isArray(meta.keywords) ? meta.keywords.map(String) : [],
          difficulty: Number(meta.difficulty ?? 3),
          needsReview: Boolean(meta.needsReview),
          teacherTip: String(meta.teacherTip ?? ''),
          hasSvg: blockSvgCount > 0,
          original,
          variants,
        };

        questions.push(qObj);
      }
    }
  }

  // Sort naturally by volume, then sourceNumber
  questions.sort((a, b) => {
    if (a.volume !== b.volume) return a.volume - b.volume;
    return compareSourceNumbers(a.sourceNumber, b.sourceNumber);
  });

  // Check unique IDs
  const idSet = new Set(questions.map((q) => q.id));
  if (idSet.size !== questions.length) {
    errors.push(`Duplicate question IDs detected: ${questions.length} total vs ${idSet.size} unique`);
  }

  // Build dynamic metadata
  const volumes = [...new Set(questions.map((q) => q.volume))].sort((a, b) => a - b);
  const chaptersSet = new Set();
  const chaptersByVolume = {};
  const questionTypesSet = new Set();

  for (const v of volumes) {
    chaptersByVolume[String(v)] = [];
  }

  for (const q of questions) {
    chaptersSet.add(q.chapter);
    questionTypesSet.add(q.questionType);
    const vKey = String(q.volume);
    if (!chaptersByVolume[vKey].includes(q.chapter)) {
      chaptersByVolume[vKey].push(q.chapter);
    }
  }

  const chapters = [...chaptersSet];
  const questionTypes = [...questionTypesSet];

  const indexItems = questions.map((q) => {
    const item = {
      id: q.id,
      sourceNumber: q.sourceNumber,
      volume: q.volume,
      chapter: q.chapter,
      questionType: q.questionType,
      category: q.category,
      topics: q.topics,
      keywords: q.keywords,
      difficulty: q.difficulty,
      variantTitles: q.variants.map((v) => v.title),
      preview: toMathPreview(q.original.stem, 160),
    };
    if (q.needsReview) item.needsReview = true;
    if (q.hasSvg) item.hasSvg = true;
    return item;
  });

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Compile study notes (content/notes/*.md)
  const NOTES_DIR = path.join(CONTENT_DIR, 'notes');
  const noteMap = new Map();
  let noteSvgCount = 0;

  if (!fs.existsSync(NOTES_DIR)) {
    errors.push(`Missing notes directory: ${NOTES_DIR}`);
  } else {
    const noteFiles = fs
      .readdirSync(NOTES_DIR)
      .filter((f) => f.endsWith('.md'))
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const file of noteFiles) {
      const filePath = path.join(NOTES_DIR, file);
      const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
      const blocks = raw
        .split(/\n===\n|^===\n|\n===$/m)
        .map((b) => b.trim())
        .filter(Boolean);

      for (let idx = 0; idx < blocks.length; idx++) {
        const block = blocks[idx];
        if (!block.startsWith('---')) {
          errors.push(`notes/${file} block #${idx + 1}: missing leading YAML frontmatter`);
          continue;
        }
        const fmEnd = block.indexOf('\n---', 3);
        if (fmEnd === -1) {
          errors.push(`notes/${file} block #${idx + 1}: unclosed YAML frontmatter`);
          continue;
        }
        const fmRaw = block.slice(4, fmEnd);
        const body = block.slice(fmEnd + 4).trim();

        let meta;
        try {
          meta = yaml.load(fmRaw);
        } catch (err) {
          errors.push(`notes/${file} block #${idx + 1}: YAML parse error: ${err.message}`);
          continue;
        }

        if (!meta || !meta.id) {
          errors.push(`notes/${file} block #${idx + 1}: missing id in YAML`);
          continue;
        }

        const noteId = String(meta.id);
        const noteNum = Number(meta.noteNumber);
        const kw = Array.isArray(meta.keywords) ? meta.keywords.map(String) : [];
        const hasDiag = Boolean(meta.hasDiagram);
        const blockSvgs = countSvgs(body);
        noteSvgCount += blockSvgs;

        if (noteId.endsWith('-cont')) {
          const baseId = noteId.replace(/-cont$/, '');
          const base = noteMap.get(baseId);
          if (!base) {
            errors.push(`notes/${file}: continuation block ${noteId} missing base ${baseId}`);
            continue;
          }
          base.content = `${base.content}\n\n${body}`;
          base.keywords = [...new Set([...base.keywords, ...kw])];
          base.hasDiagram = Boolean(base.hasDiagram || hasDiag);
          base.svgCount += blockSvgs;
          base.searchText = toSearchSnippet(base.content, 600);
        } else {
          if (noteMap.has(noteId)) {
            errors.push(`notes/${file}: duplicate note id ${noteId}`);
            continue;
          }
          noteMap.set(noteId, {
            id: noteId,
            noteNumber: noteNum,
            title: String(meta.title ?? ''),
            chapter: String(meta.chapter ?? ''),
            keywords: kw,
            hasDiagram: hasDiag,
            svgCount: blockSvgs,
            content: body,
            searchText: toSearchSnippet(body, 600),
          });
        }
      }
    }
  }

  const notes = [...noteMap.values()].sort((a, b) => a.noteNumber - b.noteNumber);
  const noteChapters = [...new Set(notes.map((n) => n.chapter))];

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'notes.json'),
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      stats: {
        noteCount: notes.length,
        svgCount: noteSvgCount,
        chapterCount: noteChapters.length,
      },
      chapters: noteChapters,
      notes,
    }),
    'utf8'
  );

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    stats: {
      originalCount: questions.length,
      variantCount,
      totalCount: questions.length + variantCount,
      svgCount,
      noteCount: notes.length,
      noteSvgCount,
      errorCount: errors.length,
    },
    volumes,
    chapters,
    chaptersByVolume,
    questionTypes,
    noteChapters,
    items: indexItems,
  };

  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.json'), JSON.stringify(indexPayload), 'utf8');
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'index-first.json'),
    JSON.stringify({ ...indexPayload, isPartial: true, items: indexItems.slice(0, 20) }),
    'utf8'
  );

  // Generate sitemap.xml for search engine indexing
  const BASE_URL = 'https://qumen-math-bible.pages.dev';
  const staticUrls = ['/', '/notes', '/practice', '/stats'];
  const allUrls = [
    ...staticUrls.map((p) => `${BASE_URL}${p}`),
    ...questions.map((q) => `${BASE_URL}/q/${encodeURIComponent(q.id)}`),
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  for (const v of volumes) {
    const volQuestions = questions.filter((q) => q.volume === v);
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `vol${v}.json`),
      JSON.stringify({ volume: v, questions: volQuestions }),
      'utf8'
    );
  }

  console.log('=== 《瞿門秘笈》題庫與重點整理編譯驗證統計 ===');
  console.log(`原題數量 (Original) : ${questions.length}`);
  console.log(`變體數量 (Variants) : ${variantCount}`);
  console.log(`總題量   (Total)    : ${questions.length + variantCount}`);
  console.log(`題庫 SVG (Q SVGs)   : ${svgCount}`);
  console.log(`重點條目 (Notes)    : ${notes.length}`);
  console.log(`重點 SVG (N SVGs)   : ${noteSvgCount}`);
  console.log(`重點章節 (N Chaps)  : ${noteChapters.length}`);
  console.log(`解析失敗 (Errors)   : ${errors.length}`);
  console.log(`不重複 ID (Unique)  : ${idSet.size}`);
  console.log(`動態章節數 (Chaps)  : ${chapters.length}`);

  if (errors.length > 0) {
    console.error('\n解析錯誤清單：');
    for (const e of errors) console.error(' -', e);
    process.exit(1);
  }

  let zeroBlankFillSections = 0;
  let fillTemplateKatexErrors = 0;
  for (const q of questions) {
    const allSecs = [q.original, ...q.variants];
    for (const s of allSecs) {
      if (s.interactiveMode === 'fill') {
        if (!s.fillBlanks || s.fillBlanks.length === 0) {
          zeroBlankFillSections++;
        }
        const mathRe = /\$(?!\$)((?:\\.|[^$\\\n])+?)\$/g;
        let m;
        while ((m = mathRe.exec(s.fillTemplate || '')) !== null) {
          try {
            katex.renderToString(m[1].trim(), {
              displayMode: false,
              throwOnError: true,
              strict: false,
              trust: (ctx) => ctx.command === '\\htmlClass',
            });
          } catch (err) {
            fillTemplateKatexErrors++;
            if (fillTemplateKatexErrors <= 5) {
              console.error(`KaTeX error in ${q.id}: ${err.message} | expr: ${m[1]}`);
            }
          }
        }
      }
    }
  }

  // Strict assertions required by spec
  const assertions = [
    ['原題 = 797', questions.length === 797],
    ['變體 = 1594', variantCount === 1594],
    ['題庫 SVG = 206', svgCount === 206],
    ['重點條目 = 64', notes.length === 64],
    ['重點 SVG = 40', noteSvgCount === 40],
    ['無空格填充題 = 0', zeroBlankFillSections === 0],
    ['填充公式 KaTeX 錯誤 = 0', fillTemplateKatexErrors === 0],
    ['解析失敗 = 0', errors.length === 0],
    ['不重複 ID = 797', idSet.size === 797],
  ];

  const failed = assertions.filter(([, ok]) => !ok);
  if (failed.length > 0) {
    console.error('\n斷言檢查失敗：', failed.map(([name]) => name).join(', '));
    process.exit(1);
  }

  console.log('所有斷言驗證通過 (ALL ASSERTIONS PASSED)!');
}

main();
