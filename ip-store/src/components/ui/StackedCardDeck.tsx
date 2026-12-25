import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type DeckTone = 'mint' | 'indigo' | 'sky' | 'teal';

export interface StackedCardItem {
  id: string;
  step: string;
  tag: string;
  title: string;
  summary: string;
  highlight?: string;
  tone: DeckTone;
  icon: ReactNode;
}

const cardToneStyles: Record<DeckTone, { bg: string; backShell: string; badge: string; iconBox: string }> = {
  mint: {
    bg: 'border-emerald-200 bg-[#F4FBF8] dark:border-emerald-400/35 dark:bg-[#0B2220]',
    backShell: 'border-emerald-200 bg-[#ECFDF5] dark:border-emerald-400/20 dark:bg-[#081A19]',
    badge: 'text-emerald-800 dark:text-emerald-300',
    iconBox: 'border-emerald-200 bg-white text-emerald-700 dark:border-emerald-400/30 dark:bg-[#071516] dark:text-emerald-300',
  },
  indigo: {
    bg: 'border-indigo-200 bg-[#F5F7FF] dark:border-indigo-400/35 dark:bg-[#131936]',
    backShell: 'border-indigo-200 bg-[#EEF2FF] dark:border-indigo-400/20 dark:bg-[#0E1329]',
    badge: 'text-indigo-800 dark:text-indigo-300',
    iconBox: 'border-indigo-200 bg-white text-indigo-700 dark:border-indigo-400/30 dark:bg-[#0D1126] dark:text-indigo-300',
  },
  sky: {
    bg: 'border-sky-200 bg-[#F0F9FF] dark:border-sky-400/35 dark:bg-[#0B2034]',
    backShell: 'border-sky-200 bg-[#E0F2FE] dark:border-sky-400/20 dark:bg-[#081828]',
    badge: 'text-sky-800 dark:text-sky-300',
    iconBox: 'border-sky-200 bg-white text-sky-700 dark:border-sky-400/30 dark:bg-[#081523] dark:text-sky-300',
  },
  teal: {
    bg: 'border-teal-200 bg-[#F2FBF9] dark:border-teal-400/35 dark:bg-[#0A2221]',
    backShell: 'border-teal-200 bg-[#E6F7F4] dark:border-teal-400/20 dark:bg-[#071A19]',
    badge: 'text-teal-900 dark:text-teal-300',
    iconBox: 'border-teal-200 bg-white text-teal-800 dark:border-teal-400/30 dark:bg-[#071515] dark:text-teal-300',
  },
};

interface StackedCardDeckProps {
  items: StackedCardItem[];
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  compact?: boolean;
  className?: string;
}

/**
 * Interactive 3D layered card deck with deepened Z-stacking, spring settle curves,
 * and strict zero-bleed hiding on behind-stack cards.
 */
