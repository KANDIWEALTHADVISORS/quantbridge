import { useMemo, useState } from 'react';
import {
  brand,
  operationalCopy,
  postClickCopy,
  reliabilityPage,
  routes,
  seo,
  withPlaceholder,
} from '@/config/siteConfig';
import { pricingConfig, plans, terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import { pricingService } from '@/services/api/pricingService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { CopyButton } from '@/components/ui/CopyButton';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import {
  CheckIpTraceDiagram,
  ProductSnapshotDiagram,
  StatusTopologyDiagram,
} from '@/components/ui/ContextDiagrams';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/cn';
import type { IpProtocol, TermMonths } from '@/types';

/* ------------------------------------------------------------------ */
/* Check My IP                                                        */
/* ------------------------------------------------------------------ */

type VerifySnippetLang = 'curl' | 'python' | 'node';
type NetworkSimOption =
  | '49.36.x.x (Home Wi-Fi)'
  | '103.x.x.x (QuantBridge IPv4)'
  | '2001:db8::x (QuantBridge IPv6)';

const VERIFY_SNIPPETS: Record<VerifySnippetLang, { label: string; code: string; note: string }> = {
  curl: {
    label: 'cURL',
    code: 'curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org',
    note: 'Returns your single static IP address straight in the terminal.',
  },
  python: {
    label: 'Python',
    code: `import requests\nproxy = "http://USERNAME:PASSWORD@HOST:PORT"\nprint(requests.get("https://api.ipify.org", proxies={"http": proxy, "https": proxy}).text)`,
    note: 'Verifies that your Python session routes broker traffic via QuantBridge.',
  },
  node: {
    label: 'Node.js',
    code: `// Configure HTTP/HTTPS proxy agent with HOST:PORT & credentials\nfetch("https://api.ipify.org", { dispatcher: proxyAgent }).then(r => r.text()).then(console.log);`,
    note: 'Confirms Node runtime requests carry the registered outbound static IP.',
  },
};

