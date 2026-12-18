import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Bookmark, CheckCircle2, Download, Shuffle, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportProgressJson, validateImportedProgress } from '../lib/storage';

export function StatsPage() {
  const {
    indexData,
    progress,
    notesProgress,
    examHistory,
    replaceProgress,
    mergeProgress,
    clearProgress,
  } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const summary = useMemo(() => {
    const total = indexData?.stats.originalCount ?? 797;
    let mastered = 0;
    let wrong = 0;
    let bookmarked = 0;
    for (const st of Object.values(progress)) {
      if (st.mastered) mastered++;
      if (st.wrong) wrong++;
      if (st.bookmarked) bookmarked++;
    }
    const touched = Object.keys(progress).length;
    return { total, mastered, wrong, bookmarked, unseen: Math.max(0, total - touched) };
  }, [indexData, progress]);

  const chapterStats = useMemo(() => {
    if (!indexData) return [];
    const map = new Map<string, { total: number; mastered: number; wrong: number }>();
    for (const item of indexData.items) {
      const cur = map.get(item.chapter) ?? { total: 0, mastered: 0, wrong: 0 };
      cur.total++;
      const st = progress[item.id];
      if (st?.mastered) cur.mastered++;
      if (st?.wrong) cur.wrong++;
      map.set(item.chapter, cur);
    }
    return [...map.entries()].map(([chapter, data]) => ({ chapter, ...data }));
  }, [indexData, progress]);

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = validateImportedProgress(parsed);
      if (!valid) {
        setNotice({ type: 'err', text: '匯入失敗：JSON 格式不符合《瞿門秘笈》備份格式。' });
        return;
      }
      const qCount = Object.keys(valid.progress).length;
      const nCount = Object.keys(valid.notesProgress).length;
      const eCount = valid.examHistory.length;
      if (
        window.confirm(
          `偵測到 ${qCount} 筆題庫紀錄、${nCount} 筆重點紀錄與 ${eCount} 份考卷紀錄。按「確定」合併至現有進度，按「取消」則略過。`
        )
      ) {
        mergeProgress(valid.progress, valid.notesProgress, valid.examHistory);
        setNotice({
          type: 'ok',
          text: `成功匯入並合併 ${qCount} 筆題庫紀錄、${nCount} 筆重點紀錄與 ${eCount} 份考卷紀錄。`,
        });
      }
    } catch {
      setNotice({ type: 'err', text: '匯入失敗：無法解析 JSON 檔案。' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleClear = () => {
    if (window.confirm('確定要清除所有本機修習進度（已熟練、錯題本、珍藏）嗎？此動作無法復原。')) {
      clearProgress();
      replaceProgress({});
      setNotice({ type: 'ok', text: '已重設所有本機修習進度。' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="classical-frame rounded-md p-4">
          <div className="text-xs font-serif-tc text-[var(--text-muted)] mb-1">總題數（原題）</div>
          <div className="text-2xl font-serif-tc font-bold">{summary.total}</div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            含變體共 {indexData?.stats.totalCount ?? 2391} 題
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--jade-green)]">
          <div className="text-xs font-serif-tc text-[var(--jade-green)] mb-1 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            已熟練
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--jade-green)]">
            {summary.mastered}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            完成率 {Math.round((summary.mastered / Math.max(1, summary.total)) * 100)}%
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--seal-red)]">
          <div className="text-xs font-serif-tc text-[var(--seal-red)] mb-1 flex items-center gap-1 font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            錯題本
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--seal-red)]">
            {summary.wrong}
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="text-xs text-[var(--text-muted)]">待複習題目</span>
            {summary.wrong > 0 && (
              <Link
                to="/practice?pool=wrong"
                className="inline-flex items-center gap-1 text-[11px] font-serif-tc font-semibold text-[var(--seal-red)] hover:underline"
              >
                <Shuffle className="w-3 h-3" />
                <span>一鍵特訓</span>
              </Link>
            )}
          </div>
        </div>

        <div className="classical-frame rounded-md p-4 border-l-[3px] border-l-[var(--gold-ochre)]">
          <div className="text-xs font-serif-tc text-[var(--gold-ochre)] mb-1 flex items-center gap-1 font-semibold">
            <Bookmark className="w-3.5 h-3.5" />
            已珍藏
          </div>
          <div className="text-2xl font-serif-tc font-bold text-[var(--gold-ochre)]">
            {summary.bookmarked}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-1">重點書籤</div>
        </div>
      </div>

      {/* Backup / Restore */}
      <div className="classical-frame rounded-md p-5 space-y-3">
        <h2 className="text-base font-serif-tc font-bold">修習進度備份與還原（LocalStorage）</h2>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          本網站為純靜態架構，你的練習紀錄僅儲存於目前瀏覽器。建議定期匯出 JSON 備份，或在其他裝置匯入接續刷題。
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => exportProgressJson(progress, notesProgress, examHistory)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-sm font-serif-tc cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>匯出進度 JSON</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-sm font-serif-tc cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>匯入進度 JSON</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[var(--seal-red)]/50 text-[var(--seal-red)] hover:bg-[var(--seal-red)]/10 text-sm font-serif-tc cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>清除本機進度</span>
          </button>
        </div>

        {notice && (
          <div
            className={`text-xs px-3 py-2 rounded-sm border ${
              notice.type === 'ok'
                ? 'border-[var(--jade-green)]/40 bg-[var(--jade-green)]/10 text-[var(--jade-green)]'
                : 'border-[var(--seal-red)]/40 bg-[var(--seal-red)]/10 text-[var(--seal-red)]'
            }`}
          >
            {notice.text}
          </div>
        )}
      </div>

      {/* Chapter Breakdown */}
      <div className="classical-frame rounded-md p-5 space-y-4">
        <h2 className="text-base font-serif-tc font-bold">各章節修習熟練度</h2>
        <div className="space-y-3.5">
          {chapterStats.map((ch) => {
            const pct = Math.round((ch.mastered / Math.max(1, ch.total)) * 100);
            return (
              <div key={ch.chapter} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-serif-tc font-medium">{ch.chapter}</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    已熟練 {ch.mastered} / {ch.total} 題（{pct}%）
                    {ch.wrong > 0 ? ` · 錯題 ${ch.wrong}` : ''}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--jade-green)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
