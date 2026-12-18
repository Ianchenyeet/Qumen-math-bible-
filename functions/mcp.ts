import {
  BASE_URL,
  findQuestionById,
  generateExamData,
  gradeExamData,
  handleOptions,
  jsonResponse,
  resolveSection,
  searchNotesData,
  searchQuestions,
  type ExamVersion,
  type PagesContext,
} from './_lib/qumen';

const TOOLS = [
  {
    name: 'search_questions',
    description:
      'Search and filter Taiwan High School Math (數A) questions in 《瞿門秘笈》 (797 original questions across Volumes 1-3).',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Keyword, topic, or question ID (e.g. V1-022, 餘式)' },
        volume: { type: 'integer', enum: [1, 2, 3], description: 'Volume number (1, 2, or 3)' },
        chapter: { type: 'string', description: 'Chapter name (e.g. 三角函數, 直線與圓, 多項式函數)' },
        type: { type: 'string', enum: ['choice', '單選', '多選', '填充', '計算'] },
        difficulty: { type: 'integer', minimum: 1, maximum: 5 },
        limit: { type: 'integer', default: 10, maximum: 50 },
      },
    },
  },
  {
    name: 'get_question',
    description:
      'Fetch the complete question, options, GSAT fill-in template, official answer, teacherTip, and step-by-step explanation for a question ID.',
    inputSchema: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'string', description: 'Question ID such as V1-022 or V2-122a' },
        version: {
          type: 'string',
          enum: ['original', 'A', 'B'],
          description: 'Optional specific version to isolate',
        },
      },
    },
  },
  {
    name: 'search_notes',
    description:
      'Search the 64 core 數A study notes (《瞿門秘笈：重點整理》) across 16 chapters.',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Keyword, formula name, or note number (e.g. 29, 圓)' },
        chapter: { type: 'string', description: 'Chapter name' },
        hasDiagram: { type: 'boolean', description: 'Only return notes with SVG diagrams' },
        limit: { type: 'integer', default: 10, maximum: 64 },
      },
    },
  },
  {
    name: 'generate_exam',
    description:
      'Generate a non-repeating random mock exam paper from 《瞿門秘笈》 (up to 2,391 items including variants A/B) and return a shareable web URL.',
    inputSchema: {
      type: 'object',
      properties: {
        volumes: { type: 'array', items: { type: 'integer', enum: [1, 2, 3] } },
        chapters: { type: 'array', items: { type: 'string' } },
        types: { type: 'array', items: { type: 'string', enum: ['choice', 'fill', 'calc'] } },
        count: { type: 'integer', default: 10, minimum: 1, maximum: 50 },
        includeVariants: { type: 'boolean', default: true },
        includeAnswers: { type: 'boolean', default: false },
      },
    },
  },
  {
    name: 'grade_exam',
    description:
      'Grade a student’s answers for one or more questions using GSAT rules (including 5-option multi-choice partial credit) and return explanations for tutoring.',
    inputSchema: {
      type: 'object',
      required: ['items'],
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            required: ['questionId'],
            properties: {
              questionId: { type: 'string' },
              version: { type: 'string', enum: ['original', 'A', 'B'], default: 'original' },
              userChoice: {
                type: 'array',
                items: { type: 'string' },
                description: 'Selected choice labels, e.g. ["1", "3"]',
              },
              userBlanks: {
                type: 'array',
                items: { type: 'string' },
                description: 'Ordered GSAT blank entries, e.g. ["2", "-1"]',
              },
            },
          },
        },
      },
    },
  },
];

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet() {
  return jsonResponse({
    name: 'qumen-math-mcp',
    version: '1.0.0',
    transport: 'streamable-http',
    endpoint: `${BASE_URL}/mcp`,
    aiGuide: `${BASE_URL}/llms.txt`,
    tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
  });
}

