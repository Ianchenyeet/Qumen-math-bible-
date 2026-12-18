import { BASE_URL, handleOptions, jsonResponse } from '../../_lib/qumen';

export async function onRequestOptions() {
  return handleOptions();
}

export async function onRequestGet() {
  return jsonResponse({
    openapi: '3.1.0',
    info: {
      title: '《瞿門秘笈》高中數學題庫與重點整理 API',
      version: '1.0.0',
      description:
        '公開高中數學互動題庫 API（797 原題、1,594 變體、64 條數 A 重點整理），支援搜尋題目、隨機組卷與仿學測自動批改。',
    },
    servers: [{ url: BASE_URL }],
    paths: {
      '/api/questions': {
        get: {
          operationId: 'searchQuestions',
          summary: '搜尋與篩選題目',
          parameters: [
            { name: 'q', in: 'query', schema: { type: 'string' }, description: '關鍵字或題號' },
            { name: 'volume', in: 'query', schema: { type: 'integer', enum: [1, 2, 3] } },
            { name: 'chapter', in: 'query', schema: { type: 'string' } },
            { name: 'type', in: 'query', schema: { type: 'string', enum: ['choice', '單選', '多選', '填充', '計算'] } },
            { name: 'difficulty', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 5 } },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20, maximum: 50 } },
            { name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } },
          ],
          responses: { '200': { description: '題目搜尋結果' } },
        },
      },
      '/api/questions/{id}': {
        get: {
          operationId: 'getQuestion',
          summary: '取得單題完整資料（含原題、變體 A/B、答案與詳解）',
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' }, example: 'V1-022' },
            { name: 'version', in: 'query', schema: { type: 'string', enum: ['original', 'A', 'B'] } },
          ],
          responses: { '200': { description: '單題完整資料' } },
        },
      },
      '/api/notes': {
        get: {
          operationId: 'searchNotes',
          summary: '搜尋 64 條數 A 核心重點整理',
          parameters: [
            { name: 'q', in: 'query', schema: { type: 'string' } },
            { name: 'chapter', in: 'query', schema: { type: 'string' } },
            { name: 'hasDiagram', in: 'query', schema: { type: 'boolean' } },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20, maximum: 64 } },
          ],
          responses: { '200': { description: '重點整理清單' } },
        },
      },
      '/api/exam/generate': {
        post: {
          operationId: 'generateExam',
          summary: '依條件隨機組一份不重複模擬考卷',
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    volumes: { type: 'array', items: { type: 'integer' } },
                    chapters: { type: 'array', items: { type: 'string' } },
                    types: { type: 'array', items: { type: 'string' } },
                    count: { type: 'integer', default: 10, maximum: 50 },
                    includeVariants: { type: 'boolean', default: true },
                    includeAnswers: { type: 'boolean', default: false },
                  },
                },
              },
            },
          },
          responses: { '200': { description: '生成的模擬考卷與分享連結' } },
        },
      },
      '/api/exam/resolve': {
        get: {
          operationId: 'resolveExam',
          summary: '解析分享考卷連結的 ?items= 參數為完整題目清單',
          parameters: [
            { name: 'items', in: 'query', required: true, schema: { type: 'string' } },
          ],
          responses: { '200': { description: '考卷題目明細' } },
        },
      },
      '/api/exam/grade': {
        post: {
          operationId: 'gradeExam',
          summary: '批改考卷並回傳仿學測總分、逐題對錯與詳解',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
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
                          userChoice: { type: 'array', items: { type: 'string' } },
                          userBlanks: { type: 'array', items: { type: 'string' } },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          responses: { '200': { description: '批改結果與逐題詳解' } },
        },
      },
    },
  });
}
