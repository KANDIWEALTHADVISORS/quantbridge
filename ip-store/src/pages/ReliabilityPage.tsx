import { useState } from 'react';
import { reliabilityPage, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { SafeguardPipelineDiagram } from '@/components/ui/ContextDiagrams';
import { cn } from '@/lib/cn';

const reliabilityIcons = [
  'M4.5 9.5a11 11 0 0 1 15 0M7.5 13a6.8 6.8 0 0 1 9 0M12 17h.01',
  'M4 7h12M12 3l4 4-4 4M20 17H8m4-4-4 4 4 4',
  'M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01',
  'M3 6h12v9H3zM9 18h6M18 9h3v10h-5',
  'M8 2.5v3M16 2.5v3M4 8.5h16M5 5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 5Z',
];

function SafeguardGraphic({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="mt-4 rounded-xl border border-white/10 bg-[#050810]/90 p-4">
      <svg viewBox="0 0 340 74" className="h-auto w-full" fill="none">
        {index === 0 ? (
          <>
            <rect x="4" y="14" width="96" height="46" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="52" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Home Wi-Fi drops
            </text>
            <text x="52" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              Hotspot on
            </text>
            <path d="M104 37h26" stroke="rgba(52,211,153,0.35)" strokeWidth="2" strokeLinecap="round" />
            <path d="M104 37h26" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="signal-rail" />
            <circle cx="106" cy="37" r="2.6" fill="#34D399" className="packet-pulse-x" />
            <rect x="132" y="14" width="98" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="181" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              103.x.x.x
            </text>
            <text x="181" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              Unchanged
            </text>
            <path d="M234 37h18" stroke="rgba(52,211,153,0.35)" strokeWidth="2" strokeLinecap="round" />
            <path d="M234 37h18" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="signal-rail" />
            <rect x="254" y="14" width="82" height="46" rx="8" fill="rgba(16,185,129,0.22)" stroke="#34D399" />
            <text x="295" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Orders OK ✓
            </text>
          </>
        ) : index === 1 ? (
          <>
            <rect x="4" y="6" width="110" height="28" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="59" y="24" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Home / Hotspot
            </text>
            <rect x="4" y="40" width="110" height="28" rx="6" fill="rgba(16,185,129,0.16)" stroke="#34D399" />
            <text x="59" y="58" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Data-centre IP
            </text>
            <path d="M118 20c22 0 22 17 44 17" stroke="#64748B" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M118 54c22 0 22-17 44-17" stroke="rgba(52,211,153,0.38)" strokeWidth="2" strokeLinecap="round" />
            <path d="M118 54c22 0 22-17 44-17" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="signal-rail" />
            <rect x="166" y="14" width="170" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="251" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Same registered IP held
            </text>
            <text x="251" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Headers stripped · No leak
            </text>
          </>
        ) : index === 2 ? (
          <>
            <rect x="4" y="14" width="100" height="46" rx="8" fill="rgba(244,63,94,0.14)" stroke="rgba(251,113,133,0.5)" />
            <text x="54" y="34" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Hardware fault
            </text>
            <text x="54" y="50" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif">
              Node swapped
            </text>
            <path d="M108 37h26" stroke="rgba(52,211,153,0.35)" strokeWidth="2" strokeLinecap="round" />
            <path d="M108 37h26" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="signal-rail" />
            <circle cx="110" cy="37" r="2.6" fill="#34D399" className="packet-pulse-x" />
            <rect x="136" y="14" width="200" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="236" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Same static IP address stays yours
            </text>
            <text x="236" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              No need to re-whitelist
            </text>
          </>
        ) : index === 3 ? (
          <>
            <rect x="4" y="14" width="98" height="46" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="53" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Broker 1 &amp; 2
            </text>
            <text x="53" y="50" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
              Registered IPs
            </text>
            <path d="M106 37h26" stroke="rgba(52,211,153,0.35)" strokeWidth="2" strokeLinecap="round" />
            <path d="M106 37h26" stroke="#34D399" strokeWidth="2" strokeLinecap="round" className="signal-rail" />
            <circle cx="108" cy="37" r="2.6" fill="#34D399" className="packet-pulse-x" />
            <rect x="134" y="14" width="202" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="235" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              1 backup IP supported by NSE
            </text>
            <text x="235" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              No login / trading password needed
            </text>
          </>
        ) : (
          <>
            {['−7d', '−3d', '−1d', 'Grace'].map((step, i) => {
              const x = 6 + i * 84;
              const isGrace = i === 3;
              return (
                <g key={step}>
                  <rect
                    x={x}
                    y="14"
                    width="74"
                    height="46"
                    rx="8"
                    fill={isGrace ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.14)'}
                    stroke={isGrace ? 'rgba(251,191,36,0.5)' : 'rgba(52,211,153,0.45)'}
                  />
                  <text
                    x={x + 37}
                    y="35"
                    textAnchor="middle"
                    fill={isGrace ? '#FDE68A' : '#6EE7B7'}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {step}
                  </text>
                  <text
                    x={x + 37}
                    y="50"
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize="9.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {isGrace ? '3d window' : 'Reminder'}
                  </text>
                </g>
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
}

/** /reliability-and-security — interactive 5-safeguard showcase and 7 security guarantees. */
export function ReliabilityPage() {
  useDocumentMeta(seo.reliability);
  const [activeSafeguard, setActiveSafeguard] = useState(0);
  const [activeSecurity, setActiveSecurity] = useState<number | null>(null);
  const currentSafeguard =
    reliabilityPage.reliability.items[activeSafeguard] ?? reliabilityPage.reliability.items[0];

  return (
    <>
      <PageHeader
        eyebrow="Reliability and security"
        title={reliabilityPage.h1}
        intro={<p>{reliabilityPage.intro}</p>}
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-8 dark:border-white/10 sm:py-10">
        <Reveal className="shell">
          <SafeguardPipelineDiagram />
        </Reveal>
      </section>

      <section id="reliable" className="bg-fintech-warm scroll-mt-[84px] border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Failure safeguards</p>
            <h2 className="mt-2 max-w-3xl h2">
              {reliabilityPage.reliability.title}
            </h2>
          </Reveal>

          <Reveal className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {/* Left interactive 5-safeguard selector — clean hairline rows with sliding left accent bar */}
            <div
              role="tablist"
              aria-label="Select reliability safeguard"
              className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-white/10 dark:border-white/10"
            >
              {reliabilityPage.reliability.items.map((item, index) => {
                const selected = index === activeSafeguard;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSafeguard(index)}
                    onPointerEnter={() => setActiveSafeguard(index)}
                    onMouseEnter={() => setActiveSafeguard(index)}
                    onTouchStart={() => setActiveSafeguard(index)}
                    onFocus={() => setActiveSafeguard(index)}
                    className={cn(
                      'group relative flex w-full items-center justify-between gap-4 px-4 py-4.5 text-left transition-[transform,background-color,color] duration-150 ease-out hover:translate-x-1 sm:px-5',
                      selected
                        ? 'translate-x-1 bg-white/95 shadow-[inset_0_1px_0_rgba(16,185,129,0.08)] dark:bg-[#171A2E]'
                        : 'hover:bg-white/75 dark:hover:bg-white/[0.04]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-y-2.5 left-0 w-[3px] rounded-full transition-[opacity,transform] duration-150 ease-out',
                        selected
                          ? 'scale-y-100 bg-emerald-600 opacity-100 dark:bg-emerald-400'
                          : 'scale-y-50 bg-emerald-500/60 opacity-0 group-hover:scale-y-100 group-hover:opacity-75',
                      )}
                    />
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={cn(
                          'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,color,background-color,border-color] duration-150 ease-out group-hover:-translate-y-0.5 group-hover:scale-105',
                          selected
                            ? '-translate-y-0.5 scale-105 border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-emerald-700 group-hover:border-emerald-500/50 dark:border-white/15 dark:bg-[#171A2E] dark:text-emerald-300',
                        )}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d={reliabilityIcons[index] ?? reliabilityIcons[0]}
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span
                        className={cn(
                          'font-display text-[15.5px] font-semibold leading-snug transition-colors duration-150',
                          selected ? 'text-ink dark:text-white' : 'text-slate-700 group-hover:text-ink dark:text-slate-200 dark:group-hover:text-white',
                        )}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-xs font-semibold num transition-transform duration-150',
                        selected ? 'translate-x-0.5 text-emerald-700 dark:text-emerald-300' : 'text-slate-400 group-hover:translate-x-0.5 dark:text-slate-500',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Morphing obsidian safeguard architecture detail panel — fixed width & height across all 5 tabs */}
            <TiltCard maxTilt={3.2} className="w-full min-w-0 lg:sticky lg:top-24">
              <div className="surface-dark relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-2xl p-6 text-white sm:min-h-[544px] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                />
                <div key={currentSafeguard.title} className="fade-in flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                        Safeguard architecture
                      </span>
                      <span className="font-mono text-xs text-slate-400 num">
                        {String(activeSafeguard + 1).padStart(2, '0')} / 05
                      </span>
                    </div>

                    <h3 className="h3 mt-4 text-white">{currentSafeguard.title}</h3>
                    {currentSafeguard.problem ? (
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-300">
                        {currentSafeguard.problem}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <SafeguardGraphic index={activeSafeguard} />

                    <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        What we do
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-white">
                        {currentSafeguard.response}
                      </p>
                    </div>

                    {currentSafeguard.footnotes?.length ? (
                      <ul className="mt-3.5 space-y-1 border-t border-white/10 pt-3">
                        {currentSafeguard.footnotes.map((note) => (
                          <li key={note} className="text-xs leading-relaxed text-slate-400">
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <TiltCard maxTilt={2.2} className="mt-8">
            <div className="surface-dark grid grid-cols-1 gap-4 rounded-2xl p-5 text-white sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-6">
              <span className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                {reliabilityPage.reliability.whereWeRun.label}
              </span>
              <p className="text-sm leading-relaxed text-slate-200">
                {reliabilityPage.reliability.whereWeRun.dataCentre}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                {reliabilityPage.reliability.whereWeRun.latency}
              </p>
              <p className="text-sm leading-relaxed text-emerald-300/90">
                {reliabilityPage.reliability.whereWeRun.uptimeNote}
              </p>
            </div>
          </TiltCard>
        </div>
      </section>

      <section id="secure" className="bg-fintech-mint scroll-mt-[84px] py-14 sm:py-16">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Security controls</p>
            <h2 className="mt-2 max-w-3xl h2">{reliabilityPage.security.title}</h2>
          </Reveal>

          <Reveal className="reveal-stagger mt-8 grid grid-cols-1 border-t border-emerald-900/12 dark:border-white/10 md:grid-cols-2">
            {reliabilityPage.security.items.map((item, index) => {
              const isHovered = activeSecurity === index;
              return (
                <article
                  key={item.title}
                  tabIndex={0}
                  onPointerEnter={() => setActiveSecurity(index)}
                  onPointerLeave={() => setActiveSecurity((prev) => (prev === index ? null : prev))}
                  onTouchStart={() => setActiveSecurity(index)}
                  onFocus={() => setActiveSecurity(index)}
                  onBlur={() => setActiveSecurity((prev) => (prev === index ? null : prev))}
                  className={cn(
                    'group relative flex flex-col justify-between border-b border-emerald-900/12 px-2 py-6 outline-none transition-[transform,background-color] duration-150 ease-out hover:translate-x-1 hover:bg-white/75 focus-visible:bg-white/75 dark:border-white/10 dark:hover:bg-white/[0.045] dark:focus-visible:bg-white/[0.045] sm:px-5',
                    isHovered && 'translate-x-1 bg-white/75 dark:bg-white/[0.045]',
                    index % 2 === 0 && 'md:border-r md:pr-8',
                    index % 2 === 1 && 'md:pl-8',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-y-4 left-0 w-[3px] origin-center rounded-full bg-emerald-600 transition-[opacity,transform] duration-150 ease-out dark:bg-emerald-400',
                      isHovered
                        ? 'scale-y-100 opacity-100'
                        : 'scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100 group-focus-visible:scale-y-100 group-focus-visible:opacity-100',
                    )}
                  />
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        'mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,border-color,background-color,color,box-shadow] duration-150 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-sm',
                        isHovered
                          ? '-translate-y-0.5 scale-105 border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                          : 'border-emerald-900/12 bg-white text-emerald-700 dark:border-white/15 dark:bg-[#171A2E] dark:text-emerald-300',
                      )}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M8 1.8 13.2 4v4.1c0 3-2.2 5.1-5.2 6.1-3-1-5.2-3.1-5.2-6.1V4L8 1.8Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3
                          className={cn(
                            'h4 transition-colors duration-150 group-hover:text-emerald-900 dark:group-hover:text-emerald-300',
                            isHovered ? 'text-emerald-900 dark:text-emerald-300' : 'text-ink dark:text-slate-100',
                          )}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={cn(
                            'shrink-0 font-mono text-xs font-medium num transition-colors duration-150',
                            isHovered ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-400 dark:text-slate-500',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')} / 07
                        </span>
                      </div>
                      <p className="mt-2 body-sm">{item.body}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>
    </>
  );
}