export async function onRequestPost(ctx: PagesContext) {
  let reqBody: {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  };

  try {
    reqBody = await ctx.request.json();
  } catch {
    return jsonResponse(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } },
      400
    );
  }

  const id = reqBody.id ?? null;
  const method = reqBody.method ?? '';

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return new Response(null, { status: 202, headers: handleOptions().headers });
  }

  if (method === 'initialize') {
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'qumen-math-mcp', version: '1.0.0' },
        instructions:
          'You are connected to 《瞿門秘笈》 High School Math Question Bank (797 original questions, 1,594 variants, 64 數A study notes). Use search_questions / get_question / search_notes / generate_exam / grade_exam to help the student practice, grade, and understand solutions.',
      },
    });
  }

  if (method === 'ping') {
    return jsonResponse({ jsonrpc: '2.0', id, result: {} });
  }

  if (method === 'tools/list') {
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: { tools: TOOLS },
    });
  }

  if (method === 'tools/call') {
    const params = reqBody.params ?? {};
    const toolName = String(params.name ?? '');
    const args = (params.arguments ?? {}) as Record<string, unknown>;

    try {
      let data: unknown;

      if (toolName === 'search_questions') {
        data = await searchQuestions(ctx, {
          q: typeof args.q === 'string' ? args.q : undefined,
          volume: typeof args.volume === 'number' ? args.volume : undefined,
          chapter: typeof args.chapter === 'string' ? args.chapter : undefined,
          type: typeof args.type === 'string' ? args.type : undefined,
          difficulty: typeof args.difficulty === 'number' ? args.difficulty : undefined,
          limit: typeof args.limit === 'number' ? args.limit : 10,
        });
      } else if (toolName === 'get_question') {
        const qId = String(args.id ?? '');
        const question = await findQuestionById(ctx, qId);
        if (!question) {
          return jsonResponse({
            jsonrpc: '2.0',
            id,
            result: {
              isError: true,
              content: [{ type: 'text', text: `Question ${qId} not found.` }],
            },
          });
        }
        const ver =
          args.version === 'original' || args.version === 'A' || args.version === 'B'
            ? (args.version as ExamVersion)
            : null;
        data = ver
          ? {
              id: question.id,
              volume: question.volume,
              chapter: question.chapter,
              questionType: question.questionType,
              teacherTip: question.teacherTip,
              version: ver,
              section: resolveSection(question, ver),
              webUrl: `${BASE_URL}/q/${encodeURIComponent(question.id)}?v=${ver}`,
            }
          : { ...question, webUrl: `${BASE_URL}/q/${encodeURIComponent(question.id)}` };
      } else if (toolName === 'search_notes') {
        data = await searchNotesData(ctx, {
          q: typeof args.q === 'string' ? args.q : undefined,
          chapter: typeof args.chapter === 'string' ? args.chapter : undefined,
          hasDiagram: typeof args.hasDiagram === 'boolean' ? args.hasDiagram : undefined,
          limit: typeof args.limit === 'number' ? args.limit : 10,
        });
      } else if (toolName === 'generate_exam') {
        data = await generateExamData(ctx, {
          volumes: Array.isArray(args.volumes) ? (args.volumes as number[]) : undefined,
          chapters: Array.isArray(args.chapters) ? (args.chapters as string[]) : undefined,
          types: Array.isArray(args.types) ? (args.types as string[]) : undefined,
          count: typeof args.count === 'number' ? args.count : 10,
          includeVariants:
            typeof args.includeVariants === 'boolean' ? args.includeVariants : true,
          includeAnswers:
            typeof args.includeAnswers === 'boolean' ? args.includeAnswers : false,
        });
      } else if (toolName === 'grade_exam') {
        const items = Array.isArray(args.items) ? args.items : [];
        data = await gradeExamData(
          ctx,
          items as Array<{
            questionId: string;
            version?: ExamVersion;
            userChoice?: string[];
            userBlanks?: string[];
          }>
        );
      } else {
        return jsonResponse({
          jsonrpc: '2.0',
          id,
          error: { code: -32601, message: `Unknown tool: ${toolName}` },
        });
      }

      return jsonResponse({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
        },
      });
    } catch (err) {
      return jsonResponse({
        jsonrpc: '2.0',
        id,
        result: {
          isError: true,
          content: [
            { type: 'text', text: err instanceof Error ? err.message : 'Tool execution failed' },
          ],
        },
      });
    }
  }

  return jsonResponse({
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  });
}
