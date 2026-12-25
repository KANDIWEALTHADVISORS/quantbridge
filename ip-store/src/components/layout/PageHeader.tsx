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
          compact ? 'py-[clamp(0.55rem,1.15vh,0.95rem)]' : 'section-band',
        )}
      >
        <div
          className={cn(
            'grid grid-cols-1 lg:items-center',
            compact ? 'gap-3.5 lg:gap-6' : 'gap-6 lg:gap-8',
            aside ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]' : '',
          )}
        >
          <div className="min-w-0 animate-rise-in">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1
              className={cn(
                'h1 mt-0.5 max-w-[24ch]',
                (compact || isLongTitle) && 'text-[clamp(1.5rem,2.35vw,2.15rem)] leading-[1.13]',
              )}
            >
              {title}
            </h1>
            <div className={cn('body-lg max-w-3xl', compact ? 'mt-1 text-[clamp(0.85rem,0.92vw,0.95rem)] leading-[1.4]' : 'mt-3')}>{intro}</div>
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
