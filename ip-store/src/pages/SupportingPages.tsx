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
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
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
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Verification standard
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Expected IPv4 output</dt>
                  <dd className="font-mono font-semibold text-white num">103.x.x.x</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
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

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:items-start">
          <Reveal className="fx-card p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Step 1 · Command check</p>
                <h2 className="mt-1.5 h3">Test from terminal or Python</h2>
              </div>
              <SlidingTabs
                ariaLabel="Verification command language"
                size="sm"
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

            <p className="mt-3 body-sm">
              Run this command with the credentials shown on your QuantBridge dashboard to confirm traffic exits through your
              dedicated static IP:
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800/80 bg-[#050810] text-emerald-300">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[11px] font-medium text-slate-400">
                  {activeSnippet.label} check
                </span>
                <CopyButton
                  value={activeSnippet.code}
                  label="Copy command"
                  copiedLabel="Copied"
                  className="border-white/15 bg-white/10 text-xs text-white hover:bg-white/15"
                />
              </div>
              <pre key={snippetLang} className="fade-in overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                <code>{activeSnippet.code}</code>
              </pre>
            </div>

            <p className="mt-3 small">
              Expected output: <span className="font-mono font-semibold text-ink dark:text-slate-100">103.x.x.x</span> (or{' '}
              <span className="font-mono font-semibold text-ink dark:text-slate-100">2001:db8::x</span> for IPv6).{' '}
              {activeSnippet.note}
            </p>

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
                          'flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-150',
                          done
                            ? 'border-emerald-500/40 bg-emerald-50/70 text-ink dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-white'
                            : 'border-slate-200/90 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#111322] dark:text-slate-300',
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
                          {done ? '✓' : idx + 1}
                        </span>
                        <span>{label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80} className="surface-dark rounded-2xl p-6 text-white sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-emerald-400">Interactive comparison</p>
              <span className="font-mono text-xs text-slate-400">Exit path trace</span>
            </div>
            <h2 className="mt-2 h3 text-white">Direct internet vs QuantBridge proxy</h2>
            <p className="mt-2 text-sm text-slate-300">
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
                  onClick={() => setSimulatedIp(option)}
                  aria-pressed={simulatedIp === option}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-150',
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
              className="fade-in mt-5 space-y-3 rounded-xl border border-white/10 bg-[#050810] p-4 font-mono text-xs"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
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

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ButtonLink to={routes.dashboard} variant="accent" size="md">
                Open dashboard to copy credentials
              </ButtonLink>
              <ButtonLink
                to={routes.setupGuides}
                variant="outline"
                size="md"
                className="border-white/20 text-white hover:bg-white/10 hover:text-white"
              >
                Setup guides →
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-mint border-b border-slate-200/80 py-12 dark:border-white/10">
        <div className="shell">
          <RoutingDiagram variant="light" />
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

                  {/* Compact live packet path strip */}
                  <div
                    aria-hidden="true"
                    className="mt-3.5 rounded-lg border border-slate-200/80 bg-slate-50/85 px-3 py-2.5 transition-colors duration-200 group-hover:border-emerald-400/50 group-hover:bg-emerald-50/40 dark:border-white/10 dark:bg-[#0D1324] dark:group-hover:border-emerald-400/40"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-semibold text-ink dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100">
                        Algo
                      </span>
                      <svg viewBox="0 0 42 8" className="h-2 w-8 shrink-0" fill="none">
                        <path d="M1 4h40" stroke="var(--diagram-mint-border)" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
                        <path d="M1 4h40" stroke="var(--diagram-emerald)" strokeWidth="1.6" strokeLinecap="round" className="packet-flow" />
                      </svg>
                      <span className="rounded border border-emerald-500/45 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                        2001:db8::x
                      </span>
                      <svg viewBox="0 0 42 8" className="h-2 w-8 shrink-0" fill="none">
                        <path d="M1 4h40" stroke="var(--diagram-mint-border)" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
                        <path d="M1 4h40" stroke="var(--diagram-emerald)" strokeWidth="1.6" strokeLinecap="round" className="packet-flow" />
                      </svg>
                      <span className="rounded border border-emerald-500/35 bg-white px-2 py-0.5 font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-white/[0.05] dark:text-emerald-300">
                        Zerodha ✓
                      </span>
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

                  {/* Compact live packet path strip */}
                  <div
                    aria-hidden="true"
                    className="mt-3.5 rounded-lg border border-slate-200/80 bg-slate-50/85 px-3 py-2.5 transition-colors duration-200 group-hover:border-sky-400/50 group-hover:bg-sky-50/40 dark:border-white/10 dark:bg-[#0D1324] dark:group-hover:border-sky-400/40"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-semibold text-ink dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100">
                        Algo
                      </span>
                      <svg viewBox="0 0 42 8" className="h-2 w-8 shrink-0" fill="none">
                        <path d="M1 4h40" stroke="var(--diagram-sky-border)" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
                        <path d="M1 4h40" stroke="var(--diagram-sky-border)" strokeWidth="1.6" strokeLinecap="round" className="packet-flow" />
                      </svg>
                      <span className="rounded border border-sky-500/45 bg-sky-50 px-2 py-0.5 font-semibold text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200">
                        103.x.x.x
                      </span>
                      <svg viewBox="0 0 42 8" className="h-2 w-8 shrink-0" fill="none">
                        <path d="M1 4h40" stroke="var(--diagram-sky-border)" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
                        <path d="M1 4h40" stroke="var(--diagram-sky-border)" strokeWidth="1.6" strokeLinecap="round" className="packet-flow" />
                      </svg>
                      <span className="rounded border border-sky-500/35 bg-white px-2 py-0.5 font-semibold text-sky-800 dark:border-sky-400/30 dark:bg-white/[0.05] dark:text-sky-200">
                        All Brokers ✓
                      </span>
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
            <article key={item.title} className="fx-card fx-highlight-glow flex flex-col justify-between p-6">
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
          <RoutingDiagram variant="light" />
        </div>
      </section>

      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 md:grid-cols-2">
          <div className="fx-card p-6 sm:p-7">
            <p className="eyebrow">Data plane · Mumbai</p>
            <h2 className="mt-2 h3">Current status &amp; resilience</h2>
            <p className="mt-2.5 body-sm">{operationalCopy.dataCentreAndCity}</p>
            <p className="mt-2.5 body-sm">{reliabilityPage.reliability.whereWeRun.uptimeNote}</p>
            <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
              <SmartLink to={routes.reliability} className="link-underline text-sm">
                See how we prevent the five IP failures →
              </SmartLink>
            </div>
          </div>

          <div className="fx-card p-6 sm:p-7">
            <p className="eyebrow">Account notices</p>
            <h2 className="mt-2 h3">Renewal &amp; expiry email schedule</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {postClickCopy.expirySubjects.map((item) => (
                <li
                  key={item.when}
                  className="rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-2.5 transition-colors hover:border-emerald-500/40 dark:border-slate-700 dark:bg-[#111322]"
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

export function AboutPage() {
  useDocumentMeta({ title: seo.about.title, description: seo.home.description });
  const [previewTab, setPreviewTab] = useState<ProductPreviewTab>('dashboard');

  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="About QuantBridge"
        intro={<p>{brand.brandLine}</p>}
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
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
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Operated by</dt>
                  <dd className="text-right font-semibold text-white">K&amp;I Wealth Tech Pvt. Ltd.</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Data centre region</dt>
                  <dd className="font-mono text-emerald-300">Mumbai, India</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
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
      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">How the product works</p>
              <h2 className="mt-2 h2">Built for broker API whitelisting, not DIY servers</h2>
              <p className="mt-2.5 body">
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

          <Reveal delay={70} className="mt-8">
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

                <div className="mt-5 grid gap-4 md:grid-cols-4">
                  {[
                    ['01 · Account', 'Google sign-in or Email OTP with clickwrap agreement acceptance.'],
                    ['02 · Configuration', 'Instant IPv4 (₹350) / IPv6 (₹150) selection, broker & extra broker picker.'],
                    ['03 · Payment', '18% GST itemized upfront; optional GSTIN & automatic PAN > ₹2,00,000 check.'],
                    ['04 · Your IP', 'Dedicated IP, host, port, username & password displayed immediately after payment.'],
                  ].map(([title, copy]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/75 p-4 dark:border-white/10 dark:bg-[#111322]"
                    >
                      <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">{title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div key="routing" className="fade-in">
                <RoutingDiagram variant="light" />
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
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Email</dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono text-white">{operationalCopy.supportEmail}</span>
                    <CopyButton
                      value={operationalCopy.supportEmail}
                      label="Copy"
                      copiedLabel="Copied"
                      className="border-white/20 bg-white/10 px-2 py-1 text-xs text-white hover:bg-white/15"
                    />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Support window</dt>
                  <dd className="text-right font-mono text-xs text-emerald-300">{operationalCopy.supportHoursWindow}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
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
                {QUICK_HELP_TOPICS.map((item) => (
                  <button
                    key={item.topic}
                    type="button"
                    onClick={() => helpBot.open(item.topic)}
                    className="group rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-[#111322] dark:hover:border-emerald-400/50 dark:hover:bg-[#171A2E]"
                  >
                    <span className="flex items-center justify-between gap-2 font-display text-sm font-semibold text-ink group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                      <span>{item.topic}</span>
                      <span aria-hidden="true" className="text-xs transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.summary}
                    </span>
                  </button>
                ))}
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
  const [activityTab, setActivityTab] = useState<'sample' | 'empty'>('sample');

  const referralCode = 'QB-ALGO01';
  const referralLink = `https://quantbridge.in/login?ref=${referralCode}`;

  return (
    <>
      <PageHeader
        eyebrow="Referral"
        title="Share QuantBridge with friends who trade via broker APIs"
        intro={
          <p>
            Share your personal referral link and code when logged into an eligible account. Referees must sign up directly
            from your link; referral program rules and eligibility are governed by Clause 22 of our Terms.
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
                  <dt className="text-slate-300">Referral code</dt>
                  <dd className="font-mono font-semibold text-white">{referralCode}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Attribution window</dt>
                  <dd className="font-mono text-xs text-emerald-300">Sign-up link only</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <dt className="text-slate-300">Retroactive code edits</dt>
                  <dd className="font-mono text-xs text-slate-200">Not permitted</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell space-y-8">
          {/* Clean 3-step attribution visualizer */}
          <Reveal className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Copy your referral link',
                body: 'Share your personal sign-up link or code with traders who place orders through broker APIs.',
              },
              {
                step: '02',
                title: 'Direct sign-up attribution',
                body: 'Referees must sign up directly from your link; codes cannot be added retroactively after registration.',
              },
              {
                step: '03',
                title: 'Track order activity',
                body: 'Qualified referrals update in your activity log once their lease order is paid and active.',
              },
            ].map((item) => (
              <div key={item.step} className="fx-card p-5">
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">{item.step}</span>
                <h2 className="mt-1.5 font-display text-base font-semibold text-ink dark:text-white">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={70} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="fx-card flex flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="eyebrow">Your referral link</p>
                <h2 className="mt-1.5 h3">Invite link &amp; code</h2>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-[#111322]">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm font-medium text-ink dark:text-slate-100">{referralLink}</p>
                    <p className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">Code: {referralCode}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <CopyButton value={referralCode} label="Copy code" copiedLabel="Copied" />
                    <CopyButton value={referralLink} label="Copy link" copiedLabel="Copied" variant="solid" />
                  </div>
                </div>
                <p className="mt-3 body-sm">
                  Share it with friends who trade through a broker API. They need to sign up straight from this link.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-sm dark:border-white/10">
                <SmartLink to={`${routes.terms}#clause-22`} className="link-underline">
                  Read Clause 22 rules →
                </SmartLink>
                <SmartLink to={routes.dashboard} className="link-underline">
                  Back to your dashboard →
                </SmartLink>
              </div>
            </div>

            <div className="fx-card flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow">Referral ledger</p>
                    <h2 className="mt-1 h3">Activity log</h2>
                  </div>
                  <SlidingTabs
                    ariaLabel="Preview referral activity state"
                    size="sm"
                    tone="soft"
                    value={activityTab}
                    onChange={setActivityTab}
                    options={[
                      { id: 'sample', label: 'Recent activity' },
                      { id: 'empty', label: 'Empty state' },
                    ]}
                  />
                </div>

                {activityTab === 'empty' ? (
                  <div
                    key="empty"
                    className="fade-in mt-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-6 text-sm text-slate-600 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-300"
                  >
                    <p className="font-medium text-ink dark:text-slate-100">No referrals recorded yet.</p>
                    <p className="mt-1">
                      No referrals yet. Share your link with friends who trade through a broker API.
                    </p>
                  </div>
                ) : (
                  <div key="sample" className="fade-in mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                    <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-400">
                      <span>Referee</span>
                      <span>Signed up</span>
                      <span className="text-right">Status</span>
                    </div>
                    <div className="grid grid-cols-[1fr_auto_auto] items-center gap-3 bg-white px-4 py-3 font-mono text-xs text-slate-700 dark:bg-[#171A2E] dark:text-slate-300">
                      <span className="font-semibold text-ink dark:text-slate-100">Ra••• K.</span>
                      <span className="num">12 Dec 2026</span>
                      <span className="text-right font-semibold text-emerald-700 dark:text-emerald-400">Bought an IP ✓</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-5 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500 dark:border-white/10 dark:text-slate-400">
                Per Clause 22, credits accrue only after the referee order is active and paid for, reverse on refunds or
                chargebacks, and exclude self-referrals.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}