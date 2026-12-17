import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { AlertCircle, Bookmark, CheckCircle2, Download, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportProgressJson, validateImportedProgress } from '../lib/storage';

export function StatsPage() {
  const { indexData, progress, replaceProgress, mergeProgress, clearProgress } = useApp();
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
      const count = Object.keys(valid).length;
      if (window.confirm(`偵測到 ${count} 筆學習紀錄。按「確定」合併至現有進度，按「取消」則略過。`)) {
        mergeProgress(valid);
        setNotice({ type: 'ok', text: `成功匯入並合併 ${count} 筆學習紀錄。` });
      }
    } catch {
      setNotice({ type: 'err', text: '匯入失敗：無法解析 JSON 檔案。' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleClear = () => {
    if (window.confirm('確定要清除所有本機學習進度（已熟練、錯題本、收藏）嗎？此動作無法復原。')) {
      clearProgress();
      replaceProgress({});
      setNotice({ type: 'ok', text: '已重設所有本機學習進度。' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">總題數（原題）</div>
          <div className="text-2xl font-bold">{summary.total}</div>
          <div className="text-xs text-slate-400 mt-1">含變體共 {indexData?.stats.totalCount ?? 2391} 題</div>
        </div>

        <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20">
          <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            已熟練
          </div>
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
            {summary.mastered}
          </div>
          <div className="text-xs text-emerald-600/80 dark:text-emerald-400/80 mt-1">
            完成率 {Math.round((summary.mastered / Math.max(1, summary.total)) * 100)}%
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20">
          <div className="text-xs text-rose-700 dark:text-rose-400 mb-1 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            錯題本
          </div>
          <div className="text-2xl font-bold text-rose-700 dark:text-rose-300">{summary.wrong}</div>
          <div className="text-xs text-rose-600/80 dark:text-rose-400/80 mt-1">待複習題目</div>
        </div>

        <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20">
          <div className="text-xs text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1">
            <Bookmark className="w-3.5 h-3.5" />
            已收藏
          </div>
          <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">
            {summary.bookmarked}
          </div>
          <div className="text-xs text-amber-600/80 dark:text-amber-400/80 mt-1">重點標記</div>
        </div>
      </div>

      {/* Backup / Restore */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
        <h2 className="text-base font-bold">學習進度備份與還原（LocalStorage）</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          本網站為純靜態架構，你的練習紀錄僅儲存於目前瀏覽器。建議定期匯出 JSON 備份，或在其他裝置匯入接續刷題。
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => exportProgressJson(progress)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>匯出進度 JSON</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium cursor-pointer">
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-sm font-medium cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>清除本機進度</span>
          </button>
        </div>

        {notice && (
          <div
            className={`text-xs px-3 py-2 rounded-lg ${
              notice.type === 'ok'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
            }`}
          >
            {notice.text}
          </div>
        )}
      </div>

      {/* Chapter Breakdown */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <h2 className="text-base font-bold">各章節熟練度統計</h2>
        <div className="space-y-3">
          {chapterStats.map((ch) => {
            const pct = Math.round((ch.mastered / Math.max(1, ch.total)) * 100);
            return (
              <div key={ch.chapter} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{ch.chapter}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    已熟練 {ch.mastered} / {ch.total} 題（{pct}%）
                    {ch.wrong > 0 ? ` · 錯題 ${ch.wrong}` : ''}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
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
