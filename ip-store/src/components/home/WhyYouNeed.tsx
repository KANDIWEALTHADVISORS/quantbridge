import { useEffect, useState } from 'react';
import { officialDocuments, whyYouNeed } from '@/config/siteConfig';
import { TiltCard } from '@/components/ui/Card3D';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { cn } from '@/lib/cn';

const dynamicIps = ['49.36.12.88', '49.36.91.14', '49.36.44.07'];
const weekDayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function WhyOverlayDiagram({ index }: { index: number }) {
  const [ipStep, setIpStep] = useState(0);
  const [simulateFixed, setSimulateFixed] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  useEffect(() => {
    if (index !== 0 || simulateFixed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setIpStep((prev) => (prev + 1) % dynamicIps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [index, simulateFixed]);

  if (index === 0) {
    const activeDynamicIp = dynamicIps[ipStep];
    return (
      <div className="flex h-full flex-col justify-start gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-300">
            {simulateFixed ? 'Static IP Route Active' : 'IP Stability Monitor'}
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSimulateFixed((prev) => !prev);
            }}
            aria-pressed={simulateFixed}
            className="pointer-events-auto rounded-md border border-emerald-600/30 bg-emerald-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-800 transition-colors duration-150 hover:bg-emerald-100 dark:border-emerald-400/45 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/35"
          >
            {simulateFixed ? 'Show home IP' : 'Preview fixed'}
          </button>
        </div>

        <svg viewBox="0 0 260 122" fill="none" className="h-[122px] w-full" aria-hidden="true">
          <g opacity={simulateFixed ? 0.45 : 1}>
            <rect x="2" y="4" width="256" height="52" rx="10" fill="var(--diagram-card)" stroke="var(--diagram-border)" strokeWidth="1.2" />
            <circle cx="22" cy="30" r="8" fill="var(--diagram-rose)" stroke="var(--diagram-rose-border)" strokeWidth="1.3" />
            <path d="M19 27l6 6M25 27l-6 6" stroke="var(--diagram-rose-text)" strokeWidth="1.4" strokeLinecap="round" />
            <text x="38" y="23" fill="var(--diagram-subtle)" fontSize="9.5" fontFamily="ui-monospace, monospace">ISP Lease · {activeDynamicIp}</text>
            <text x="38" y="38" fill="var(--diagram-ink)" fontSize="10.5" fontWeight="600">Home Wi-Fi IP rotates</text>
            <rect x="190" y="19" width="58" height="22" rx="6" fill="var(--diagram-rose)" />
            <text x="219" y="33.5" textAnchor="middle" fill="var(--diagram-rose-text)" fontSize="9.5" fontWeight="700">Rotates</text>
          </g>
          <rect x="2" y="64" width="256" height="54" rx="10" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" strokeWidth="1.4" />
          <circle cx="22" cy="91" r="8" fill="var(--diagram-emerald)" />
          <path d="m18.5 91 2.5 2.5 4.8-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="38" y="84" fill="var(--diagram-emerald)" fontSize="9.5" fontFamily="ui-monospace, monospace">103.x.x.x · Fixed exit</text>
          <text x="38" y="99" fill="var(--diagram-ink)" fontSize="10.5" fontWeight="600">Dedicated static address</text>
          <rect x="190" y="80" width="58" height="22" rx="6" fill="var(--diagram-emerald)" />
          <text x="219" y="94.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">Matched ✓</text>
        </svg>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="flex h-full flex-col justify-start gap-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
          <span className="font-semibold uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-300">
            Single-User Attribution
          </span>
          <span className="text-slate-600 dark:text-emerald-200">SEBI 5.I(d)</span>
        </div>

        <svg viewBox="0 0 260 122" fill="none" className="h-[122px] w-full" aria-hidden="true">
          <rect x="2" y="4" width="256" height="54" rx="10" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" strokeWidth="1.4" />
          <path d="M22 17 32 21v6c0 5-4 8.2-10 10-6-1.8-10-5-10-10v-6l10-4Z" fill="var(--diagram-surface)" stroke="var(--diagram-emerald)" strokeWidth="1.5" />
          <path d="m18.5 27 2.5 2.5 4.5-4.8" stroke="var(--diagram-emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="41" y="25" fill="var(--diagram-ink)" fontSize="11" fontWeight="700">Your dedicated address</text>
          <text x="41" y="40" fill="var(--diagram-emerald)" fontSize="9.5" fontFamily="ui-monospace, monospace">1 trader · Clear audit trail</text>
          <rect x="196" y="20" width="52" height="22" rx="6" fill="var(--diagram-emerald)" />
          <text x="222" y="34.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">1 : 1</text>

          <rect x="2" y="66" width="256" height="50" rx="10" fill="var(--diagram-card)" stroke="var(--diagram-border)" strokeWidth="1.2" />
          <circle cx="22" cy="91" r="8" fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth="1.2" />
          <path d="M18 91h8" stroke="var(--diagram-subtle)" strokeWidth="1.5" strokeLinecap="round" />
          <text x="41" y="86" fill="var(--diagram-muted)" fontSize="10.5" fontWeight="600">Shared VPN / public Wi-Fi</text>
          <text x="41" y="101" fill="var(--diagram-subtle)" fontSize="9.5">Many users share exit pool</text>
          <text x="246" y="94.5" textAnchor="end" fill="var(--diagram-subtle)" fontSize="9.5" fontFamily="ui-monospace, monospace">Pooled</text>
        </svg>
      </div>
    );
  }

  const activeDay = hoveredDay ?? 0;

  return (
    <div
      onMouseLeave={() => setHoveredDay(null)}
      className="flex h-full flex-col justify-start gap-3"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
        <span className="font-semibold uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-300">
          {hoveredDay === null ? '7-Day IP Lock Window' : `${weekDayLabels[hoveredDay]} · Change Slot`}
        </span>
        <span className="text-slate-600 dark:text-emerald-200">NSE 2025</span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200">
          <span>
            {hoveredDay === null ? 'Weekly exchange rule' : `${weekDayLabels[hoveredDay]} slot · Active`}
          </span>
          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">
            Max 1 update / wk
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
            const active = idx === activeDay;
            return (
              <button
                key={`overlay-${day}-${idx}`}
                type="button"
                onMouseEnter={() => setHoveredDay(idx)}
                onFocus={() => setHoveredDay(idx)}
                onClick={(event) => {
                  event.stopPropagation();
                  setHoveredDay(idx);
                }}
                aria-label={`${weekDayLabels[idx]} slot`}
                className={cn(
                  'pointer-events-auto flex h-[54px] flex-col items-center justify-center gap-1 rounded-lg border font-mono text-[11px] font-semibold transition-colors duration-150',
                  active
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300',
                )}
              >
                <span>{day}</span>
                {active ? (
                  <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                ) : (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-slate-400">
                    <path d="M3.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5M2.5 5.5h7v5h-7z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Section 4: uniform text-only resting cards with theme-adaptive sliding diagram overlays on hover or tap. */
export function WhyYouNeed() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="why-you-need-one" className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-10 dark:border-white/10 sm:py-14">
      <div className="shell">
        <Reveal className="min-w-0 max-w-3xl">
          <p className="eyebrow">{whyYouNeed.eyebrow}</p>
          <h2 className="mt-2.5 h2">
            {whyYouNeed.h2}
          </h2>
          <p className="mt-3 body-lg">{whyYouNeed.sub}</p>
          <p className="mt-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 break-anywhere">
            {whyYouNeed.sourcePrefix}{' '}
            <a
              href={officialDocuments.sebiCircular2025.url}
              target="_blank"
              rel="noreferrer noopener"
              className="break-anywhere text-blue-700 underline decoration-blue-700/35 underline-offset-2 transition-colors duration-150 ease-smooth hover:text-blue-900 hover:decoration-blue-900 dark:text-blue-400 dark:decoration-blue-400/45 dark:hover:text-blue-300"
            >
              {whyYouNeed.sourceCitation}
            </a>
          </p>
        </Reveal>

        <ScrollableRail
          className="mt-7 py-2 md:overflow-visible"
          ariaLabel="Why static IP rules matter"
          hint="Swipe points"
        >
          <Reveal className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-4 md:grid md:grid-cols-3 md:gap-5">
            {whyYouNeed.cards.map((card, index) => {
              const isOpen = openIndex === index;
              return (
                <TiltCard
                  key={card.title}
                  maxTilt={3}
                  className="flex h-auto w-[84%] max-w-[304px] shrink-0 self-stretch snap-start md:h-full md:w-auto md:max-w-none"
                >
                  <article
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                        setOpenIndex(index);
                      }
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                        setOpenIndex((prev) => (prev === index ? null : prev));
                      }
                    }}
                    onTouchStart={() => setOpenIndex(index)}
                    onMouseLeave={() => {
                      if (isOpen) setOpenIndex(null);
                    }}
                    className="fx-card group relative flex h-full min-h-[226px] w-full flex-col justify-between overflow-hidden p-4 sm:min-h-[246px] sm:p-6"
                  >
                    {/* Resting clean white card: text alone across all 3 cards */}
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-display text-3xl font-bold leading-none tracking-[-0.04em] text-emerald-900/25 transition-colors duration-200 ease-out group-hover:text-emerald-700/55 dark:text-emerald-300/25 dark:group-hover:text-emerald-400/60 num sm:text-4xl">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-700/20 bg-emerald-600/[0.07] px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                            {index === 0 ? 'IP Consistency' : index === 1 ? 'Rule · Traceable' : 'Limit · 1 / week'}
                          </span>
                        </div>
                        <h3 className="h3 mt-3.5 sm:mt-4">{card.title}</h3>
                        <p className="mt-1.5 body-sm sm:mt-2">{card.body}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-white/10 sm:mt-5 sm:pt-3">
                        <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Hover to view diagram
                        </span>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setOpenIndex((prev) => (prev === index ? null : index));
                          }}
                          aria-expanded={isOpen}
                          aria-label={`View diagram for ${card.title}`}
                          className="font-mono text-[11px] font-semibold text-emerald-700 transition-colors hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          Diagram →
                        </button>
                      </div>
                    </div>

                    {/* Theme-adaptive sliding diagram overlay (pure white in light mode, forest-green in dark mode) */}
                    <div
                      className={cn(
                        'pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-white p-4 text-ink transition-[transform,opacity] duration-200 ease-out dark:bg-[#102820] dark:text-white sm:p-5',
                        isOpen
                          ? 'pointer-events-auto translate-y-0 opacity-100'
                          : 'translate-y-full opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-white/15">
                        <div className="min-w-0">
                          <span className="font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                            0{index + 1} · {card.title}
                          </span>
                        </div>
                        {isOpen ? (
                          <button
                            type="button"
                            onTouchStart={(event) => event.stopPropagation()}
                            onClick={(event) => {
                              event.stopPropagation();
                              setOpenIndex(null);
                            }}
                            className="pointer-events-auto shrink-0 rounded border border-slate-300 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                          >
                            Close
                          </button>
                        ) : null}
                      </div>

                      <div className="mt-2.5 flex-1">
                        <WhyOverlayDiagram index={index} />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </Reveal>
        </ScrollableRail>

        <SmartLink
          to={whyYouNeed.link.to}
          className="link-underline mt-6 inline-flex text-[15px] font-semibold"
        >
          {whyYouNeed.link.label}
        </SmartLink>
      </div>
    </section>
  );
}
