import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'quiet' | 'outline' | 'solid';
type Size = 'sm' | 'md';

const variants: Record<Variant, string> = {
  quiet:
    'text-muted hover:bg-ink/5 hover:text-ink focus-visible:bg-ink/5 active:bg-ink/10 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:bg-white/10',
  outline:
    'border border-line bg-white text-muted hover:border-ink/25 hover:text-ink hover:shadow-sm dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white',
  solid: 'bg-ink text-white hover:bg-ink-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 w-9',
  md: 'h-10 w-10',
};

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name and hover tooltip. Required: the icon alone is not a label. */
  label: string;
  variant?: Variant;
  size?: Size;
  /** Renders as a pressed toggle (e.g. password shown). */
  active?: boolean;
  children: ReactNode;
}

/**
 * Square icon-only action. Keeps a 32/36px hit area, an aria-label, a native
 * tooltip, and a visible focus ring so it stays usable by keyboard and touch.
 */
export function IconButton({
  label,
  variant = 'quiet',
  size = 'sm',
  active = false,
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active || undefined}
      title={label}
      className={cn(
        'group relative inline-grid place-items-center rounded-lg transition-all duration-200 ease-smooth',
        sizes[size],
        variants[variant],
        active && 'bg-mint text-green-700 hover:bg-mint-200 hover:text-green-700 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30',
        'disabled:pointer-events-none disabled:opacity-40',
        className,
      )}
      {...props}
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}
