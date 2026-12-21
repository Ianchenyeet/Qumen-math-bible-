import { useState } from 'react';
import { Check, Copy, Cpu, ExternalLink, FileCode2, Link2 } from 'lucide-react';
import { SealStamp } from '../components/SealStamp';

const MCP_CONFIG_SNIPPET = `{
  "mcpServers": {
    "qumen-math": {
      "type": "http",
      "url": "https://qumen-math-bible.pages.dev/mcp"
    }
  }
}`;

export function ApiDocsPage() {
  const [copiedMcp, setCopiedMcp] = useState(false);

  const copyConfig = async () => {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG_SNIPPET);
      setCopiedMcp(true);
      window.setTimeout(() => setCopiedMcp(false), 2000);
    } catch {
      window.prompt('複製 MCP 設定 JSON：', MCP_CONFIG_SNIPPET);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <section className="classical-frame classical-corner-frame rounded-md p-6 sm:p-8 space-y-3">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SealStamp text="串接" size="sm" variant="outline" />
              <span className="text-xs font-serif-tc text-[var(--text-muted)]">
                公開 API · 遠端 MCP Server · AI 自動讀取支援
              </span>
            </div>
            <h1 className="font-serif-tc text-xl sm:text-2xl font-bold tracking-wider">
              將《瞿門秘笈》接到你自己的 AI
            </h1>
          </div>
          <Cpu className="w-7 h-7 text-[var(--mineral-blue)] shrink-0" />
        </div>

        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          本站提供免費、免金鑰的公開 REST API 與遠端 MCP（Model Context Protocol）端點，支援{' '}
          <strong className="text-[var(--text-ink)]">Claude、ChatGPT、Cursor、Antigravity、Gemini CLI</strong>{' '}
          等工具使用你自己的 AI 幫你抓題目、組模擬考卷、批改並一對一講解解析。
        </p>
      </section>

      {/* Remote MCP Section */}
      <section className="classical-frame rounded-md p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-tc text-lg font-bold">一、遠端 MCP Server 設定（推薦）</h2>
          <code className="text-xs px-2.5 py-1 rounded-sm bg-[var(--bg-subtle)] border border-[var(--border-ink)] text-[var(--mineral-blue)]">
            https://qumen-math-bible.pages.dev/mcp
          </code>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          將下方設定貼進支援遠端 HTTP MCP 的用戶端設定檔，即可直接呼叫{' '}
          <code>search_questions</code>、<code>get_question</code>、<code>search_notes</code>、
          <code>generate_exam</code> 與 <code>grade_exam</code> 等 5 項工具：
        </p>
        <div className="relative">
          <pre className="p-4 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/60 text-xs font-mono overflow-x-auto leading-relaxed">
            {MCP_CONFIG_SNIPPET}
          </pre>
          <button
            type="button"
            onClick={copyConfig}
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-xs font-serif-tc cursor-pointer hover:bg-[var(--bg-subtle)]"
          >
            {copiedMcp ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                <span className="text-[var(--jade-green)]">已複製</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>複製設定</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Shared Link + AI Discovery */}
      <section className="classical-frame rounded-md p-6 space-y-3">
        <h2 className="font-serif-tc text-lg font-bold flex items-center gap-2">
          <Link2 className="w-4 h-4 text-[var(--gold-ochre)]" />
          <span>二、直接把題目／考卷連結傳給 AI</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          每個單題連結（如 <code>/q/V1-022?v=A</code>）與分享考卷連結（<code>/practice?items=...</code>）都內建語意化題目內容與{' '}
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--mineral-blue)] underline"
          >
            /llms.txt
          </a>{' '}
          指引。具備網頁瀏覽能力的 AI 讀取你傳的連結後，即可直接知道題目內容與 API 用法。
          若你的 AI 無法上網，也可以在題卡上直接按{' '}
          <strong className="text-[var(--text-ink)]">「複製給 AI 講解」</strong> 一鍵貼入對話框。
        </p>
      </section>

      {/* REST API & OpenAPI */}
      <section className="classical-frame rounded-md p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-tc text-lg font-bold flex items-center gap-2">
            <FileCode2 className="w-4 h-4 text-[var(--seal-red)]" />
            <span>三、公開 REST API 與 OpenAPI 規格</span>
          </h2>
          <div className="flex items-center gap-3 text-xs">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--mineral-blue)] hover:underline"
            >
              <span>llms.txt</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="/api/openapi.json"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--mineral-blue)] hover:underline"
            >
              <span>openapi.json</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-ink)] text-left font-serif-tc text-[var(--text-muted)]">
                <th className="py-2 pr-3">端點</th>
                <th className="py-2">用途說明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-ink)]/60">
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/questions</td>
                <td className="py-2.5 text-[var(--text-muted)]">
                  依冊別、章節、題型、難度與關鍵字搜尋題目
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/questions/:id</td>
                <td className="py-2.5 text-[var(--text-muted)]">
                  取得單題原題、變體 A/B、填充格式、答案與詳解
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/notes</td>
                <td className="py-2.5 text-[var(--text-muted)]">搜尋 64 條數 A 核心重點整理</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">POST /api/exam/generate</td>
                <td className="py-2.5 text-[var(--text-muted)]">隨機組卷並產生可分享考卷連結</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/exam/resolve</td>
                <td className="py-2.5 text-[var(--text-muted)]">解析分享考卷連結的題目明細</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">POST /api/exam/grade</td>
                <td className="py-2.5 text-[var(--text-muted)]">
                  批改作答並回傳仿學測分數與逐題詳解
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/stats</td>
                <td className="py-2.5 text-[var(--text-muted)]">
                  取得全站累積解題數、答對／答錯數統計
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-mono text-xs">GET /api/leaderboard</td>
                <td className="py-2.5 text-[var(--text-muted)]">
                  取得公開江湖修為排行榜前 50 名
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
