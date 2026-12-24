import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
  className?: string;
}

/**
 * Shared top block for content pages with staggered entrance motion on headline
 * copy and optional right-hand summary panel.
 */
export function PageHeader({ eyebrow, title, intro, aside, compact = false, className }: PageHeaderProps) {
  const isLongTitle = title.length > 48;

  return (
    <section
      className={cn(
        'bg-fintech-hero bg-fintech-grid-light relative overflow-hidden border-b border-slate-200/45 dark:border-white/[0.06]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-20 -top-24 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -bottom-24 right-4 h-72 w-72 bg-sky-400/20"
        style={{ animationDelay: '-9s' }}
      />
      <div
        className={cn(
          'shell relative',
          compact ? 'pb-4 pt-4 sm:pb-5 sm:pt-5' : 'section-band',
        )}
      >
        <div
          className={cn(
            'grid grid-cols-1 lg:items-center',
            compact ? 'gap-5 lg:gap-7' : 'gap-8 lg:gap-9',
            aside ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]' : '',
          )}
        >
          <div className="min-w-0 animate-rise-in">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1
              className={cn(
                'h1 mt-1.5 max-w-[24ch]',
                (compact || isLongTitle) && 'text-[clamp(1.6rem,1.15rem+1.8vw,2.55rem)] leading-[1.12]',
              )}
            >
              {title}
            </h1>
            <div className={cn('body-lg max-w-3xl', compact ? 'mt-2 text-[15px] leading-snug' : 'mt-4')}>{intro}</div>
          </div>
          {aside ? (
            <div
              className="min-w-0 max-w-full animate-rise-in"
              style={{ animationDelay: '140ms' }}
            >
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
