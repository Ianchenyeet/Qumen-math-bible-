import { RotateCcw } from 'lucide-react';

export function PageSkeleton({ cards = 4 }: { cards?: number }) {
  return (
    <div className="space-y-4">
      <div className="classical-frame rounded-md p-6 space-y-3">
        <div className="h-4 w-32 bg-[var(--bg-subtle)] rounded-sm" />
        <div className="h-7 w-60 bg-[var(--bg-subtle)] rounded-sm" />
        <div className="h-3.5 w-3/4 bg-[var(--bg-subtle)] rounded-sm" />
      </div>
      {Array.from({ length: cards }).map((_, idx) => (
        <div key={idx} className="classical-frame rounded-md p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="h-4 w-16 bg-[var(--bg-subtle)] rounded-sm" />
            <div className="h-4 w-24 bg-[var(--bg-subtle)] rounded-sm" />
          </div>
          <div className="h-4 w-full bg-[var(--bg-subtle)] rounded-sm" />
          <div className="h-4 w-2/3 bg-[var(--bg-subtle)] rounded-sm" />
        </div>
      ))}
    </div>
  );
}

export function NetworkErrorCard({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="classical-frame rounded-md p-8 text-center space-y-4">
      <p className="font-serif-tc text-[var(--seal-red)] text-sm sm:text-base">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[var(--mineral-blue)] hover:opacity-90 text-[#faf7f0] text-xs font-serif-tc cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>重新載入</span>
        </button>
      )}
    </div>
  );
}
