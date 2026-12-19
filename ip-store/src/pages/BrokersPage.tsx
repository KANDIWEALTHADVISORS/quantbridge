import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { routes, seo } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { BrokerCheck } from '@/components/home/BrokerCheck';
import { ComparePreview } from '@/components/home/ComparePreview';
import { Badge } from '@/components/ui/Badge';
import { BrokerLogo } from '@/components/ui/BrokerLogo';
import { TiltCard } from '@/components/ui/Card3D';
import { BrokerVerifyDiagram } from '@/components/ui/ContextDiagrams';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/cn';

type ProtocolFilter = 'all' | 'verified' | 'check';
type RouteSimMode = 'ipv4' | 'ipv6' | 'dynamic';

const routeModes: {
  id: RouteSimMode;
  label: string;
  ip: string;
  brokerOutcome: string;
  statusNote: string;
  detail: string;
  allowed: boolean;
}[] = [
  {
    id: 'ipv4',
    label: 'Static IPv4 · ₹350/mo',
    ip: '103.x.x.x',
    brokerOutcome: 'Whitelisted · Works everywhere',
    statusNote: 'Static · Fixed exit',
    detail: 'Works with every listed broker even if your home Wi-Fi or hotspot changes mid-session.',
    allowed: true,
  },
  {
    id: 'ipv6',
    label: 'Static IPv6 · ₹150/mo',
    ip: '2001:db8::x',
    brokerOutcome: 'Whitelisted · Supported brokers',
    statusNote: 'Static · Fixed exit',
    detail: 'Accepted on modern IPv6-ready brokers including Zerodha.',
    allowed: true,
  },
  {
    id: 'dynamic',
    label: 'Home Wi-Fi (Dynamic)',
    ip: '49.36.x.x (rotates)',
    brokerOutcome: 'Blocked on IP mismatch',
    statusNote: 'Unstable · Rotates',
    detail: 'Router restarts or SIM tower switches change your IP and fail the broker whitelist check.',
    allowed: false,
  },
];


