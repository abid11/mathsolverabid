interface AdPlaceholderProps {
  variant?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

export function AdPlaceholder({ variant = 'leaderboard', className = '' }: AdPlaceholderProps) {
  const heightClass =
    variant === 'rectangle'
      ? 'min-h-[250px]'
      : variant === 'inline'
      ? 'min-h-[100px]'
      : 'min-h-[96px]';

  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center ${heightClass} ${className}`}
    >
      <span className="text-xs font-medium tracking-wide text-slate-500">
        Advertisement
      </span>
    </aside>
  );
}