export function StackedCardDeck({
  items,
  activeIndex: controlledIndex,
  onActiveChange,
  compact = false,
  className,
}: StackedCardDeckProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isFanned, setIsFanned] = useState(false);
  const active = controlledIndex ?? internalIndex;

  const setActive = (next: number) => {
    const wrapped = (next + items.length) % items.length;
    setInternalIndex(wrapped);
    onActiveChange?.(wrapped);
  };

  return (
    <div className={cn('w-full min-w-0 select-none', className)}>
      {/* Header controls with Fan-Out / Stack toggle */}
      <div className={cn('flex items-center justify-between gap-2', compact ? 'mb-1.5' : 'mb-3.5')}>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300">
            {isFanned ? 'Fanned view' : '3D stack'}
          </span>
          <span className="hidden text-xs text-slate-500 dark:text-slate-400 sm:inline">
            {isFanned ? 'Hover or click any card to inspect' : 'Hover card edge or step to switch · Click to advance'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsFanned((prev) => !prev)}
          aria-expanded={isFanned}
          aria-label={isFanned ? 'Collapse into 3D card stack' : 'Fan out all cards to inspect'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-2xs transition-all duration-200 ease-smooth hover:border-emerald-500 hover:bg-emerald-50/60 hover:text-emerald-800 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
        >
          {isFanned ? (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M4 9h16M9 4v16" />
              </svg>
              <span>Stack cards</span>
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
              <span>Fan out all ({items.length})</span>
            </>
          )}
        </button>
      </div>

      {isFanned ? (
        /* Fanned-out / spread interactive grid view with pop-above hover lift */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" role="region" aria-label="Fanned out cards">
          {items.map((item, idx) => {
            const isSelected = idx === active;
            const styles = cardToneStyles[item.tone];

            return (
              <div
                key={item.id}
                onPointerEnter={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={cn(
                  'fx-card group relative flex min-h-[224px] cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ease-spring sm:p-6',
                  styles.bg,
                  isSelected
                    ? 'ring-2 ring-emerald-500 shadow-[0_20px_44px_-14px_rgba(16,185,129,0.22)] dark:ring-emerald-400'
                    : 'hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-12px_rgba(15,23,42,0.16)]',
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-150',
                        styles.iconBox,
                      )}
                    >
                      {item.icon}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold num">
                      <span className={styles.badge}>{item.tag}</span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                      <span className="text-slate-500 dark:text-slate-400">{item.step}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink dark:text-slate-100 sm:text-[19px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200/75 pt-3 text-xs dark:border-white/10">
                  <span className={cn('font-medium', styles.badge)}>
                    {item.highlight ?? (isSelected ? 'Currently selected' : 'Click to select')}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-right font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {isSelected ? 'Active ●' : 'Select →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Interactive 3D layered card deck: hover or click any visible stacked layer tab to bring it forward */
        <div>
          <div
            aria-label="Stacked layers"
            className={cn('flex items-center gap-1.5 overflow-x-auto no-scrollbar', compact ? 'mb-1.5 flex-nowrap' : 'mb-2.5 flex-wrap')}
          >
            {items.map((item, idx) => {
              const isFront = idx === active;
              return (
                <button
                  key={`layer-ridge-${item.id}`}
                  type="button"
                  onPointerEnter={() => setActive(idx)}
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  aria-pressed={isFront}
                  className={cn(
                    'flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2 py-0.5 text-[11.5px] font-medium transition-colors duration-150',
                    isFront
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                      : 'border-slate-200/90 bg-white/85 text-slate-600 hover:border-emerald-500/50 hover:bg-emerald-50/70 hover:text-ink dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-white',
                  )}
                >
                  <span className="font-mono text-[10.5px] font-bold num">{item.step}</span>
                  <span className="hidden sm:inline">{compact ? item.tag : item.title}</span>
                </button>
              );
            })}
          </div>

          <div
            className={cn(
              'perspective-1200 preserve-3d relative',
              compact
                ? 'min-h-[214px] min-[420px]:min-h-[196px] sm:min-h-[188px]'
                : 'min-h-[336px] min-[420px]:min-h-[296px] sm:min-h-[276px]',
            )}
          >
            {items.map((item, idx) => {
              const offset = (idx - active + items.length) % items.length;
              const isFront = offset === 0;
              const isVisibleBackLayer = offset > 0;
              const styles = cardToneStyles[item.tone];

              const depthTransform = compact
                ? offset === 0
                  ? 'perspective(1100px) translate3d(0, 0px, 0px) rotateX(0deg) scale(1)'
                  : offset === 1
                    ? 'perspective(1100px) translate3d(0, 9px, -44px) rotateX(-3deg) scale(0.96)'
                    : offset === 2
                      ? 'perspective(1100px) translate3d(0, 17px, -84px) rotateX(-5deg) scale(0.92)'
                      : 'perspective(1100px) translate3d(0, 24px, -118px) rotateX(-7deg) scale(0.885)'
                : offset === 0
                  ? 'perspective(1100px) translate3d(0, 0px, 0px) rotateX(0deg) scale(1)'
                  : offset === 1
                    ? 'perspective(1100px) translate3d(0, 16px, -54px) rotateX(-3.5deg) scale(0.956)'
                    : offset === 2
                      ? 'perspective(1100px) translate3d(0, 30px, -104px) rotateX(-6deg) scale(0.914)'
                      : 'perspective(1100px) translate3d(0, 42px, -142px) rotateX(-8deg) scale(0.878)';

              return (
                <button
                  key={item.id}
                  type="button"
                  onPointerEnter={() => {
                    if (isVisibleBackLayer) setActive(idx);
                  }}
                  onMouseEnter={() => {
                    if (isVisibleBackLayer) setActive(idx);
                  }}
                  onClick={() => setActive(isFront ? active + 1 : idx)}
                  aria-current={isFront ? 'true' : undefined}
                  aria-hidden={!isFront}
                  tabIndex={isFront ? 0 : -1}
                  style={{
                    transform: depthTransform,
                    zIndex: items.length - offset,
                  }}
                  className={cn(
                    'backface-hidden preserve-3d absolute inset-x-0 top-0 flex w-full flex-col justify-between rounded-2xl border text-left transition-all duration-[520ms] ease-spring',
                    compact ? 'min-h-[154px] p-3 sm:p-3.5' : 'min-h-[224px] p-5 sm:p-6',
                    isFront
                      ? cn(
                          styles.bg,
                          'pointer-events-auto cursor-pointer opacity-100 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.18)] ring-1 ring-ink/5 hover:border-emerald-400/70',
                        )
                      : offset <= 3
                        ? cn(styles.backShell, 'pointer-events-auto cursor-pointer opacity-100 shadow-card hover:border-emerald-400/50')
                        : 'pointer-events-none opacity-0',
                  )}
                >
                  <div
                    className={cn(
                      'transition-opacity duration-150',
                      isFront ? 'opacity-100' : 'pointer-events-none select-none opacity-0',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'grid shrink-0 place-items-center rounded-xl border',
                          compact ? 'h-7 w-7' : 'h-10 w-10',
                          styles.iconBox,
                        )}
                      >
                        {item.icon}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold num">
                        <span className={styles.badge}>{item.tag}</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                        <span className="text-slate-500 dark:text-slate-400">{item.step}</span>
                      </div>
                    </div>

                    <h3
                      className={cn(
                        'font-display font-semibold leading-snug text-ink dark:text-slate-100',
                        compact ? 'mt-2 text-[15.5px] sm:text-[16.5px]' : 'mt-4 text-lg sm:text-[19px]',
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        'leading-snug text-slate-700 dark:text-slate-300',
                        compact ? 'mt-1 text-[12.5px]' : 'mt-2 text-[14.5px] leading-relaxed',
                      )}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'flex items-center justify-between gap-3 border-t border-slate-200/75 text-xs transition-opacity duration-150 dark:border-white/10',
                      compact ? 'mt-2 pt-1.5' : 'mt-4 pt-3',
                      isFront ? 'opacity-100' : 'pointer-events-none select-none opacity-0',
                    )}
                  >
                    <span className={cn('font-medium', styles.badge)}>
                      {item.highlight ?? 'Click card for next →'}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right font-mono text-slate-500 dark:text-slate-400">
                      {isFront ? 'Next →' : ''}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Tactile step selector controls underneath */}
      <div className={cn('flex flex-wrap items-center justify-between gap-3', compact ? 'mt-4' : 'mt-9')}>
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select card step">
          {items.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(idx)}
                onPointerEnter={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                className={cn(
                  'inline-flex min-h-[36px] items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-all duration-200 ease-smooth num',
                  selected
                    ? 'bg-ink text-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950'
                    : 'bg-white/90 text-slate-600 ring-1 ring-slate-200 hover:text-ink dark:bg-white/[0.06] dark:text-slate-300 dark:ring-white/15 dark:hover:text-white',
                )}
              >
                {item.step}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsFanned((prev) => !prev)}
            className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 ease-smooth hover:border-emerald-500 hover:bg-emerald-50/70 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/15"
          >
            {isFanned ? 'Stack cards' : 'Fan out'}
          </button>
          <button
            type="button"
            onClick={() => setActive(active + 1)}
            className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-emerald-500 hover:bg-emerald-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/15"
          >
            Next card →
          </button>
        </div>
      </div>
    </div>
  );
}
