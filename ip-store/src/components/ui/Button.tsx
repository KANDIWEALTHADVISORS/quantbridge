import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'mint' | 'inverse';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center sm:whitespace-nowrap shrink-0 rounded-lg font-medium transition-all duration-150 ease-smooth active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white shadow-sm hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400',
  accent: 'bg-green text-white shadow-sm hover:bg-green-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400',
  outline:
    'border border-slate-300 bg-white text-ink hover:border-slate-400 hover:bg-slate-50 dark:border-white/20 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-white/35 dark:hover:bg-white/[0.09]',
  ghost: 'text-slate-700 hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
  mint: 'bg-mint text-green-700 border border-mint-300 hover:bg-mint-200 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25',
  inverse: 'bg-white/10 text-white border border-white/20 hover:bg-white/15',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-[36px] px-3.5 py-1.5 text-[13.5px]',
  md: 'min-h-[40px] px-4 py-2 text-[14.5px]',
  lg: 'min-h-[44px] px-6 py-2.5 text-[15px]',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

export function Button({ variant = 'primary', size = 'md', full, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], full && 'w-full', className)}
      {...props}
    />
  );
}

export interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  size?: Size;
  full?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

/** Router link that looks like a button; falls back to <a> for hash targets. */
export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  full,
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], full && 'w-full', className);

  if (to.startsWith('#') || to.startsWith('http')) {
    return (
      <a href={to} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
