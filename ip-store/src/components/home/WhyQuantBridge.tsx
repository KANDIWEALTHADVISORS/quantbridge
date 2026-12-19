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
        className="mt-3.5 flex h-[108px] items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/85 px-2.5 py-2 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-500/45 group-hover:bg-emerald-50/40 dark:border-white/12 dark:bg-[#08101E] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0B1729] sm:h-[112px] sm:gap-3 sm:px-3.5 sm:py-2.5"
      >
        {/* Left: Regulatory Compliance Seal with animated verification ring */}
        <div className="relative flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl border border-emerald-200/90 bg-white dark:border-emerald-400/25 dark:bg-[#0F1B2E] sm:h-[74px] sm:w-[74px]">
          <svg viewBox="0 0 64 64" className="h-11 w-11 sm:h-14 sm:w-14" fill="none">
            <circle cx="32" cy="32" r="26" className="stroke-emerald-500/20 dark:stroke-emerald-400/20" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle
              cx="32"
              cy="32"
              r="26"
              className="stroke-emerald-500 dark:stroke-emerald-400"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="42 122"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 32 32"
                to="360 32 32"
                dur="8s"
                repeatCount="indefinite"
              />
            </circle>
            <path
              d="M32 16 20 21.3v8.4c0 7.6 5.1 13.1 12 15.6 6.9-2.5 12-8 12-15.6v-8.4L32 16Z"
              className="fill-emerald-500/12 stroke-emerald-600 dark:fill-emerald-400/15 dark:stroke-emerald-300"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="m26.5 31.2 3.8 3.8 7.5-7.6"
              className="stroke-emerald-700 dark:stroke-emerald-300"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Right: Structured KYD Audit Attestation Record */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-emerald-700 dark:text-emerald-300 sm:text-[10px]">
              SEBI Para 5.I(d)
            </span>
            <span className="shrink-0 whitespace-nowrap rounded border border-emerald-300/70 bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300 sm:text-[9.5px]">
              1:1 Match
            </span>
          </div>
          <div className="space-y-1 rounded-lg border border-slate-200/80 bg-white px-2 py-1.5 font-mono text-[9.5px] dark:border-white/10 dark:bg-[#0D1626] sm:px-2.5 sm:text-[10px]">
            <div className="flex items-center justify-between gap-1.5">
              <span className="truncate text-slate-500 dark:text-slate-400">Owner</span>
              <span className="shrink-0 font-semibold text-slate-800 dark:text-slate-100">Single Trader ✓</span>
            </div>
            <div className="flex items-center justify-between gap-1.5">
              <span className="truncate text-slate-500 dark:text-slate-400">Assigned IP</span>
              <span className="shrink-0 font-semibold text-emerald-700 dark:text-emerald-300">103.x.x.x</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'why-reliable') {
    const activeSource = reliableSources[sourceIndex];
    const metrics = [
      { latency: '11 ms', bars: [42, 68, 56, 82, 74, 92, 88, 100] },
      { latency: '18 ms', bars: [34, 58, 72, 64, 86, 78, 94, 96] },
      { latency: '14 ms', bars: [52, 64, 78, 70, 88, 84, 96, 98] },
    ][sourceIndex];

    return (
      <div className="mt-3.5 flex h-[108px] flex-col justify-between overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/85 px-2.5 py-2 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-500/45 group-hover:bg-emerald-50/40 dark:border-white/12 dark:bg-[#08101E] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0B1729] sm:h-[112px] sm:px-3.5 sm:py-2.5">
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-slate-600 dark:text-slate-300 sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
            <span className="truncate">{activeSource}</span>
          </span>
          <button
            type="button"
            onPointerEnter={() => setSourceIndex((prev) => (prev + 1) % reliableSources.length)}
            onClick={() => setSourceIndex((prev) => (prev + 1) % reliableSources.length)}
            className="shrink-0 whitespace-nowrap rounded border border-slate-300/80 bg-white px-2 py-0.5 font-mono text-[9.5px] font-semibold text-slate-700 transition-colors duration-150 hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300 sm:text-[10px]"
          >
            Switch ↻
          </button>
        </div>

        <div className="flex items-end justify-between gap-2 sm:gap-3">
          {/* Interactive signal health equalizer bars */}
          <div className="flex h-11 shrink-0 items-end gap-1 rounded-lg border border-slate-200/80 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-[#0D1626] sm:px-2.5" aria-hidden="true">
            {metrics.bars.map((pct, i) => (
              <span
                key={`${sourceIndex}-${i}`}
                style={{ height: `${Math.round(pct * 0.28)}px` }}
                className={cn(
                  'w-1.5 rounded-sm transition-[height,background-color] duration-200 ease-out sm:w-2',
                  i >= 5 ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-emerald-500/55 dark:bg-emerald-400/50',
                )}
              />
            ))}
          </div>

          {/* Constant pinned exit readout */}
          <div className="min-w-0 flex-1 text-right font-mono">
            <div className="flex items-baseline justify-end gap-1.5 sm:gap-2">
              <span className="text-[16px] font-bold leading-none text-emerald-700 dark:text-emerald-300 num sm:text-[18px]">
                99.9%
              </span>
              <span className="shrink-0 text-[9.5px] text-slate-500 dark:text-slate-400 sm:text-[10px]">{metrics.latency}</span>
            </div>
            <p className="mt-1 truncate text-[9.5px] font-medium text-slate-700 dark:text-slate-200 sm:text-[10.5px]">
              Exit IP: 103.x.x.x
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'why-secure') {
    return (
      <div
        aria-hidden="true"
        className="mt-3.5 flex h-[108px] items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/85 px-2.5 py-2 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-500/45 group-hover:bg-emerald-50/40 dark:border-white/12 dark:bg-[#08101E] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0B1729] sm:h-[112px] sm:gap-3 sm:px-3.5 sm:py-2.5"
      >
        {/* Dark metallic Vault Credential Badge */}
        <div className="relative grid h-[58px] w-[58px] shrink-0 place-items-center rounded-xl border border-slate-800/15 bg-[#0D1526] text-emerald-400 shadow-inner dark:border-emerald-400/25 sm:h-[74px] sm:w-[74px]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="sm:h-[34px] sm:w-[34px]">
            <rect x="5" y="12.5" width="18" height="11.5" rx="3" stroke="currentColor" strokeWidth="1.6" fill="rgba(16,185,129,0.12)" />
            <path d="M9.5 12.5V9.5a4.5 4.5 0 0 1 9 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="14" cy="18" r="1.6" fill="currentColor" />
            <path d="M14 19.6v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Sealed Cipher Keycard */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-slate-600 dark:text-slate-300 sm:text-[10px]">
              Credential Vault
            </span>
            <span className="shrink-0 whitespace-nowrap rounded border border-emerald-300/70 bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300 sm:text-[9.5px]">
              TLS 1.3
            </span>
          </div>
          <div className="rounded-lg border border-slate-200/90 bg-white px-2 py-1.5 font-mono dark:border-white/10 dark:bg-[#0D1626] sm:px-2.5">
            <p className="truncate text-[10px] tracking-[0.12em] text-slate-500 dark:text-slate-300 sm:text-[10.5px]">
              qb_••••_••••_84f2
            </p>
            <p className="mt-0.5 truncate text-[9px] font-medium text-emerald-700 dark:text-emerald-300 sm:text-[9.5px]">
              Payloads unreadable · Dedicated auth
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-3.5 flex h-[108px] items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/85 px-2.5 py-2 transition-[border-color,background-color] duration-200 ease-out group-hover:border-emerald-500/45 group-hover:bg-emerald-50/40 dark:border-white/12 dark:bg-[#08101E] dark:group-hover:border-emerald-400/45 dark:group-hover:bg-[#0B1729] sm:h-[112px] sm:gap-3 sm:px-3.5 sm:py-2.5"
    >
      {/* Circular Chrono Speed Dial (< 2m) */}
      <div className="relative flex h-[58px] w-[58px] shrink-0 flex-col items-center justify-center rounded-xl border border-emerald-200/90 bg-white dark:border-emerald-400/25 dark:bg-[#0F1B2E] sm:h-[74px] sm:w-[74px]">
        <svg viewBox="0 0 56 56" className="h-11 w-11 sm:h-14 sm:w-14" fill="none">
          <circle cx="28" cy="28" r="21" className="stroke-slate-200 dark:stroke-white/12" strokeWidth="3.5" />
          <circle
            cx="28"
            cy="28"
            r="21"
            className="stroke-emerald-500 dark:stroke-emerald-400"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="106 132"
            transform="rotate(-90 28 28)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-[10.5px] font-bold leading-none text-emerald-700 dark:text-emerald-300 sm:text-[12px]">&lt;2m</span>
          <span className="mt-0.5 font-mono text-[7px] uppercase text-slate-500 dark:text-slate-400 sm:text-[8px]">Ready</span>
        </div>
      </div>

      {/* Compact Vertical Provisioning Checklist */}
      <div className="min-w-0 flex-1 space-y-1">
        {[
          { num: '1', label: 'Pay via UPI or card', tag: 'Instant' },
          { num: '2', label: 'Dedicated IP issued', tag: 'Auto' },
          { num: '3', label: 'Whitelist in broker', tag: 'Done ✓' },
        ].map((row) => (
          <div
            key={row.num}
            className="flex items-center justify-between gap-1.5 rounded-md border border-slate-200/80 bg-white px-2 py-1 font-mono text-[9.5px] dark:border-white/10 dark:bg-[#0D1626] sm:gap-2 sm:px-2.5 sm:text-[10px]"
          >
            <span className="truncate text-slate-700 dark:text-slate-200">
              <strong className="mr-1 text-emerald-700 dark:text-emerald-300 sm:mr-1.5">{row.num}.</strong>
              {row.label}
            </span>
            <span className="shrink-0 font-semibold text-emerald-700 dark:text-emerald-300">{row.tag}</span>
          </div>
        ))}
      </div>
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
                  className="flex h-auto w-[86%] max-w-[318px] shrink-0 self-stretch snap-start sm:h-full sm:w-auto sm:max-w-none"
                >
                  <article
                    id={card.id}
                    data-highlighted={isHighlighted || undefined}
                    className={cn(
                      'fx-card group relative flex h-full min-h-[356px] w-full flex-col justify-between overflow-hidden p-4 transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-emerald-500/55 dark:hover:border-emerald-400/55 sm:min-h-[336px] sm:p-5',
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
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-md border border-emerald-200/90 bg-emerald-50/80 px-2.5 py-0.5 font-display text-[10.5px] font-semibold uppercase tracking-[0.12em] text-emerald-800 transition-colors duration-150 ease-out group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950">
                            {card.title}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500 transition-colors duration-150 ease-out group-hover:text-emerald-600 dark:text-slate-400 dark:group-hover:text-emerald-400 num">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 h3 leading-snug text-ink transition-colors duration-150 group-hover:text-emerald-950 dark:text-slate-100 dark:group-hover:text-white">{card.lead}</h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[14px]">{card.body}</p>
                      </div>
                      <PillarSvg id={card.id} />
                    </div>
                    {card.link ? (
                      <SmartLink
                        to={card.link.to}
                        className="link-underline group/link mt-3.5 inline-flex min-h-[22px] items-center text-[13.5px] transition-transform duration-150 ease-out group-hover:translate-x-0.5 sm:text-[14px]"
                      >
                        {card.link.label}
                      </SmartLink>
                    ) : (
                      <span className="mt-3.5 inline-flex min-h-[22px] items-center font-mono text-[11.5px] font-medium text-slate-500 transition-colors duration-150 group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-emerald-300 sm:text-xs">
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
