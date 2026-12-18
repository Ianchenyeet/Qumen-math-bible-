import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { NetworkErrorCard, PageSkeleton } from '../components/LoadingSkeleton';
import { QuestionCard, type VersionKey } from '../components/QuestionCard';
import { useApp } from '../context/AppContext';
import { fetchQuestionById } from '../lib/dataLoader';
import type { Question } from '../types/question';

export function QuestionPage() {
  const { id = '' } = useParams<{ id: string }>();
  const decodedId = decodeURIComponent(id);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { indexData } = useApp();

  const vParam = searchParams.get('v');
  const initialVersion: VersionKey =
    vParam === 'A' || vParam === 'B' ? vParam : 'original';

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
          if (!q) setError(`查無題目 ${decodedId}`);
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && prevId) {
        e.preventDefault();
        goTo(prevId);
      } else if (e.key === 'ArrowRight' && nextId) {
        e.preventDefault();
        goTo(nextId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevId, nextId]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-serif-tc text-[var(--text-muted)] hover:text-[var(--text-ink)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回卷目總覽</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevId}
            onClick={() => prevId && goTo(prevId)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-xs sm:text-sm font-serif-tc disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
          >
            <ChevronLeft className="w-4 h-4" />
            上一題
          </button>
          <button
            type="button"
            disabled={!nextId}
            onClick={() => nextId && goTo(nextId)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-card)] text-xs sm:text-sm font-serif-tc disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
          >
            下一題
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading && <PageSkeleton cards={1} />}

      {!loading && error && <NetworkErrorCard message={error} />}

      {!loading && !error && question && (
        <QuestionCard question={question} initialVersion={initialVersion} />
      )}
    </div>
  );
}
