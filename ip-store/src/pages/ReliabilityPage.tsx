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

const securityIconPaths = [
  // 01: End-to-end TLS
  'M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3ZM9.5 12l1.8 1.8 3.5-3.6',
  // 02: Credentials lock
  'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v9H5zM12 15.5v.01',
  // 03: Destination allowlist
  'M9 12h6M12 9v6M4.5 6.5h15v11h-15z',
  // 04: IP isolation / 1 customer
  'M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5.5 20a6.5 6.5 0 0 1 13 0',
  // 05: Minimal metadata log
  'M6 5h12v14H6zM9 9h6M9 13h4',
  // 06: Separate auth & broker keys
  'M15 7a4 4 0 1 1-7.5 2H3v3h2.5v2.5H8v2',
  // 07: Compliance & uptime
  'M4 12h4l2-5 4 10 2-5h4',
];

function SafeguardGraphic({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="mt-2.5 rounded-xl border border-white/10 bg-[#050810]/90 p-2.5 sm:p-3">
      <svg viewBox="0 0 340 74" className="mx-auto h-auto max-h-[68px] w-full" fill="none">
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

/** /reliability-and-security — one-view gateway diagram, compact 5-safeguard showcase, and 3-col Security Controls grid. */
export function ReliabilityPage() {
  useDocumentMeta(seo.reliability);
  const [activeSafeguard, setActiveSafeguard] = useState(0);
  const [activeSecurity, setActiveSecurity] = useState<number | null>(null);
  const currentSafeguard =
    reliabilityPage.reliability.items[activeSafeguard] ?? reliabilityPage.reliability.items[0];

  return (
    <>
      <PageHeader
        compact
        eyebrow="Reliability and security"
        title={reliabilityPage.h1}
        intro={<p>{reliabilityPage.intro}</p>}
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-5">
        <Reveal className="shell">
          <SafeguardPipelineDiagram />
        </Reveal>
      </section>

      <section id="reliable" className="bg-fintech-warm scroll-mt-[84px] border-b border-slate-200/80 py-6 dark:border-white/10 sm:py-8">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Failure safeguards</p>
              <h2 className="mt-1 max-w-3xl h2">
                {reliabilityPage.reliability.title}
              </h2>
            </div>
            <p className="shrink-0 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              Hover or tap any safeguard to inspect
            </p>
          </Reveal>

          <Reveal className="mt-5 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-6">
            {/* Left interactive 5-safeguard selector — clean hairline rows */}
            <div
              role="tablist"
              aria-label="Select reliability safeguard"
              className="flex flex-col justify-between divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-white/10 dark:border-white/10"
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
                      'group relative flex flex-1 items-center justify-between gap-3 px-3.5 py-3 text-left transition-[background-color,color] duration-150 ease-out sm:px-4',
                      selected
                        ? 'bg-white/95 shadow-[inset_0_1px_0_rgba(16,185,129,0.08)] dark:bg-[#171A2E]'
                        : 'hover:bg-white/75 dark:hover:bg-white/[0.04]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-y-2 left-0 w-[3px] rounded-full transition-[opacity,transform] duration-150 ease-out',
                        selected
                          ? 'scale-y-100 bg-emerald-600 opacity-100 dark:bg-emerald-400'
                          : 'scale-y-50 bg-emerald-500/60 opacity-0 group-hover:scale-y-100 group-hover:opacity-75',
                      )}
                    />
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-xl border transition-[color,background-color,border-color] duration-150 ease-out',
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-emerald-700 group-hover:border-emerald-500/50 dark:border-white/15 dark:bg-[#171A2E] dark:text-emerald-300',
                        )}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
                          'font-display text-[14.5px] font-semibold leading-snug transition-colors duration-150',
                          selected ? 'text-ink dark:text-white' : 'text-slate-700 group-hover:text-ink dark:text-slate-200 dark:group-hover:text-white',
                        )}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-xs font-semibold num transition-colors duration-150',
                        selected ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-400 dark:text-slate-500',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Solid flat obsidian safeguard architecture detail panel — key-free & blur-free for zero blanking */}
            <div className="w-full min-w-0">
              <div className="surface-dark relative flex min-h-[364px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-5 text-white sm:min-h-[374px] sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                />
                <div className="flex flex-1 flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                        Safeguard architecture
                      </span>
                      <span className="font-mono text-xs text-slate-400 num">
                        {String(activeSafeguard + 1).padStart(2, '0')} / 05
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                      {currentSafeguard.title}
                    </h3>
                    {currentSafeguard.problem ? (
                      <p className="mt-1 text-[13.5px] leading-snug text-slate-300">
                        {currentSafeguard.problem}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <SafeguardGraphic index={activeSafeguard} />

                    <div className="mt-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        What we do
                      </p>
                      <p className="mt-1 text-[13.5px] leading-snug text-white">
                        {currentSafeguard.response}
                      </p>
                    </div>

                    {currentSafeguard.footnotes?.length ? (
                      <ul className="mt-2 space-y-0.5 border-t border-white/10 pt-2">
                        {currentSafeguard.footnotes.map((note) => (
                          <li key={note} className="text-[11.5px] leading-snug text-slate-400">
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <TiltCard maxTilt={2.2} className="mt-4">
            <div className="surface-dark grid grid-cols-1 gap-3 rounded-2xl p-4 text-white sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-5 sm:px-5 sm:py-3.5">
              <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                {reliabilityPage.reliability.whereWeRun.label}
              </span>
              <p className="text-xs leading-snug text-slate-200 sm:text-[13px]">
                {reliabilityPage.reliability.whereWeRun.dataCentre}
              </p>
              <p className="text-xs leading-snug text-slate-300 sm:text-[13px]">
                {reliabilityPage.reliability.whereWeRun.latency}
              </p>
              <p className="text-xs leading-snug text-emerald-300/90 sm:text-[13px]">
                {reliabilityPage.reliability.whereWeRun.uptimeNote}
              </p>
            </div>
          </TiltCard>
        </div>
      </section>

      <section id="secure" className="bg-fintech-mint scroll-mt-[84px] py-6 sm:py-8">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Security controls</p>
              <h2 className="mt-1 max-w-3xl h2">{reliabilityPage.security.title}</h2>
            </div>
            <p className="shrink-0 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              Hover any security control to inspect
            </p>
          </Reveal>

          <div
            onPointerLeave={() => setActiveSecurity(null)}
            onMouseLeave={() => setActiveSecurity(null)}
            className="mt-5 flex flex-wrap justify-center gap-3.5 sm:gap-4"
          >
            {reliabilityPage.security.items.map((item, index) => {
              const isHovered = activeSecurity === index;
              return (
                <article
                  key={item.title}
                  tabIndex={0}
                  onPointerEnter={() => setActiveSecurity(index)}
                  onMouseEnter={() => setActiveSecurity(index)}
                  onFocus={() => setActiveSecurity(index)}
                  onBlur={() => setActiveSecurity((prev) => (prev === index ? null : prev))}
                  className={cn(
                    'group relative flex min-h-[172px] w-full flex-col justify-between rounded-2xl border bg-white/95 p-4 outline-none transition-[transform,border-color,box-shadow,background-color] duration-150 ease-out sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] dark:bg-[#171A2E]/95',
                    isHovered
                      ? '-translate-y-0.5 border-emerald-500/75 bg-white shadow-[0_14px_30px_-14px_rgba(16,185,129,0.22)] ring-1 ring-emerald-500/20 dark:border-emerald-400/70 dark:bg-[#1B223C] dark:ring-emerald-400/25'
                      : 'border-slate-200/85 shadow-2xs hover:-translate-y-0.5 hover:border-emerald-500/55 dark:border-white/10 dark:hover:border-emerald-400/55',
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[border-color,background-color,color,box-shadow] duration-150 ease-out',
                        isHovered
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                          : 'border-emerald-200/85 bg-emerald-50/75 text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-white/15 dark:bg-[#0D1324] dark:text-emerald-300',
                      )}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d={securityIconPaths[index] ?? securityIconPaths[0]}
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-[11px] font-semibold num transition-colors duration-150',
                        isHovered ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-400 dark:text-slate-500',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')} / 07
                    </span>
                  </div>
                  <div className="mt-3 min-w-0 flex-1">
                    <h3
                      className={cn(
                        'font-display text-[15px] font-bold leading-snug transition-colors duration-150',
                        isHovered ? 'text-emerald-800 dark:text-emerald-300' : 'text-ink group-hover:text-emerald-800 dark:text-slate-100 dark:group-hover:text-emerald-300',
                      )}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
