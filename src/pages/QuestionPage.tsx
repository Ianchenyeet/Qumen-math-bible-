import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { useApp } from '../context/AppContext';
import { fetchQuestionById } from '../lib/dataLoader';
import type { Question } from '../types/question';

export function QuestionPage() {
  const { id = '' } = useParams<{ id: string }>();
  const decodedId = decodeURIComponent(id);
  const location = useLocation();
  const navigate = useNavigate();
  const { indexData } = useApp();

  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchQuestionById(decodedId)
      .then((q) => {
        if (!cancelled) {
          if (!q) setError(`找不到題目 ${decodedId}`);
          setQuestion(q);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '載入題目失敗');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [decodedId]);

  const idList: string[] = useMemo(() => {
    const state = location.state as { filteredIds?: string[] } | null;
    if (state?.filteredIds && state.filteredIds.length > 0) {
      return state.filteredIds;
    }
    return indexData?.items.map((i) => i.id) ?? [];
  }, [location.state, indexData]);

  const currentIdx = idList.indexOf(decodedId);
  const prevId = currentIdx > 0 ? idList[currentIdx - 1] : null;
  const nextId = currentIdx >= 0 && currentIdx < idList.length - 1 ? idList[currentIdx + 1] : null;

  const goTo = (targetId: string) => {
    navigate(`/q/${encodeURIComponent(targetId)}`, {
      state: { filteredIds: idList },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回題庫列表</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevId}
            onClick={() => prevId && goTo(prevId)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            上一題
          </button>
          <button
            type="button"
            disabled={!nextId}
            onClick={() => nextId && goTo(nextId)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            下一題
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading && (
        <div className="py-16 text-center text-slate-500 dark:text-slate-400">
          載入題目內容中...
        </div>
      )}

      {!loading && error && (
        <div className="p-10 text-center rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400">
          {error}
        </div>
      )}

      {!loading && !error && question && <QuestionCard question={question} />}
    </div>
  );
}
