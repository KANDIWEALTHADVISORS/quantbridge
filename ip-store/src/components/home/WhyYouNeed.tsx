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
    const prevIp = dynamicIps[ipStep];
    const nextIp = dynamicIps[(ipStep + 1) % dynamicIps.length];
    return (
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-emerald-300">
            {simulateFixed ? 'Static IP Route Active' : 'Live IP Comparison'}
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSimulateFixed((prev) => !prev);
            }}
            aria-pressed={simulateFixed}
            className="pointer-events-auto rounded-md border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-200 transition-colors duration-150 hover:bg-emerald-500/35"
          >
            {simulateFixed ? 'Show home IP' : 'Test 103.x.x.x'}
          </button>
        </div>

        <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none" aria-hidden="true">
          <g style={{ opacity: simulateFixed ? 0.45 : 1, transition: 'opacity 150ms ease-out' }}>
            <rect x="2" y="4" width="102" height="34" rx="7" fill="#172033" stroke="#334155" />
            <text x="12" y="25" fill="#CBD5E1" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              {prevIp}
            </text>
            <path d="M108 21h18" stroke="#FB7185" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="130" y="4" width="102" height="34" rx="7" fill="#3B1523" stroke="#FB7185" />
            <text x="140" y="25" fill="#FDA4AF" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              {nextIp}
            </text>
            <path d="M236 21h10" stroke="#FB7185" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="248" y="4" width="70" height="34" rx="7" fill="#3B1523" stroke="#FB7185" />
            <text x="283" y="25" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Rejected
            </text>
          </g>
          <line x1="2" y1="49" x2="318" y2="49" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <g>
            <rect x="2" y="60" width="134" height="34" rx="7" fill="#0C3528" stroke="#34D399" strokeWidth={simulateFixed ? 1.8 : 1.2} />
            <text x="14" y="81" fill="#6EE7B7" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              103.x.x.x Fixed
            </text>
            <path d="M142 77h72" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M142 77h72" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
            <path d="m209 73 5 4-5 4" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="220" y="60" width="98" height="34" rx="7" fill="#0C3528" stroke="#34D399" strokeWidth={simulateFixed ? 1.8 : 1.2} />
            <text x="269" y="81" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Accepted ✓
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
          <span className="font-semibold uppercase tracking-[0.06em] text-emerald-300">
            Single-User Attribution
          </span>
          <span className="text-emerald-200">SEBI 5.I(d)</span>
        </div>
        <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="76" height="38" rx="7" fill="#172033" stroke="#334155" />
          <circle cx="18" cy="20" r="4.5" stroke="#34D399" strokeWidth="1.5" />
          <path d="M11 31c1.8-3.2 12.2-3.2 14 0" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
          <text x="31" y="27" fill="#F8FAFC" fontSize="12.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
            You
          </text>
          <path d="M82 23h22" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M82 23h22" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
          <rect x="108" y="4" width="106" height="38" rx="7" fill="#0C3528" stroke="#34D399" />
          <text x="161" y="27" textAnchor="middle" fill="#6EE7B7" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            103.x.x.x
          </text>
          <path d="M218 23h16" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M218 23h16" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
          <rect x="236" y="4" width="82" height="38" rx="7" fill="#0C3528" stroke="#34D399" />
          <text x="277" y="27" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Traced ✓
          </text>
          <rect x="2" y="56" width="188" height="36" rx="7" fill="#172033" stroke="#334155" />
          <text x="14" y="79" fill="#CBD5E1" fontSize="12" fontWeight="500" fontFamily="DM Sans, sans-serif">
            Shared VPN / Café Wi-Fi
          </text>
          <path d="M194 74h14" stroke="#FB7185" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="210" y="56" width="108" height="36" rx="7" fill="#3B1523" stroke="#FB7185" />
          <text x="264" y="79" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Unverified ✕
          </text>
        </svg>
      </div>
    );
  }

  const activeDay = hoveredDay ?? 0;

  return (
    <div
      onMouseLeave={() => setHoveredDay(null)}
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
        <span className="font-semibold uppercase tracking-[0.06em] text-emerald-300">
          {hoveredDay === null ? '7-Day IP Lock Window' : `${weekDayLabels[hoveredDay]} · Allowed Slot`}
        </span>
        <span className="text-emerald-200">NSE 2025</span>
      </div>
      <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none" aria-hidden="true">
        <text x="2" y="18" fill="#F8FAFC" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          {hoveredDay === null ? 'Weekly exchange window' : `${weekDayLabels[hoveredDay]} · 1 change / 7d window`}
        </text>
        <text x="318" y="18" textAnchor="end" fill="#6EE7B7" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Max 1 / wk
        </text>
        <line x1="20" y1="33" x2="300" y2="33" stroke="rgba(255,255,255,0.16)" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="20" y1="33" x2="300" y2="33" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="packet-flow" />
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
          const x = 2 + idx * 46;
          const active = idx === activeDay;
          return (
            <g
              key={`overlay-${day}-${idx}`}
              onMouseEnter={() => setHoveredDay(idx)}
              className="pointer-events-auto"
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x}
                y="40"
                width="38"
                height="50"
                rx="6"
                fill={active ? '#0C3528' : '#172033'}
                stroke={active ? '#34D399' : '#334155'}
                strokeWidth={active ? 1.6 : 1}
              />
              <text
                x={x + 19}
                y="60"
                textAnchor="middle"
                fill={active ? '#6EE7B7' : '#CBD5E1'}
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {day}
              </text>
              {active ? (
                <circle cx={x + 19} cy="77" r="4" fill="#34D399" />
              ) : (
                <path
                  d={`M${x + 15} 75v-2.2a3.5 3.5 0 0 1 7 0V75m-8 0h9v7h-9z`}
                  stroke="#94A3B8"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Section 4: uniform text-only resting cards with sliding dark diagram overlays on hover or tap. */
export function WhyYouNeed() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="why-you-need-one" className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-16 dark:border-white/10 sm:py-24">
      <div className="shell">
        <Reveal className="min-w-0 max-w-3xl">
          <p className="eyebrow">{whyYouNeed.eyebrow}</p>
          <h2 className="mt-3 h2">
            {whyYouNeed.h2}
          </h2>
          <p className="mt-5 body-lg">{whyYouNeed.sub}</p>
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300 break-anywhere">
            {whyYouNeed.sourcePrefix}{' '}
            <a
              href={officialDocuments.sebiCircular2025.url}
              target="_blank"
              rel="noreferrer noopener"
              className="break-anywhere text-slate-800 underline decoration-slate-400 underline-offset-2 transition-colors duration-150 ease-smooth hover:text-green-700 hover:decoration-green-700 dark:text-slate-100 dark:decoration-white/35 dark:hover:text-emerald-300 dark:hover:decoration-emerald-400"
            >
              {whyYouNeed.sourceCitation}
            </a>
          </p>
        </Reveal>

        <ScrollableRail
          className="mt-10 py-2 md:overflow-visible"
          ariaLabel="Why static IP rules matter"
          hint="Swipe points"
        >
          <Reveal className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-5 md:grid md:grid-cols-3 md:gap-6">
            {whyYouNeed.cards.map((card, index) => {
              const isOpen = openIndex === index;
              return (
                <TiltCard
                  key={card.title}
                  maxTilt={3}
                  className="h-full w-[84%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <article
                    onMouseLeave={() => {
                      if (isOpen) setOpenIndex(null);
                    }}
                    className="fx-card group relative flex h-full min-h-[268px] flex-col justify-between overflow-hidden p-5 sm:p-6"
                  >
                    {/* Resting clean white card: text alone across all 3 cards */}
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-display text-4xl font-bold leading-none tracking-[-0.04em] text-emerald-900/25 transition-colors duration-200 ease-out group-hover:text-emerald-700/55 dark:text-emerald-300/25 dark:group-hover:text-emerald-400/60 num">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={
                              index === 0
                                ? 'inline-flex items-center rounded-full border border-rose-200/90 bg-rose-50/90 px-3 py-1 font-mono text-[11px] font-semibold text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-300'
                                : 'inline-flex items-center rounded-full border border-emerald-200/90 bg-emerald-50/80 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                            }
                          >
                            {index === 0 ? 'Risk · Dynamic IP' : index === 1 ? 'Rule · Traceable' : 'Limit · 1 / week'}
                          </span>
                        </div>
                        <h3 className="h3 mt-5">{card.title}</h3>
                        <p className="mt-2.5 body-sm">{card.body}</p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-white/10">
                        <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Hover to view diagram
                        </span>
                        <button
                          type="button"
                          onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                          aria-expanded={isOpen}
                          aria-label={`View diagram for ${card.title}`}
                          className="font-mono text-[11px] font-semibold text-emerald-700 transition-colors hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          Diagram →
                        </button>
                      </div>
                    </div>

                    {/* Contained sliding forest-green diagram overlay popping up on hover or click */}
                    <div
                      className={cn(
                        'pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-[#102820] p-5 text-white transition-[transform,opacity] duration-200 ease-out sm:p-6',
                        isOpen
                          ? 'pointer-events-auto translate-y-0 opacity-100'
                          : 'translate-y-full opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                        <div className="min-w-0">
                          <span className="font-mono text-[10.5px] font-semibold text-emerald-300">
                            0{index + 1} · {card.title}
                          </span>
                        </div>
                        {isOpen ? (
                          <button
                            type="button"
                            onClick={() => setOpenIndex(null)}
                            className="pointer-events-auto shrink-0 rounded border border-white/20 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-white hover:bg-white/10"
                          >
                            Close
                          </button>
                        ) : null}
                      </div>

                      <div className="mt-3 flex-1">
                        <WhyOverlayDiagram index={index} />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </Reveal>
        </ScrollableRail>

        <SmartLink to={whyYouNeed.link.to} className="link-underline mt-9 inline-flex text-[15px]">
          {whyYouNeed.link.label}
        </SmartLink>
      </div>
    </section>
  );
}
