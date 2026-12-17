import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { whyQuantBridge } from '@/config/siteConfig';
import { TiltCard } from '@/components/ui/Card3D';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { cn } from '@/lib/cn';

const cardIds = new Set(whyQuantBridge.cards.map((card) => card.id));

const reliableSources = ['Home Fiber', 'Phone Hotspot', 'Office Wi-Fi'] as const;

function PillarSvg({ id }: { id: string }) {
  const [sourceIndex, setSourceIndex] = useState(0);

  if (id === 'why-compliant') {
    return (
      <div
        aria-hidden="true"
        className="mt-3.5 flex h-[92px] flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/80 p-2.5 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-400/55 group-hover:bg-emerald-50/45 dark:border-white/12 dark:bg-[#0A1324] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0D1A2D]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300">
            Compliance · SEBI 5.I(d)
          </span>
          <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            Verified trace
          </span>
        </div>
        <svg viewBox="0 0 260 66" className="h-[54px] w-full" fill="none">
          <rect x="2" y="13" width="52" height="40" rx="6" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" />
          <path d="M28 21 38 25.5v6.2c0 5.4-3.7 9.2-10 11.3-6.3-2.1-10-5.9-10-11.3v-6.2L28 21Z" stroke="var(--diagram-emerald)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m24 32 3 3 5.5-5.5" stroke="var(--diagram-emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 ease-out group-hover:translate-x-[0.5px]" />
          <path d="M58 33h18" stroke="var(--diagram-mint-border)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M58 33h18" stroke="var(--diagram-emerald)" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="78" y="13" width="82" height="40" rx="6" fill="var(--diagram-surface)" stroke="var(--diagram-border)" />
          <rect x="78" y="13" width="82" height="40" rx="6" stroke="var(--diagram-emerald)" strokeWidth="1.8" className="qb-beam-trace" />
          <text x="119" y="30" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            103.x.x.x
          </text>
          <text x="119" y="43" textAnchor="middle" fill="var(--diagram-subtle)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Dedicated IP
          </text>
          <path d="M164 33h16" stroke="var(--diagram-mint-border)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M164 33h16" stroke="var(--diagram-emerald)" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect
            x="182"
            y="13"
            width="76"
            height="40"
            rx="6"
            fill="var(--diagram-surface)"
            stroke="var(--diagram-mint-border)"
            className="transition-all duration-200 ease-out group-hover:fill-[var(--diagram-mint)]"
          />
          <text x="220" y="30" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Audit trace
          </text>
          <text x="220" y="43" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            SEBI 5.I(d) ✓
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'why-reliable') {
    const activeSource = reliableSources[sourceIndex];
    return (
      <div className="mt-3.5 flex h-[92px] flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/80 p-2.5 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-400/55 group-hover:bg-emerald-50/45 dark:border-white/12 dark:bg-[#0A1324] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0D1A2D]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300">
            Source · {activeSource}
          </span>
          <button
            type="button"
            onClick={() => setSourceIndex((prev) => (prev + 1) % reliableSources.length)}
            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 transition-colors duration-150 hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
          >
            Switch network ↻
          </button>
        </div>
        <svg key={activeSource} viewBox="0 0 260 66" className="h-[54px] w-full fade-in" fill="none" aria-hidden="true">
          <rect
            x="2"
            y="13"
            width="82"
            height="40"
            rx="6"
            fill="var(--diagram-surface)"
            stroke="var(--diagram-border)"
            className="transition-all duration-200 group-hover:translate-x-[1.5px] group-hover:stroke-emerald-400/70"
          />
          <text x="43" y="30" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            {activeSource}
          </text>
          <text x="43" y="43" textAnchor="middle" fill="var(--diagram-subtle)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Any network
          </text>
          <path d="M88 33h20" stroke="var(--diagram-mint-border)" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M88 33h20" stroke="var(--diagram-emerald)" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="112" y="13" width="146" height="40" rx="6" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" strokeWidth="1.4" />
          <text x="124" y="30" fill="var(--diagram-emerald)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Data centre static IP
          </text>
          <text x="124" y="43" fill="var(--diagram-emerald)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Unchanged if Wi-Fi drops
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'why-secure') {
    return (
      <div
        aria-hidden="true"
        className="mt-3.5 flex h-[92px] flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/80 p-2.5 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-400/55 group-hover:bg-emerald-50/45 dark:border-white/12 dark:bg-[#0A1324] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0D1A2D]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300">
            Tunnel · Encrypted auth
          </span>
          <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            Zero key sharing
          </span>
        </div>
        <svg viewBox="0 0 260 66" className="h-[54px] w-full" fill="none">
          <rect x="2" y="13" width="70" height="40" rx="6" fill="var(--diagram-surface)" stroke="var(--diagram-border)" />
          <text x="37" y="30" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            API Keys
          </text>
          <text x="37" y="43" textAnchor="middle" fill="var(--diagram-subtle)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Encrypted
          </text>
          <path d="M76 33h18" stroke="var(--diagram-mint-border)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M76 33h18" stroke="var(--diagram-emerald)" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect
            x="96"
            y="13"
            width="68"
            height="40"
            rx="6"
            fill="#090D16"
            stroke="#334155"
            className="transition-colors duration-200 ease-out group-hover:stroke-emerald-400/85"
          />
          <rect x="122" y="29" width="16" height="12" rx="2.5" stroke="#34D399" strokeWidth="1.4" />
          <path
            d="M126 29v-3a4 4 0 0 1 8 0v3"
            stroke="#34D399"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="transition-transform duration-200 ease-out group-hover:translate-y-[2px]"
          />
          <path d="M168 33h16" stroke="var(--diagram-mint-border)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M168 33h16" stroke="var(--diagram-emerald)" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="186" y="13" width="72" height="40" rx="6" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" />
          <text x="222" y="30" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Isolated IP
          </text>
          <text x="222" y="43" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Own password
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-3.5 flex h-[92px] flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/80 p-2.5 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-400/55 group-hover:bg-emerald-50/45 dark:border-white/12 dark:bg-[#0A1324] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0D1A2D]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300">
          Setup · Direct allotment
        </span>
        <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
          Immediate details
        </span>
      </div>
      <svg viewBox="0 0 260 66" className="h-[54px] w-full" fill="none">
        <rect x="2" y="14" width="68" height="38" rx="6" fill="var(--diagram-surface)" stroke="var(--diagram-border)" />
        <text x="36" y="30" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          1. Pay
        </text>
        <text x="36" y="43" textAnchor="middle" fill="var(--diagram-subtle)" fontSize="8.5" fontFamily="DM Sans, sans-serif">
          UPI / Card
        </text>
        <path d="M74 33h14" stroke="var(--diagram-mint-border)" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M74 33h14" stroke="var(--diagram-emerald)" strokeWidth="2" strokeLinecap="round" className="qb-fast-line" />
        <rect x="90" y="14" width="78" height="38" rx="6" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" />
        <text x="129" y="30" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          2. Issued
        </text>
        <text x="129" y="43" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          On screen
        </text>
        <path d="M172 33h14" stroke="var(--diagram-mint-border)" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M172 33h14" stroke="var(--diagram-emerald)" strokeWidth="2" strokeLinecap="round" className="qb-fast-line" />
        <rect
          x="188"
          y="14"
          width="70"
          height="38"
          rx="6"
          fill="var(--diagram-surface)"
          stroke="var(--diagram-mint-border)"
          className="transition-colors duration-200 group-hover:fill-[var(--diagram-mint)]"
        />
        <path d="m224 22-4 7h4.5l-2 7 6-8.5H224l2-5.5Z" fill="var(--diagram-emerald)" className="transition-transform duration-200 ease-out group-hover:translate-y-[-1.5px]" />
        <text x="223" y="45" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Minutes
        </text>
      </svg>
    </div>
  );
}

/**
 * Section 6: the tagline unpacked. Each card carries an `id` so the hero
 * eyebrow links land on #why-quantbridge and trigger a brief highlight.
 */
export function WhyQuantBridge() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>();
  const { hash } = useLocation();

  const triggerHighlight = useCallback((id: string) => {
    if (!cardIds.has(id)) return;
    setHighlightedId(id);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHighlightedId(null), 1600);
  }, []);

  useEffect(() => {
    if (hash) triggerHighlight(hash.slice(1));
  }, [hash, triggerHighlight]);

  useEffect(() => {
    const onCustomHighlight = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) triggerHighlight(detail);
    };

    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      if (id) triggerHighlight(id);
    };

    window.addEventListener('quantbridge:highlight', onCustomHighlight);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timerRef.current);
      window.removeEventListener('quantbridge:highlight', onCustomHighlight);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [triggerHighlight]);

  return (
    <section id="why-quantbridge" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-10 dark:border-white/10 sm:py-12">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{whyQuantBridge.eyebrow}</p>
          <h2 className="mt-2 h2">{whyQuantBridge.h2}</h2>
          <p className="mt-2 body">{whyQuantBridge.sub}</p>
        </Reveal>

        <ScrollableRail
          className="mt-6 py-1 sm:overflow-visible"
          ariaLabel="Why QuantBridge pillars"
          hint="Swipe pillars"
        >
          <Reveal className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 sm:gap-5">
            {whyQuantBridge.cards.map((card, index) => {
              const isHighlighted = highlightedId === card.id;
              return (
                <TiltCard
                  key={card.id}
                  maxTilt={3}
                  className="h-full w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <article
                    id={card.id}
                    data-highlighted={isHighlighted || undefined}
                    className={cn(
                      'fx-card group relative flex h-full scroll-mt-[84px] flex-col justify-between overflow-hidden p-4 transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-emerald-500/55 hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.22)] dark:hover:border-emerald-400/55 sm:p-5',
                      isHighlighted && 'border-emerald-500 bg-emerald-50/75 ring-2 ring-emerald-500/50 dark:border-emerald-400 dark:bg-emerald-500/15 dark:ring-emerald-400/60',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 transition-transform duration-200 ease-out',
                        isHighlighted ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center rounded-full border border-emerald-200/90 bg-emerald-50/80 px-2.5 py-0.5 font-display text-[10.5px] font-semibold uppercase tracking-[0.12em] text-emerald-800 transition-colors duration-150 ease-out group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950">
                            {card.title}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500 transition-colors duration-150 ease-out group-hover:text-emerald-600 dark:text-slate-400 dark:group-hover:text-emerald-400 num">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 h3 leading-snug text-ink transition-colors duration-150 group-hover:text-emerald-950 dark:text-slate-100 dark:group-hover:text-white">{card.lead}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">{card.body}</p>
                      </div>
                      <PillarSvg id={card.id} />
                    </div>
                    {card.link ? (
                      <SmartLink
                        to={card.link.to}
                        className="link-underline group/link mt-3.5 inline-flex min-h-[22px] items-center text-[14px] transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                      >
                        {card.link.label}
                      </SmartLink>
                    ) : (
                      <span className="mt-3.5 inline-flex min-h-[22px] items-center font-mono text-xs font-medium text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300">
                        Instant details after checkout · No waiting
                      </span>
                    )}
                  </article>
                </TiltCard>
              );
            })}
          </Reveal>
        </ScrollableRail>
      </div>
    </section>
  );
}