/** /brokers — visual routing flow, protocol simulator, search, and filterable broker list. */
export function BrokersPage() {
  useDocumentMeta({ title: seo.brokers.title, description: seo.home.description });
  const [filter, setFilter] = useState<ProtocolFilter>('all');
  const [routeMode, setRouteMode] = useState<RouteSimMode>('ipv4');
  const [hoveredDirectoryId, setHoveredDirectoryId] = useState<string | null>(null);

  const activeRoute = routeModes.find((m) => m.id === routeMode) ?? routeModes[0];

  const filteredBrokers = useMemo(() => {
    if (filter === 'verified') return brokers.filter((b) => Boolean(b.protocols?.length));
    if (filter === 'check') return brokers.filter((b) => !b.protocols?.length);
    return brokers;
  }, [filter]);

  return (
    <>
      <PageHeader
        compact
        eyebrow="Brokers"
        title="Supported brokers & static IP setup"
        intro={<p>Check IPv4 and IPv6 support for your broker, test how orders verify, and open your broker’s setup guide.</p>}
        aside={
          <TiltCard maxTilt={3.2} float>
            <div className="surface-dark relative overflow-hidden rounded-xl p-5 text-white">
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                Quick Compatibility Snapshot
              </p>
              <dl className="mt-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <dt className="text-slate-300">IPv4 static IP (₹350/mo + GST)</dt>
                  <dd className="font-mono font-semibold text-emerald-300">All listed brokers</dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <dt className="text-slate-300">IPv6 static IP (₹150/mo + GST)</dt>
                  <dd className="font-mono font-semibold text-slate-200">IPv6-ready brokers</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Extra or switch broker</dt>
                  <dd className="font-mono font-semibold text-slate-200 num">₹50/mo (prorated)</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200 py-8 dark:border-white/10 sm:py-10">
        <div className="shell space-y-5">
          <Reveal className="reveal-stagger grid items-stretch gap-4 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Search your broker',
                body: 'Check right below whether your broker accepts IPv4, IPv6, or both.',
                spec: 'All 7+ listed brokers',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                num: '02',
                title: 'Get your dedicated IP',
                body: 'IPv4 works everywhere (₹350/mo + GST); IPv6 starts at ₹150/mo + GST.',
                spec: 'IPv4 ₹350 · IPv6 ₹150',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3.5" y="5" width="17" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                num: '03',
                title: 'Whitelist once in API settings',
                body: 'Paste the IP in your broker portal. Extra brokers are ₹50/mo; switch once a day per IP (₹50/mo, prorated).',
                spec: '₹50/mo extra or switch',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3 4.5 6.3v5.4c0 4.8 3.2 8.2 7.5 9.8 4.3-1.6 7.5-5 7.5-9.8V6.3L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="m8.8 12.1 2.2 2.2 4.5-4.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
              },
            ].map((step) => (
              <TiltCard key={step.num} maxTilt={3} className="h-full">
                <div className="fx-card group relative flex h-full flex-col justify-between overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/70 hover:shadow-md dark:hover:border-emerald-400/65 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500/70 via-teal-400/40 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 num">{step.num}</span>
                      <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-200/80 bg-emerald-50/70 text-emerald-700 transition-colors duration-150 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {step.icon}
                      </span>
                    </div>
                    <h2 className="h4 mt-3 text-ink dark:text-slate-100">{step.title}</h2>
                    <p className="body-sm mt-2">{step.body}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] font-medium text-slate-500 dark:border-white/10 dark:text-slate-400">
                    <span>{step.spec}</span>
                    <span className="text-emerald-700 dark:text-emerald-400">Step {step.num}</span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </Reveal>

          {/* Split Interactive Protocol & Route Simulator */}
          <Reveal delay={80} className="fx-card bg-white p-5 dark:bg-[#171A2E] sm:p-7">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="min-w-0">
                <p className="eyebrow">Interactive route simulator</p>
                <h2 className="h3 mt-2 text-ink dark:text-slate-100">Compare how brokers see each route</h2>
                <p className="body-sm mt-2">
                  Switch between a dedicated QuantBridge address and a standard home internet connection.
                </p>

                <div
                  role="tablist"
                  aria-label="Select route type to simulate"
                  className="mt-5 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1"
                >
                  {routeModes.map((mode) => {
                    const active = mode.id === routeMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRouteMode(mode.id)}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ease-smooth',
                          active
                            ? mode.allowed
                              ? 'border-emerald-600 bg-gradient-to-r from-[#ECFDF5] to-[#EEF2FF]/60 ring-2 ring-emerald-500/25 dark:border-emerald-400 dark:from-emerald-950/60 dark:to-indigo-950/40'
                              : 'border-rose-400 bg-rose-50/70 ring-2 ring-rose-400/20 dark:border-rose-400/70 dark:bg-rose-950/45'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/25 dark:hover:bg-white/[0.06]',
                        )}
                      >
                        <span className="min-w-0 font-display text-sm font-semibold text-ink dark:text-slate-100">{mode.label}</span>
                        <span
                          className={cn(
                            'whitespace-nowrap shrink-0 font-mono text-xs font-medium num',
                            mode.allowed ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300',
                          )}
                        >
                          {mode.statusNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <TiltCard maxTilt={2.2} className="min-w-0">
                <div className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                      Broker API check
                    </span>
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold',
                        activeRoute.allowed ? 'text-emerald-300' : 'text-rose-300',
                      )}
                    >
                      {activeRoute.brokerOutcome}
                    </span>
                  </div>

                  <div key={activeRoute.id} className="mt-4 space-y-3.5 fade-in">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050810] px-3.5 py-3">
                      <svg viewBox="0 0 500 84" className="h-auto w-full" fill="none" aria-hidden="true">
                        {/* Local socket origin */}
                        <circle cx="34" cy="42" r="20" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1.5" />
                        <text x="34" y="40" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          WI-FI
                        </text>
                        <text x="34" y="51" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                          5G/ISP
                        </text>

                        {/* Connector 1 */}
                        <line x1="54" y1="42" x2="152" y2="42" stroke={activeRoute.allowed ? '#10B981' : '#FB7185'} strokeWidth="2" strokeDasharray="4 4" />
                        <circle cy="42" r="3.5" fill={activeRoute.allowed ? '#34D399' : '#FB7185'}>
                          <animate attributeName="cx" values="58;148" dur="1.4s" repeatCount="indefinite" />
                        </circle>

                        {/* Center seen-by-broker address shield */}
                        <rect
                          x="152"
                          y="14"
                          width="174"
                          height="56"
                          rx="12"
                          fill={activeRoute.allowed ? 'rgba(16,185,129,0.18)' : 'rgba(244,63,94,0.16)'}
                          stroke={activeRoute.allowed ? '#34D399' : '#FB7185'}
                          strokeWidth="1.6"
                        />
                        <text
                          x="239"
                          y="34"
                          textAnchor="middle"
                          fill={activeRoute.allowed ? '#6EE7B7' : '#FDA4AF'}
                          fontSize="9"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {activeRoute.allowed ? 'SEEN BY BROKER' : 'UNREGISTERED IP'}
                        </text>
                        <text x="239" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          {activeRoute.ip}
                        </text>

                        {/* Connector 2 */}
                        <line x1="326" y1="42" x2="394" y2="42" stroke={activeRoute.allowed ? '#34D399' : '#FB7185'} strokeWidth="2" strokeDasharray={activeRoute.allowed ? 'none' : '3 4'} />
                        {activeRoute.allowed ? (
                          <circle cy="42" r="3.5" fill="#A3E635">
                            <animate attributeName="cx" values="330;390" dur="1.4s" repeatCount="indefinite" />
                          </circle>
                        ) : (
                          <path d="M354 36l12 12M366 36l-12 12" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" />
                        )}

                        {/* Broker Firewall Outcome */}
                        <path
                          d="M442 14 L486 24 V44 C486 58 466 68 442 74 C418 68 398 58 398 44 V24 Z"
                          fill={activeRoute.allowed ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}
                          stroke={activeRoute.allowed ? '#84CC16' : '#FB7185'}
                          strokeWidth="1.6"
                        />
                        <text
                          x="442"
                          y="45"
                          textAnchor="middle"
                          fill={activeRoute.allowed ? '#D9F99D' : '#FECDD3'}
                          fontSize="9.5"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {activeRoute.allowed ? 'PASS ✓' : 'BLOCK ✕'}
                        </text>
                      </svg>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">{activeRoute.detail}</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <BrokerCheck />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-10 dark:border-white/10 sm:py-12">
        <div className="shell">
          <Reveal>
            <BrokerVerifyDiagram />
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Directory</p>
              <h2 className="h3 mt-2">Supported brokers ({filteredBrokers.length})</h2>
            </div>

            <SlidingTabs
              role="group"
              ariaLabel="Filter brokers by protocol support"
              value={filter}
              onChange={setFilter}
              options={[
                { id: 'all', label: 'All brokers' },
                { id: 'verified', label: 'IPv4 · IPv6' },
                { id: 'check', label: 'Broker-specific check' },
              ]}
            />
          </Reveal>

          {filteredBrokers.length > 1 ? (
            <div
              key={filter}
              className="flow-marquee pop-in mt-6 py-4"
              aria-label="Supported brokers directory"
              onMouseLeave={() => setHoveredDirectoryId(null)}
            >
              <div className="flow-marquee-track flow-marquee-track--slow">
                {[0, 1].map((copyIdx) => (
                  <ul
                    key={copyIdx}
                    aria-hidden={copyIdx === 1 || undefined}
                    className={cn(
                      'flow-marquee-group',
                      copyIdx === 1 && 'flow-marquee-duplicate',
                    )}
                  >
                    {filteredBrokers.map((broker) => {
                      const isHovered = hoveredDirectoryId === broker.id;
                      const hasHover = hoveredDirectoryId !== null;
                      return (
                        <li key={`${copyIdx}-${broker.id}`} className="w-[300px] shrink-0 sm:w-[335px]">
                          <Link
                            to={`${routes.brokers}/${broker.id}`}
                            tabIndex={copyIdx === 1 ? -1 : undefined}
                            onMouseEnter={() => setHoveredDirectoryId(broker.id)}
                            onMouseLeave={() => setHoveredDirectoryId(null)}
                            onFocus={() => setHoveredDirectoryId(broker.id)}
                            onBlur={() => setHoveredDirectoryId(null)}
                            className={cn(
                              'group flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-150 ease-out',
                              isHovered
                                ? 'z-10 -translate-y-1 border-emerald-500/70 bg-white text-ink shadow-[0_18px_38px_-16px_rgba(16,185,129,0.22)] dark:border-emerald-400/60 dark:bg-[#1B223C] dark:text-white dark:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)]'
                                : hasHover
                                  ? 'border-slate-200/70 bg-white/80 opacity-65 dark:border-white/10 dark:bg-[#171A2E]/65'
                                  : 'border-slate-200/80 bg-white shadow-xs dark:border-white/10 dark:bg-[#171A2E]',
                            )}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                  <BrokerLogo
                                    id={broker.id}
                                    size="md"
                                    className={cn(
                                      'transition-shadow duration-150',
                                      isHovered && 'shadow-md',
                                    )}
                                  />
                                  <span className="truncate font-display text-[16px] font-semibold text-ink dark:text-slate-100">
                                    {broker.name}
                                  </span>
                                </div>
                                <span className="flex shrink-0 items-center gap-1.5">
                                  {broker.protocols ? (
                                    broker.protocols.map((p) => (
                                      <Badge
                                        key={p}
                                        tone={p === 'ipv6' ? 'mint' : 'neutral'}
                                      >
                                        {p === 'ipv4' ? 'IPv4' : 'IPv6'}
                                      </Badge>
                                    ))
                                  ) : (
                                    <Badge tone="neutral">
                                      Check broker
                                    </Badge>
                                  )}
                                </span>
                              </div>

                              <p className="mt-4 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                                {broker.protocols?.includes('ipv6')
                                  ? 'Supports dedicated IPv4 and IPv6 static IPs for API order whitelisting.'
                                  : 'Dedicated IPv4 static IP with step-by-step API whitelist setup guide.'}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs dark:border-white/10">
                              <span
                                className={cn(
                                  'font-medium transition-colors duration-150',
                                  isHovered ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400',
                                )}
                              >
                                View {broker.name} setup guide
                              </span>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'font-mono font-semibold transition-transform duration-150 ease-smooth',
                                  isHovered ? 'translate-x-1 text-emerald-700 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500',
                                )}
                              >
                                →
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </div>
          ) : (
            <ul key={filter} className="pop-in mt-6 grid max-w-md grid-cols-1">
              {filteredBrokers.map((broker) => {
                const isHovered = hoveredDirectoryId === broker.id;
                return (
                  <li key={broker.id}>
                    <Link
                      to={`${routes.brokers}/${broker.id}`}
                      onMouseEnter={() => setHoveredDirectoryId(broker.id)}
                      onMouseLeave={() => setHoveredDirectoryId(null)}
                      className={cn(
                        'group flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-150 ease-out',
                        isHovered
                          ? '-translate-y-1 border-emerald-500/70 bg-white text-ink shadow-[0_18px_38px_-16px_rgba(16,185,129,0.22)] dark:border-emerald-400/60 dark:bg-[#1B223C] dark:text-white dark:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)]'
                          : 'border-slate-200/80 bg-white shadow-xs dark:border-white/10 dark:bg-[#171A2E]',
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <BrokerLogo id={broker.id} size="md" />
                            <span className="truncate font-display text-[16px] font-semibold text-ink dark:text-slate-100">
                              {broker.name}
                            </span>
                          </div>
                          <span className="flex shrink-0 items-center gap-1.5">
                            {broker.protocols?.map((p) => (
                              <Badge
                                key={p}
                                tone={p === 'ipv6' ? 'mint' : 'neutral'}
                              >
                                {p === 'ipv4' ? 'IPv4' : 'IPv6'}
                              </Badge>
                            ))}
                          </span>
                        </div>
                        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                          Supports dedicated IPv4 and IPv6 static IPs for API order whitelisting.
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs dark:border-white/10">
                        <span className={cn('font-medium', isHovered ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400')}>
                          View {broker.name} setup guide
                        </span>
                        <span aria-hidden="true" className={cn('font-mono font-semibold', isHovered ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500')}>
                          →
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <ComparePreview />
    </>
  );
}