export function CheckMyIpPage() {
  useDocumentMeta({ title: seo.checkMyIp.title, description: seo.home.description });
  const [snippetLang, setSnippetLang] = useState<VerifySnippetLang>('curl');
  const [simulatedIp, setSimulatedIp] = useState<NetworkSimOption>('49.36.x.x (Home Wi-Fi)');
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({ 0: true });

  const isStatic = !simulatedIp.startsWith('49.');
  const activeSnippet = VERIFY_SNIPPETS[snippetLang];

  return (
    <>
      <PageHeader
        compact
        eyebrow="Check my IP"
        title="Verify what IP your setup sends to your broker"
        intro={
          <p>
            Brokers reject orders if requests arrive from a rotating home ISP IP. Run the verification command below after
            configuring your proxy credentials.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Verification standard
              </p>
              <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">Expected IPv4 output</dt>
                  <dd className="font-mono font-semibold text-white num">103.x.x.x</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">Expected IPv6 output</dt>
                  <dd className="font-mono font-semibold text-emerald-300 num">2001:db8::x</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">Payload visibility</dt>
                  <dd className="font-mono text-xs text-slate-200">End-to-end TLS</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-indigo overflow-x-clip border-b border-slate-200/80 py-8 dark:border-white/10 sm:py-10">
        <div className="shell grid min-w-0 max-w-full gap-6 lg:grid-cols-2 lg:items-stretch">
          <Reveal className="h-full min-w-0 max-w-full">
            <TiltCard maxTilt={2.6} className="h-full min-w-0 max-w-full">
              <div className="fx-card fx-highlight-glow group relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden p-4 transition-[border-color,box-shadow] duration-200 ease-out hover:border-emerald-500/55 dark:hover:border-emerald-400/50 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-400 transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
                <div className="min-w-0 max-w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                    <div className="min-w-0">
                      <p className="eyebrow">Step 1 · Command check</p>
                      <h2 className="mt-1.5 h3">Test from terminal or Python</h2>
                    </div>
                    <SlidingTabs
                      ariaLabel="Verification command language"
                      size="sm"
                      singleLine
                      tone="soft"
                      value={snippetLang}
                      onChange={setSnippetLang}
                      options={[
                        { id: 'curl', label: 'cURL' },
                        { id: 'python', label: 'Python' },
                        { id: 'node', label: 'Node.js' },
                      ]}
                    />
                  </div>

                  <p className="mt-3 body-sm break-words">
                    Run this command with the credentials shown on your QuantBridge dashboard to confirm traffic exits through your
                    dedicated static IP:
                  </p>

                  <div className="mt-4 w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#050810] text-emerald-300 transition-colors duration-200 group-hover:border-emerald-500/45">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5 sm:gap-3 sm:px-4">
                      <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium text-slate-300">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                        <span className="truncate">{activeSnippet.label} check</span>
                        <span className="hidden text-slate-500 sm:inline">· api.ipify.org</span>
                      </span>
                      <CopyButton
                        variant="dark"
                        value={activeSnippet.code}
                        label="Copy command"
                        copiedLabel="Copied"
                        className="shrink-0 text-xs"
                      />
                    </div>
                    <pre key={snippetLang} className="fade-in max-w-full overflow-x-auto p-3 font-mono text-[11.5px] leading-relaxed sm:p-4 sm:text-xs">
                      <code className="block max-w-full whitespace-pre">
                        {activeSnippet.code}
                        <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] bg-emerald-400/90 animate-pulse" aria-hidden="true" />
                      </code>
                    </pre>
                  </div>

                  <p className="mt-3 small break-words">
                    Expected output: <span className="font-mono font-semibold text-ink dark:text-slate-100">103.x.x.x</span> (or{' '}
                    <span className="font-mono font-semibold text-ink dark:text-slate-100">2001:db8::x</span> for IPv6).{' '}
                    {activeSnippet.note}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    Pre-flight verification checklist
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      'Copy Host, Port, Username, and Password from your dashboard',
                      'Confirm api.ipify.org returns your leased QuantBridge IP',
                      'Verify the exact same IP is whitelisted inside your broker API settings',
                    ].map((label, idx) => {
                      const done = Boolean(checkedSteps[idx]);
                      return (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                            aria-pressed={done}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-[transform,border-color,background-color] duration-150 ease-out hover:translate-x-0.5',
                              done
                                ? 'border-emerald-500/45 bg-emerald-50/75 text-ink hover:bg-emerald-50 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-white dark:hover:bg-emerald-500/20'
                                : 'border-slate-200/90 bg-slate-50/70 text-slate-700 hover:border-emerald-500/45 hover:bg-emerald-50/40 dark:border-white/10 dark:bg-[#111322] dark:text-slate-300 dark:hover:border-emerald-400/45 dark:hover:bg-[#1A2138]',
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                'grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs font-bold transition-colors',
                                done
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-[#171A2E]',
                              )}
                            >
                              {done ? (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <path d="m2.5 6.2 2.4 2.4 4.6-4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              ) : (
                                idx + 1
                              )}
                            </span>
                            <span>{label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={80} className="h-full min-w-0 max-w-full">
            <TiltCard maxTilt={2.6} tone="dark" className="h-full min-w-0 max-w-full">
              <div className="surface-dark fx-highlight-glow group relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl p-4 text-white transition-[border-color,box-shadow] duration-200 ease-out hover:border-emerald-400/50 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-lime-400 transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
                <div className="min-w-0 max-w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="eyebrow text-emerald-400">Interactive comparison</p>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" aria-hidden="true" />
                      Exit path trace
                    </span>
                  </div>
                  <h2 className="mt-2 h3 text-white">Direct internet vs QuantBridge proxy</h2>
                  <p className="mt-2 text-sm text-slate-300 break-words">
                    Select an exit mode to compare what your broker API sees when your home router restarts or switches to a hotspot.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(
                      [
                        '49.36.x.x (Home Wi-Fi)',
                        '103.x.x.x (QuantBridge IPv4)',
                        '2001:db8::x (QuantBridge IPv6)',
                      ] as const
                    ).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onPointerEnter={() => setSimulatedIp(option)}
                        onClick={() => setSimulatedIp(option)}
                        aria-pressed={simulatedIp === option}
                        className={cn(
                          'max-w-full break-words rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11px] font-medium transition-[transform,border-color,background-color,color] duration-150 ease-out hover:-translate-y-0.5 sm:px-3 sm:text-xs',
                          simulatedIp === option
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-sm'
                            : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:bg-white/10',
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div
                    key={simulatedIp}
                    className="fade-in mt-5 w-full min-w-0 max-w-full space-y-3 overflow-hidden rounded-xl border border-white/10 bg-[#050810] p-3 font-mono text-xs transition-colors duration-200 group-hover:border-emerald-500/35 sm:p-4"
                  >
                    {/* Animated SVG Packet Telemetry Bar */}
                    <svg viewBox="0 0 460 44" className="h-auto w-full" fill="none" aria-hidden="true">
                      <rect x="2" y="8" width="102" height="28" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(148,163,184,0.3)" />
                      <text x="53" y="26" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        ALGO SOCKET
                      </text>

                      <line x1="104" y1="22" x2="180" y2="22" stroke={isStatic ? '#10B981' : '#F59E0B'} strokeWidth="2" strokeDasharray="4 4" />
                      <circle cy="22" r="3.5" fill={isStatic ? '#34D399' : '#FBBF24'}>
                        <animate attributeName="cx" values="108;176" dur="1.4s" repeatCount="indefinite" />
                      </circle>

                      <rect
                        x="180"
                        y="6"
                        width="110"
                        height="32"
                        rx="8"
                        fill={isStatic ? 'rgba(16,185,129,0.18)' : 'rgba(245,158,11,0.16)'}
                        stroke={isStatic ? '#34D399' : '#FBBF24'}
                      />
                      <text x="235" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        {simulatedIp.startsWith('103.') ? '103.x.x.x' : simulatedIp.startsWith('2001:') ? '2001:db8::x' : '49.36.x.x'}
                      </text>

                      <line x1="290" y1="22" x2="354" y2="22" stroke={isStatic ? '#10B981' : '#FB7185'} strokeWidth="2" strokeDasharray={isStatic ? 'none' : '3 4'} />
                      {isStatic ? (
                        <circle cy="22" r="3.5" fill="#A3E635">
                          <animate attributeName="cx" values="294;350" dur="1.4s" repeatCount="indefinite" />
                        </circle>
                      ) : (
                        <path d="M318 17l8 10M326 17l-8 10" stroke="#FB7185" strokeWidth="2" strokeLinecap="round" />
                      )}

                      <rect
                        x="354"
                        y="8"
                        width="104"
                        height="28"
                        rx="7"
                        fill={isStatic ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.16)'}
                        stroke={isStatic ? '#34D399' : '#FB7185'}
                      />
                      <text
                        x="406"
                        y="26"
                        textAnchor="middle"
                        fill={isStatic ? '#6EE7B7' : '#FDA4AF'}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {isStatic ? 'ALLOW ✓' : 'REJECT ✕'}
                      </text>
                    </svg>

                    <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                      <span className="text-slate-400">Detected exit IP</span>
                      <span
                        className={cn(
                          'font-semibold',
                          isStatic ? 'text-emerald-300' : 'text-amber-300',
                        )}
                      >
                        {isStatic ? 'Whitelisted match ✓' : 'Unregistered ISP IP'}
                      </span>
                    </div>
                    <p className={cn('text-base font-semibold num', isStatic ? 'text-emerald-300' : 'text-amber-300')}>
                      {simulatedIp}
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      {simulatedIp.startsWith('103.')
                        ? 'Matches your registered IPv4 whitelist across Wi-Fi, hotspot, or VPS switches — compatible with all listed brokers ✓'
                        : simulatedIp.startsWith('2001:')
                          ? 'Matches your registered IPv6 whitelist — accepted by Zerodha and IPv6-ready brokers ✓'
                          : 'Rotates on router restart or mobile tower switch — broker API rejects orders under SEBI static IP rules'}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <ButtonLink to={routes.dashboard} variant="accent" size="md">
                    Open dashboard to copy credentials
                  </ButtonLink>
                  <ButtonLink to={routes.setupGuides} variant="inverse" size="md">
                    Setup guides →
                  </ButtonLink>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-mint border-b border-slate-200/80 py-12 dark:border-white/10">
        <div className="shell">
          <CheckIpTraceDiagram />
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* IPv6 Guide                                                         */
/* ------------------------------------------------------------------ */

export function Ipv6GuidePage() {
  useDocumentMeta({ title: seo.ipv6Guide.title, description: seo.home.description });
  const [selectedMonths, setSelectedMonths] = useState<TermMonths>(1);
  const [focusProtocol, setFocusProtocol] = useState<IpProtocol>('ipv6');

  const ipv6Quote = useMemo(
    () => pricingService.estimate({ protocol: 'ipv6', months: selectedMonths, quantity: 1, extraBrokers: 0 }),
    [selectedMonths],
  );
  const ipv4Quote = useMemo(
    () => pricingService.estimate({ protocol: 'ipv4', months: selectedMonths, quantity: 1, extraBrokers: 0 }),
    [selectedMonths],
  );
  const savingsInr = ipv4Quote.subtotalInr - ipv6Quote.subtotalInr;

  return (
    <>
      <PageHeader
        compact
        eyebrow="IPv6 guide"
        title="IPv6 (₹150/month) vs IPv4 (₹350/month)"
        intro={
          <p>
            IPv6 costs ₹150/month + GST instead of ₹350/month + GST, but only use it if your broker explicitly supports
            whitelisting IPv6 addresses.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
              />
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                  Protocol selector guide
                </p>
                <span key={`sav-top-${selectedMonths}`} className="qb-digit-roll rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300 num">
                  Save {formatInr(savingsInr)}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">IPv6 monthly</dt>
                  <dd className="font-mono font-semibold text-emerald-300 num">₹150/mo + GST</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">IPv4 monthly</dt>
                  <dd className="font-mono font-semibold text-white num">₹350/mo + GST</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">IPv4 fallback</dt>
                  <dd className="font-mono text-xs text-slate-200">Strict isolation (no fallback)</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-7 dark:border-white/10 sm:py-9">
        <div className="shell space-y-5">
          <Reveal className="flex flex-col justify-between gap-3 border-b border-emerald-900/12 pb-4 dark:border-white/10 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Cost comparison</p>
              <h2 className="mt-1 h3">Compare term totals before you choose</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SlidingTabs
                ariaLabel="Highlight protocol"
                size="sm"
                tone="soft"
                value={focusProtocol}
                onChange={setFocusProtocol}
                options={[
                  { id: 'ipv6', label: 'IPv6 · ₹150/mo' },
                  { id: 'ipv4', label: 'IPv4 · ₹350/mo' },
                ]}
              />
              <SlidingTabs
                ariaLabel="Compare billing duration"
                size="sm"
                tone="light"
                value={selectedMonths}
                onChange={setSelectedMonths}
                options={terms.map((t) => ({ id: t.months, label: t.label }))}
              />
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {/* IPv6 Card */}
            <Reveal className="h-full">
              <article
                onMouseEnter={() => setFocusProtocol('ipv6')}
                onClick={() => setFocusProtocol('ipv6')}
                className={cn(
                  'fx-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden p-5 transition-all duration-200 ease-out',
                  focusProtocol === 'ipv6'
                    ? 'border-emerald-500/75 ring-1 ring-emerald-500/30 shadow-[0_14px_34px_-14px_rgba(16,185,129,0.28)] dark:border-emerald-400/70 dark:ring-emerald-400/30'
                    : 'hover:border-emerald-500/50 dark:hover:border-emerald-400/45',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 transition-transform duration-200 ease-out',
                    focusProtocol === 'ipv6' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">When to pick IPv6</span>
                    <span key={`v6-${selectedMonths}`} className="qb-digit-roll font-mono text-sm font-bold text-emerald-700 num dark:text-emerald-300">
                      {formatInr(ipv6Quote.subtotalInr)} + GST ({selectedMonths} mo)
                    </span>
                  </div>
                  <h3 className="mt-1.5 h3">Zerodha &amp; IPv6-ready brokers</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                    Zerodha accepts both IPv4 and IPv6 static IPs (2001:db8::x). If you trade on Zerodha and want the lowest
                    monthly rate, IPv6 works out of the box and saves{' '}
                    <span key={`sav-txt-${selectedMonths}`} className="qb-digit-roll inline-block font-semibold text-emerald-700 dark:text-emerald-300">
                      {formatInr(savingsInr)} + GST
                    </span>{' '}
                    over {selectedMonths} month{selectedMonths > 1 ? 's' : ''}.
                  </p>

                  {/* Complete protocol architecture panel */}
                  <div
                    aria-hidden="true"
                    className="mt-3.5 rounded-xl border border-emerald-500/25 bg-slate-50/90 p-3 dark:border-emerald-400/25 dark:bg-[#0D1324]"
                  >
                    <svg viewBox="0 0 340 54" className="h-auto w-full" fill="none">
                      <rect x="2" y="4" width="100" height="46" rx="7" fill="var(--diagram-card)" stroke="var(--diagram-mint-border)" />
                      <text x="12" y="21" fill="var(--diagram-emerald)" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        128-BIT IPv6
                      </text>
                      <text x="12" y="38" fill="var(--diagram-ink)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        2001:db8::x
                      </text>

                      <rect x="122" y="4" width="96" height="46" rx="7" fill="#111322" stroke="rgba(52,211,153,0.45)" />
                      <text x="170" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Mumbai Node
                      </text>
                      <text x="170" y="37" textAnchor="middle" fill="#34D399" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                        Strict v6 · TLS
                      </text>

                      <rect x="238" y="4" width="100" height="46" rx="7" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" />
                      <text x="288" y="22" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        Zerodha
                      </text>
                      <text x="288" y="37" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        IPv6 Ready ✓
                      </text>
                    </svg>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 border-t border-emerald-500/15 pt-2 font-mono text-[10.5px] min-[380px]:grid-cols-3">
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Fallback</span>
                        <span className="font-semibold text-ink dark:text-slate-200">None (Strict)</span>
                      </div>
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Rate</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">₹150/mo</span>
                      </div>
                      <div className="min-[380px]:text-right">
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Term delta</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">−{formatInr(savingsInr)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                  <ButtonLink to={`${routes.getIp}/ipv6?months=${selectedMonths}`} size="md">
                    Get IPv6 (₹150/mo + GST)
                  </ButtonLink>
                  <SmartLink to={routes.brokers} className="link-underline text-sm">
                    Check broker support →
                  </SmartLink>
                </div>
              </article>
            </Reveal>

            {/* IPv4 Card */}
            <Reveal delay={70} className="h-full">
              <article
                onMouseEnter={() => setFocusProtocol('ipv4')}
                onClick={() => setFocusProtocol('ipv4')}
                className={cn(
                  'fx-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden p-5 transition-all duration-200 ease-out',
                  focusProtocol === 'ipv4'
                    ? 'border-sky-500/75 ring-1 ring-sky-500/30 shadow-[0_14px_34px_-14px_rgba(14,165,233,0.25)] dark:border-sky-400/70 dark:ring-sky-400/30'
                    : 'hover:border-sky-500/50 dark:hover:border-sky-400/45',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-sky-500 via-emerald-400 to-sky-500 transition-transform duration-200 ease-out',
                    focusProtocol === 'ipv4' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-slate-600 dark:text-slate-400">When to pick IPv4</span>
                    <span key={`v4-${selectedMonths}`} className="qb-digit-roll font-mono text-sm font-bold text-ink num dark:text-slate-100">
                      {formatInr(ipv4Quote.subtotalInr)} + GST ({selectedMonths} mo)
                    </span>
                  </div>
                  <h3 className="mt-1.5 h3">All listed brokers</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                    If your broker only accepts IPv4 whitelisting or you aren&apos;t sure yet, choose IPv4 (103.x.x.x). Note that
                    IPv4 traffic never falls back to IPv6, and under Clause 10.6 fees are non-refundable once allotted.
                  </p>

                  {/* Complete protocol architecture panel */}
                  <div
                    aria-hidden="true"
                    className="mt-3.5 rounded-xl border border-sky-500/25 bg-slate-50/90 p-3 dark:border-sky-400/25 dark:bg-[#0D1324]"
                  >
                    <svg viewBox="0 0 340 54" className="h-auto w-full" fill="none">
                      <rect x="2" y="4" width="100" height="46" rx="7" fill="var(--diagram-card)" stroke="var(--diagram-indigo-border)" />
                      <text x="12" y="21" fill="var(--diagram-indigo-text)" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        32-BIT IPv4
                      </text>
                      <text x="12" y="38" fill="var(--diagram-ink)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        103.x.x.x
                      </text>

                      <rect x="122" y="4" width="96" height="46" rx="7" fill="#111322" stroke="rgba(56,189,248,0.45)" />
                      <text x="170" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Mumbai Node
                      </text>
                      <text x="170" y="37" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                        Universal · TLS
                      </text>

                      <rect x="238" y="4" width="100" height="46" rx="7" fill="var(--diagram-indigo)" stroke="var(--diagram-indigo-border)" />
                      <text x="288" y="22" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        All listed
                      </text>
                      <text x="288" y="37" textAnchor="middle" fill="var(--diagram-indigo-text)" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        7+ Brokers ✓
                      </text>
                    </svg>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 border-t border-sky-500/15 pt-2 font-mono text-[10.5px] min-[380px]:grid-cols-3">
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Fallback</span>
                        <span className="font-semibold text-ink dark:text-slate-200">None (Strict)</span>
                      </div>
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Rate</span>
                        <span className="font-semibold text-ink dark:text-slate-200">₹350/mo</span>
                      </div>
                      <div className="min-[380px]:text-right">
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Refund rule</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Clause 10.6</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                  <ButtonLink to={`${routes.getIp}/ipv4?months=${selectedMonths}`} variant="outline" size="md">
                    Get IPv4 (₹350/mo + GST)
                  </ButtonLink>
                  <SmartLink to={`${routes.terms}#clause-10`} className="link-underline text-sm">
                    Read Clause 10.6 →
                  </SmartLink>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Business Accounts                                                  */
/* ------------------------------------------------------------------ */

const DESK_QUANTITIES = [5, 10, 25, 50] as const;

export function BusinessAccountsPage() {
  useDocumentMeta({ title: seo.businessAccounts.title, description: seo.home.description });
  const [protocol, setProtocol] = useState<IpProtocol>('ipv4');
  const [quantity, setQuantity] = useState<number>(10);
  const [months, setMonths] = useState<TermMonths>(3);
  const [extraBrokers, setExtraBrokers] = useState<number>(0);

  const quote = useMemo(
    () => pricingService.estimate({ protocol, months, quantity, extraBrokers }),
    [protocol, months, quantity, extraBrokers],
  );
  const monthlyDeskInr = quote.monthlyPerIpWithBrokersInr * quote.quantity;
  const requiresPan = quote.totalInr > pricingConfig.panThresholdInr;
  const overOrderCap = quantity > pricingConfig.perOrderMaxIps;

  return (
    <>
      <PageHeader
        eyebrow="Business & trading desks"
        title="As many IPs as you need, with GST input credit"
        intro={
          <p>
            No personal 5-IP cap. Order as many static IPs as you need (subject to stock and per-order capacity), manage
            bulk renewals in one place, and download GST invoices on every order.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Trading desk highlights
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Per-account IP cap</dt>
                  <dd className="font-mono font-semibold text-white">No 5-IP limit</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">GST input credit</dt>
                  <dd className="font-mono font-semibold text-emerald-300">18% GSTIN invoice</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">PAN verification</dt>
                  <dd className="font-mono text-xs text-slate-200">Invoices &gt; ₹2,00,000</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">Extra brokers</dt>
                  <dd className="font-mono text-xs text-slate-200 num">₹50/mo · Prorated</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      {/* Interactive Desk Order & GST/PAN Estimator */}
      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Desk order estimator</p>
            <h2 className="mt-2 h2">Estimate multi-IP cost, GST credit &amp; PAN rules</h2>
          </Reveal>

          <Reveal delay={70} className="mt-8 grid items-stretch gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="fx-card flex flex-col justify-between p-6 sm:p-7">
              <div className="space-y-6">
                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">IPv4 or IPv6</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {plans.map((plan) => {
                      const active = protocol === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setProtocol(plan.id)}
                          aria-pressed={active}
                          className={cn(
                            'rounded-xl border p-4 text-left transition-all duration-150',
                            active
                              ? 'border-emerald-600/60 bg-mint/65 ring-1 ring-emerald-600/20 dark:border-emerald-400 dark:bg-emerald-500/15'
                              : 'border-slate-200 bg-white hover:border-emerald-500/40 dark:border-slate-700 dark:bg-[#111322]',
                          )}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-display font-semibold text-ink dark:text-white">{plan.name}</span>
                            <span className="font-mono text-sm font-semibold text-ink num dark:text-emerald-300">
                              {formatInr(plan.monthlyInr)}/mo
                            </span>
                          </span>
                          <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">{plan.tagline}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="desk-qty" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Number of dedicated static IPs
                    </label>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Max {pricingConfig.perOrderMaxIps} IPs per order
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {DESK_QUANTITIES.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQuantity(preset)}
                        aria-pressed={quantity === preset}
                        className={cn(
                          'rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all duration-150 num',
                          quantity === preset
                            ? 'border-ink bg-ink text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-300',
                        )}
                      >
                        {preset} IPs
                      </button>
                    ))}
                    <input
                      id="desk-qty"
                      type="number"
                      min={1}
                      max={999}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                      className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-ink focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-[#111322] dark:text-white"
                      aria-label="Custom IP quantity"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">Lease duration</p>
                    <SlidingTabs
                      ariaLabel="Select billing duration"
                      size="sm"
                      tone="soft"
                      value={months}
                      onChange={setMonths}
                      options={terms.map((t) => ({ id: t.months, label: `${t.months} mo` }))}
                    />
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">Extra brokers / IP</p>
                    <SlidingTabs
                      ariaLabel="Extra brokers per IP"
                      size="sm"
                      tone="soft"
                      value={extraBrokers}
                      onChange={setExtraBrokers}
                      options={[
                        { id: 0, label: '0 (1 included)' },
                        { id: 1, label: '+1 (₹50)' },
                        { id: 2, label: '+2 (₹100)' },
                      ]}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                15-digit GSTIN and optional company name can be added inside Step 2 of checkout to generate GST tax invoices.
              </div>
            </div>

            {/* Right dark obsidian quote panel */}
            <TiltCard maxTilt={2.6} tone="dark" className="h-full">
              <div className="surface-dark flex h-full flex-col justify-between rounded-2xl p-6 text-white sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                      Desk invoice preview
                    </span>
                    <span className="font-mono text-xs text-slate-300 num">
                      {quantity} × {protocol.toUpperCase()} · {months} mo
                    </span>
                  </div>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-slate-300">Monthly desk rate</dt>
                      <dd key={`m-${monthlyDeskInr}`} className="qb-digit-roll font-mono font-semibold text-white num">
                        {formatInr(monthlyDeskInr)}/mo
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-slate-300">Taxable subtotal ({months} mo)</dt>
                      <dd key={`s-${quote.subtotalInr}`} className="qb-digit-roll font-mono font-semibold text-white num">
                        {formatInr(quote.subtotalInr)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-slate-300">18% GST (ITC eligible)</dt>
                      <dd key={`g-${quote.gstInr}`} className="qb-digit-roll font-mono text-emerald-300 num">
                        {formatInr(quote.gstInr)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-white/15 pt-4">
                      <dt className="font-display text-base font-semibold text-white">Total invoice value</dt>
                      <dd key={`t-${quote.totalInr}`} className="qb-digit-roll font-mono text-2xl font-bold text-emerald-300 num">
                        {formatInr(quote.totalInr)}
                      </dd>
                    </div>
                  </dl>

                  {overOrderCap ? (
                    <div className="mt-5 rounded-xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs leading-relaxed text-amber-200">
                      Orders above {pricingConfig.perOrderMaxIps} IPs can be split across multiple orders or coordinated with support.
                    </div>
                  ) : requiresPan ? (
                    <div className="mt-5 rounded-xl border border-sky-400/40 bg-sky-500/15 p-3.5 text-xs leading-relaxed text-sky-100">
                      Invoice exceeds ₹2,00,000 (incl. GST): 10-character PAN is required before payment under Clause 12.8.
                    </div>
                  ) : (
                    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs leading-relaxed text-slate-300">
                      Includes GST tax invoice download in your dashboard and bulk expiry management across every IP.
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <ButtonLink
                    to={`${routes.getIp}/${protocol}?business=1&quantity=${Math.min(quantity, pricingConfig.perOrderMaxIps)}&months=${months}&brokers=${1 + extraBrokers}`}
                    variant="accent"
                    size="lg"
                    full
                  >
                    Start a desk order →
                  </ButtonLink>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Optional GSTIN on every order',
              body: 'Enter your company name and 15-digit GSTIN in checkout to claim 18% GST input tax credit.',
            },
            {
              num: '02',
              title: 'PAN rule above ₹2,00,000',
              body: 'Single invoices over ₹2,00,000 (including GST) require your 10-character PAN before payment.',
            },
            {
              num: '03',
              title: 'Bulk renewals & multi-broker',
              body: 'Renew multiple static IPs together in your dashboard. Extra brokers are ₹50/month, prorated.',
            },
          ].map((item) => (
            <article key={item.title} className="fx-card flex flex-col justify-between p-6">
              <div>
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">{item.num}</span>
                <h2 className="mt-2 h4">{item.title}</h2>
                <p className="mt-2 body-sm">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="shell mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink to={`${routes.getIp}?business=1`} size="lg">
            Start a desk order
          </ButtonLink>
          <ButtonLink to={routes.dashboard} variant="outline" size="lg">
            Open dashboard
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Status                                                             */
/* ------------------------------------------------------------------ */

export function StatusPage() {
  useDocumentMeta({ title: seo.status.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="Status"
        title="Service health & operational transparency"
        intro={<p>{operationalCopy.statusNote}</p>}
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-10 dark:border-white/10">
        <div className="shell">
          <StatusTopologyDiagram />
        </div>
      </section>

      <section className="bg-fintech-warm border-b border-slate-200/80 py-10 dark:border-white/10 sm:py-14">
        <div className="shell grid gap-6 md:grid-cols-2">
          <div className="surface-dark relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-white sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  Data plane · Mumbai
                </p>
                <span className="rounded border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  Active
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-xl font-semibold text-white">
                Current status &amp; resilience
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{operationalCopy.dataCentreAndCity}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{reliabilityPage.reliability.whereWeRun.uptimeNote}</p>
            </div>
            <div className="mt-5 border-t border-white/10 pt-4">
              <SmartLink to={`${routes.reliability}#reliable`} className="text-sm font-medium text-emerald-300 underline decoration-emerald-300/45 underline-offset-4 hover:text-emerald-200">
                See how we prevent the five IP failures →
              </SmartLink>
            </div>
          </div>

          <div className="fx-card p-6 transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/60 dark:hover:border-emerald-400/55 sm:p-7">
            <p className="eyebrow">Account notices</p>
            <h2 className="mt-2 h3">Renewal &amp; expiry email schedule</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {postClickCopy.expirySubjects.map((item) => (
                <li
                  key={item.when}
                  className="rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-2.5 transition-[border-color,background-color] duration-150 hover:border-emerald-500/60 hover:bg-emerald-50/50 dark:border-slate-700 dark:bg-[#111322] dark:hover:border-emerald-400/55 dark:hover:bg-emerald-500/10"
                >
                  <span className="block font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    {item.when}
                  </span>
                  <span className="font-mono text-xs">{item.subject}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">{postClickCopy.emailFooter}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* About (Enterprise Fintech SaaS + Real Product Showcase)            */
/* ------------------------------------------------------------------ */

type ProductPreviewTab = 'checkout' | 'dashboard' | 'routing';

const checkoutStages = [
  {
    step: '01 · Account',
    tag: 'Identity & Terms',
    title: 'Google sign-in or Email OTP with clickwrap acceptance',
    summary: 'Sign in with Google or email OTP and record acceptance of the Master IP Leasing Agreement, Privacy Policy, and Schedules.',
    panelLabel: 'Session & Clickwrap',
    status: 'Verified · Ready to configure',
    highlight: 'Account created in under 30s',
  },
  {
    step: '02 · Configuration',
    tag: 'Protocol & Broker',
    title: 'Instant IPv4 (₹350) or IPv6 (₹150) & broker selection',
    summary: 'Choose IPv4 (works with all listed brokers) or IPv6 (for IPv6-ready brokers), pick your primary broker, and optionally add extra brokers (₹50/mo).',
    panelLabel: 'Allotment Config',
    status: 'IPv4 ₹350/mo · 1 Broker included',
    highlight: 'Clear upfront monthly or multi-month math',
  },
  {
    step: '03 · Payment',
    tag: 'GST & PAN Compliance',
    title: '18% GST itemized upfront with optional GSTIN & PAN check',
    summary: 'Review base price plus 18% GST, enter a business GSTIN for input tax credit, and complete PAN verification automatically when an invoice exceeds ₹2,00,000.',
    panelLabel: 'Razorpay / UPI Checkout',
    status: '18% GST itemized · Auto-renew off',
    highlight: 'No recurring auto-debit surprises',
  },
  {
    step: '04 · Your IP',
    tag: 'Immediate Credentials',
    title: 'Dedicated IP, host, port, username & password displayed immediately',
    summary: 'Your static IP address and authenticated proxy login credentials appear on screen right after payment, along with your downloadable GST tax invoice.',
    panelLabel: 'Live Credential Output',
    status: 'Active · Ready to whitelist',
    highlight: 'Paste once in broker API settings',
  },
] as const;

function CheckoutPipelinePreview() {
  const [stageIdx, setStageIdx] = useState(0);
  const current = checkoutStages[stageIdx] ?? checkoutStages[0];

  return (
    <div key="checkout" className="fade-in fx-card overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
        <div>
          <p className="eyebrow">Product screen · 4-step allotment</p>
          <h3 className="mt-1 h3">Sign up, pick protocol &amp; broker, pay via UPI/card, receive credentials</h3>
        </div>
        <ButtonLink to={routes.getIp} size="sm">
          Go to checkout →
        </ButtonLink>
      </div>

      {/* Continuous progression bar */}
      <div className="relative mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-[width] duration-300 ease-smooth"
          style={{ width: `${((stageIdx + 1) / checkoutStages.length) * 100}%` }}
        />
      </div>

      <div role="tablist" aria-label="4-step allotment pipeline" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {checkoutStages.map((stage, idx) => {
          const active = idx === stageIdx;
          const completed = idx < stageIdx;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={active}
              onMouseEnter={() => setStageIdx(idx)}
              onFocus={() => setStageIdx(idx)}
              onClick={() => setStageIdx(idx)}
              className={cn(
                'flex flex-col justify-between rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-smooth',
                active
                  ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-emerald-500/15'
                  : completed
                    ? 'border-emerald-200/80 bg-white dark:border-emerald-400/25 dark:bg-[#111322]'
                    : 'border-slate-200/90 bg-slate-50/75 hover:border-emerald-400/60 dark:border-white/10 dark:bg-[#111322]',
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {active ? 'Active' : completed ? 'Done' : stage.tag}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium leading-snug text-ink dark:text-slate-100">{stage.title}</p>
              </div>
              <p className="mt-3 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">{stage.highlight}</p>
            </button>
          );
        })}
      </div>

      {/* Synchronized live stage detail console */}
      <div className="surface-dark relative mt-4 overflow-hidden rounded-xl p-4 text-white sm:p-5">
        <div
          aria-hidden="true"
          className="flow-beam pointer-events-none absolute -top-16 left-0 h-32 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/12 to-transparent blur-2xl"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            {current.panelLabel}
          </span>
          <span className="font-mono text-[11px] text-slate-300">{current.status}</span>
        </div>
        <div key={current.step} className="mt-3 flex flex-col justify-between gap-3 fade-in sm:flex-row sm:items-center">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-200">{current.summary}</p>
          <span className="shrink-0 font-mono text-xs font-semibold text-emerald-400 num">
            Step {stageIdx + 1} / 4
          </span>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  useDocumentMeta({ title: seo.about.title, description: seo.home.description });
  const [previewTab, setPreviewTab] = useState<ProductPreviewTab>('dashboard');

  return (
    <>
      <PageHeader
        compact
        eyebrow="Company"
        title="About QuantBridge"
        intro={<p>{brand.brandLine}</p>}
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Corporate &amp; platform profile
              </p>
              <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">Operated by</dt>
                  <dd className="text-right font-semibold text-white">K&amp;I Wealth Tech Pvt. Ltd.</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">Data centre region</dt>
                  <dd className="font-mono text-emerald-300">Mumbai, India</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="text-slate-300">Access model</dt>
                  <dd className="font-mono text-xs text-slate-200">Dedicated IPv4 / IPv6 Proxy</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">Governing terms</dt>
                  <dd className="font-mono text-xs text-slate-200">Clause-bound lease · Ver 1.0</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      {/* Interactive Real Product Showcase */}
      <section className="bg-fintech-mint border-b border-slate-200/80 py-9 dark:border-white/10 sm:py-12">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">How the product works</p>
              <h2 className="mt-2 h2">Built for broker API whitelisting, not DIY servers</h2>
              <p className="mt-2 body">
                Inspect each part of the QuantBridge workflow before creating an account — from protocol selection to
                dashboard credentials and encrypted broker routing.
              </p>
            </div>
            <SlidingTabs
              ariaLabel="Inspect real product workflows"
              size="sm"
              tone="light"
              value={previewTab}
              onChange={setPreviewTab}
              options={[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'checkout', label: 'Checkout' },
                { id: 'routing', label: 'Routing path' },
              ]}
            />
          </Reveal>

          <Reveal delay={70} className="mt-6">
            {previewTab === 'dashboard' ? (
              <div key="dashboard" className="fade-in fx-card overflow-hidden p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
                  <div>
                    <p className="eyebrow">Product screen · Your dashboard</p>
                    <h3 className="mt-1 h3">Manage leased IPs, broker credentials, renewals &amp; GST invoices</h3>
                  </div>
                  <ButtonLink to={routes.dashboard} size="sm">
                    Open dashboard →
                  </ButtonLink>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
                  <div className="surface-dark rounded-xl p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="font-mono text-xs font-semibold text-emerald-300">Active lease · IPv4 static IP</span>
                      <span className="font-mono text-xs text-slate-300 num">Expires 31 Dec 2026</span>
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Assigned Static IP</p>
                        <p className="mt-1 font-mono text-lg font-semibold text-white num">103.x.x.x</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Designated Brokers</p>
                        <p className="mt-1 text-sm font-medium text-emerald-300">Zerodha, Upstox</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Proxy Username</p>
                        <p className="mt-1 font-mono text-xs text-slate-200">qb_algo_user_01</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Quick Actions</p>
                        <p className="mt-1 font-mono text-xs text-slate-300">
                          Reveal · Copy password · Renew · Add broker · GST PDF
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/75 p-5 dark:border-white/10 dark:bg-[#111322]">
                    {[
                      ['No auto-renewal surprises', 'Courtesy reminders at 7, 3 & 1 day before expiry; 3-day grace window preserves your IP.'],
                      ['Broker change in place', 'Add extra brokers (₹50/mo) or switch primary broker while keeping the exact same IP.'],
                      ['GST invoices archived', 'Download itemized GST tax invoices and review past lease records anytime.'],
                    ].map(([heading, desc]) => (
                      <div key={heading} className="border-b border-slate-200/70 pb-2.5 last:border-b-0 last:pb-0 dark:border-white/10">
                        <p className="font-display text-sm font-semibold text-ink dark:text-white">{heading}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : previewTab === 'checkout' ? (
              <CheckoutPipelinePreview />
            ) : (
              <div key="routing" className="fade-in">
                <ProductSnapshotDiagram />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Company Governance & Operational Architecture */}
      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal className="fx-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="eyebrow">Legal entity &amp; mission</p>
              <h2 className="mt-2 h3">Operated by K&amp;I Wealth Tech Private Limited</h2>
              <p className="mt-3 body-sm">
                QuantBridge provides dedicated static IPv4 and IPv6 HTTP/HTTPS proxy infrastructure hosted in Mumbai so retail
                and desk algorithmic traders can meet broker IP whitelisting rules without running their own servers.
              </p>
              <p className="mt-3 body-sm">
                We are not affiliated with SEBI, NSE, BSE, or any broker, and we do not provide trading advice or order
                execution software.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10">
              <ButtonLink to={routes.sebiRule} variant="outline" size="md">
                Read SEBI rules summary →
              </ButtonLink>
              <ButtonLink to={routes.terms} variant="outline" size="md">
                Master IP Leasing Agreement →
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={80} className="fx-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="eyebrow">Architecture principles</p>
              <h2 className="mt-2 h3">Designed for trading continuity &amp; privacy</h2>
              <dl className="mt-4 divide-y divide-slate-200/80 text-sm dark:divide-white/10">
                <div className="py-3 first:pt-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Isolated proxy data plane</dt>
                  <dd className="mt-1 text-slate-600 dark:text-slate-400">
                    The proxy data plane runs separately from our website and billing, keeping active IPs routing up to 6 hours during site faults.
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold text-ink dark:text-slate-100">Zero payload inspection</dt>
                  <dd className="mt-1 text-slate-600 dark:text-slate-400">
                    Your broker API keys, access tokens, and orders travel inside end-to-end TLS encryption we cannot read.
                  </dd>
                </div>
                <div className="py-3 last:pb-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Compare before ordering</dt>
                  <dd className="mt-1 text-slate-600 dark:text-slate-400">
                    Honest cost breakdown against AWS cloud servers and ISP static IP add-ons.
                  </dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-200/80 pt-5 text-sm dark:border-white/10">
              <SmartLink to={routes.reliability} className="link-underline">
                Reliability &amp; security →
              </SmartLink>
              <SmartLink to={routes.compare} className="link-underline">
                Compare options →
              </SmartLink>
              <SmartLink to={routes.contact} className="link-underline">
                Contact support →
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                            */
/* ------------------------------------------------------------------ */

const QUICK_HELP_TOPICS = [
  {
    topic: 'Setup & proxy credentials',
    summary: 'Python, Node, desktop proxy configuration, and api.ipify.org verification.',
  },
  {
    topic: 'Broker IPv4 / IPv6 support',
    summary: 'Checking IPv6 acceptance, adding extra brokers (₹50/mo), or switching primary broker.',
  },
  {
    topic: 'GST invoice & PAN over ₹2,00,000',
    summary: 'Adding GSTIN at checkout, downloading tax invoices, and PAN rules under Clause 12.8.',
  },
  {
    topic: 'Renewals & 3-day Grace Period',
    summary: 'Early renewals, courtesy reminders, and retaining your IP inside the 3-day grace window.',
  },
] as const;

export function ContactPage() {
  useDocumentMeta({ title: seo.contact.title, description: seo.home.description });
  const helpBot = useHelpBot();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Support & Help Bot"
        intro={<p>{withPlaceholder.supportHours()}</p>}
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Support desk
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3 sm:items-center">
                  <dt className="shrink-0 text-slate-300">Email</dt>
                  <dd className="flex min-w-0 max-w-full flex-wrap items-center justify-end gap-2">
                    <span className="break-all font-mono text-[12.5px] text-white sm:text-sm">{operationalCopy.supportEmail}</span>
                    <CopyButton
                      variant="dark"
                      value={operationalCopy.supportEmail}
                      label="Copy"
                      copiedLabel="Copied"
                      className="shrink-0 px-2.5 py-1 text-xs"
                    />
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <dt className="text-slate-300">Support window</dt>
                  <dd className="text-right font-mono text-xs text-emerald-300">{operationalCopy.supportHoursWindow}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <dt className="text-slate-300">Email escalation SLA</dt>
                  <dd className="font-mono text-xs text-slate-200">Within 24 hours</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal className="fx-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="eyebrow">Instant assistance</p>
                  <h2 className="mt-1.5 h3">QuantBridge Help Bot</h2>
                </div>
                <Button type="button" size="md" onClick={() => helpBot.open()}>
                  Open Help Bot
                </Button>
              </div>
              <p className="mt-3 body-sm">
                Get immediate answers on setup, brokers, pricing, and renewals, or raise a support query directly. Choose a
                quick topic below to launch with context:
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {QUICK_HELP_TOPICS.map((item, idx) => {
                  const iconPath =
                    idx === 0
                      ? 'M6 7l4 4-4 4M11 15h5'
                      : idx === 1
                        ? 'M4 8.5h12M12 5l4 3.5-4 3.5M16 14.5H4m4-3.5-4 3.5L8 18'
                        : idx === 2
                          ? 'M6 3.5h8l3 3V17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 17V5A1.5 1.5 0 0 1 6.5 3.5ZM8 10h6M8 13.5h4'
                          : 'M6 3.5v2M14 3.5v2M4 8h12M5 5h10a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 16V6.5A1.5 1.5 0 0 1 5 5Z';
                  return (
                    <button
                      key={item.topic}
                      type="button"
                      onClick={() => helpBot.open(item.topic)}
                      className="group rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 text-left transition-colors duration-150 hover:border-emerald-500/60 hover:bg-white dark:border-white/10 dark:bg-[#111322] dark:hover:border-emerald-400/50 dark:hover:bg-[#171A2E]"
                    >
                      <span className="flex items-center justify-between gap-2 font-display text-sm font-semibold text-ink group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                        <span className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-emerald-700 dark:border-white/15 dark:bg-[#171A2E] dark:text-emerald-300"
                          >
                            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                              <path
                                d={iconPath}
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span>{item.topic}</span>
                        </span>
                        <span aria-hidden="true" className="text-xs transition-transform duration-150 group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                      <span className="mt-2 block text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.summary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="fx-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="eyebrow">Corporate &amp; statutory</p>
              <h2 className="mt-1.5 h3">Company &amp; billing details</h2>
              <dl className="mt-4 divide-y divide-slate-200/80 text-sm text-slate-700 dark:divide-white/10 dark:text-slate-300">
                <div className="py-3 first:pt-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Legal entity</dt>
                  <dd className="mt-0.5">K&amp;I Wealth Tech Private Limited</dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold text-ink dark:text-slate-100">Support email &amp; hours</dt>
                  <dd className="mt-0.5 font-mono text-xs sm:text-sm">
                    {operationalCopy.supportEmail} ({operationalCopy.supportHoursWindow})
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold text-ink dark:text-slate-100">Billing &amp; tax invoice</dt>
                  <dd className="mt-0.5">GST tax invoices generated per order (downloadable from your dashboard)</dd>
                </div>
                <div className="py-3 last:pb-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Jurisdiction</dt>
                  <dd className="mt-0.5">Mumbai, Maharashtra, India</dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-200/80 pt-5 text-sm dark:border-white/10">
              <SmartLink to={routes.status} className="link-underline">
                Service status →
              </SmartLink>
              <SmartLink to={routes.terms} className="link-underline">
                Master Agreement →
              </SmartLink>
              <SmartLink to={routes.dashboard} className="link-underline">
                Download GST invoices →
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Referral                                                           */
/* ------------------------------------------------------------------ */

export function ReferralPage() {
  useDocumentMeta({ title: seo.referral.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="Referral"
        title="Share QuantBridge with friends who trade via broker APIs"
        intro={
          <p>
            If and when offered on the Platform, referral program eligibility and attribution rules are governed by
            Clause 22 of our Master IP Address Leasing Agreement.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Clause 22 rules
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Attribution window</dt>
                  <dd className="font-mono text-xs text-emerald-300">Sign-up link only</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Retroactive code edits</dt>
                  <dd className="font-mono text-xs text-slate-200">Not permitted</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">Self-referrals</dt>
                  <dd className="font-mono text-xs text-slate-200">Excluded</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell space-y-8">
          <Reveal className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: 'M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.5 16.5a5.5 5.5 0 0 1 11 0',
                title: 'Eligible account sign-in',
                body: 'Referral links and program availability appear inside eligible customer accounts if active on the Platform.',
              },
              {
                step: '02',
                icon: 'M8.5 11.5 11.5 8.5M7 13a3 3 0 0 1 0-4.2l2-2a3 3 0 0 1 4.2 4.2M13 7a3 3 0 0 1 0 4.2l-2 2a3 3 0 0 1-4.2-4.2',
                title: 'Direct sign-up attribution',
                body: 'Referees must sign up directly from an active referral link; codes cannot be added retroactively after registration.',
              },
              {
                step: '03',
                icon: 'M10 2.5 16 5v4.5c0 3.7-2.6 6.3-6 7.5-3.4-1.2-6-3.8-6-7.5V5l6-2.5Zm-2.5 7 1.8 1.8 3.5-3.6',
                title: 'Order verification',
                body: 'Under Clause 22, qualifying activity applies only after an order is paid and active, and reverses on refunds or chargebacks.',
              },
            ].map((item) => (
              <div key={item.step} className="fx-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">{item.step}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 place-items-center rounded-lg border border-emerald-500/25 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300"
                    >
                      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                        <path
                          d={item.icon}
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-base font-semibold text-ink dark:text-white">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={70} className="fx-card p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Program status</p>
                <h2 className="mt-1.5 h3">No active referral rewards are live yet</h2>
                <p className="mt-2 body-sm">
                  This page outlines the governing rules under Clause 22. Sign in to your dashboard to manage static IP
                  orders, brokers, and GST invoices.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to={routes.dashboard} size="md">
                  Open dashboard
                </ButtonLink>
                <ButtonLink to={`${routes.terms}#clause-22`} variant="outline" size="md">
                  Read Clause 22
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}