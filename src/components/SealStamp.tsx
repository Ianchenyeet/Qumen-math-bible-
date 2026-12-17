interface SealStampProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'outline';
  className?: string;
}

export function SealStamp({
  text,
  size = 'md',
  variant = 'solid',
  className = '',
}: SealStampProps) {
  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-[11px] leading-none',
    md: 'w-8 h-8 text-xs leading-tight',
    lg: 'w-11 h-11 text-sm leading-tight',
  }[size];

  const variantClasses =
    variant === 'solid'
      ? 'bg-[var(--seal-red)] text-[#faf7f0] border border-[var(--seal-red)]'
      : 'bg-transparent text-[var(--seal-red)] border-[1.5px] border-[var(--seal-red)]';

  return (
    <span
      className={`inline-flex items-center justify-center font-serif-tc font-bold tracking-widest rounded-[3px] select-none shrink-0 shadow-xs ${sizeClasses} ${variantClasses} ${className}`}
      style={{
        boxShadow:
          variant === 'solid'
            ? 'inset 0 0 0 1px rgba(250, 247, 240, 0.28)'
            : 'inset 0 0 0 1px rgba(158, 42, 43, 0.18)',
      }}
    >
      {text}
    </span>
  );
}
