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
  return (
    <section
      className={cn(
        'bg-fintech-hero bg-fintech-grid-light relative overflow-hidden border-b border-slate-200/80 dark:border-white/10',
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
          compact ? 'pb-7 pt-6 sm:pb-8 sm:pt-8' : 'pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16',
        )}
      >
        <div
          className={cn(
            'grid grid-cols-1 lg:items-start',
            compact ? 'gap-6 lg:gap-8' : 'gap-10',
            aside ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]' : '',
          )}
        >
          <div className="min-w-0 animate-rise-in">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className={cn('h1 mt-2.5 max-w-[22ch]', compact && 'text-[clamp(1.75rem,1.25rem+2.1vw,2.75rem)]')}>{title}</h1>
            <div className={cn('body-lg max-w-3xl', compact ? 'mt-3 text-[15.5px]' : 'mt-5')}>{intro}</div>
          </div>
          {aside ? (
            <div
              className="min-w-0 max-w-full animate-rise-in lg:pt-1"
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
