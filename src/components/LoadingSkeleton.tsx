import { RotateCcw } from 'lucide-react';

export function PageSkeleton({ cards: _cards = 4 }: { cards?: number }) {
  void _cards;
  return (
    <div className="classical-frame rounded-md px-6 py-12 sm:py-16 flex flex-col items-center justify-center gap-3 text-center">
      <img
        src="/loading.gif"
        alt="載入中"
        className="w-24 sm:w-28 h-auto rounded-md"
        style={{ imageRendering: 'pixelated' }}
      />
      <p className="font-serif-tc text-xs sm:text-sm text-[var(--text-muted)] tracking-widest">
        正在翻閱秘笈⋯⋯
      </p>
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
