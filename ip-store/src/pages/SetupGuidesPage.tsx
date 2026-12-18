import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { brokerCheck, howItWorks, pickSetup, routes, seo, withPlaceholder } from '@/config/siteConfig';
import { brokers, findBrokerById } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Badge } from '@/components/ui/Badge';
import { BrokerLogo } from '@/components/ui/BrokerLogo';
import { ButtonLink } from '@/components/ui/Button';
import { FlipCard3D, TiltCard } from '@/components/ui/Card3D';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';
import { StackedCardDeck, type DeckTone, type StackedCardItem } from '@/components/ui/StackedCardDeck';
import { cn } from '@/lib/cn';
import { NotFoundPage } from '@/pages/NotFoundPage';

type GuideFilter = 'all' | 'ipv6' | 'check';

const stepDeckTones: DeckTone[] = ['mint', 'indigo', 'sky', 'teal'];

function TimelineIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 19.5c1.5-3.3 4.2-4.8 7-4.8s5.5 1.5 7 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 10h10M7 14h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 10.5h18" stroke="currentColor" strokeWidth="1.6" />
        <path d="m14.5 14.5 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9.5 12 1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const stepPreviewPanels = [
  {
    eyebrow: 'Step 1 · Account preview',
    heading: 'Create your QuantBridge login',
    description: 'Sign up with your email and mobile number—no trading passwords or broker credentials shared with us.',
    panelTitle: 'QuantBridge Account',
    row1Label: 'Account Email',
    row1Value: 'trader@example.com',
    row1Status: 'Verified ✓',
    row2Label: 'IP Allowance',
    row2Value: 'As many IPs as you need (add optional GSTIN)',
  },
  {
    eyebrow: 'Step 2 · Selection preview',
    heading: 'Pick IPv4 or IPv6 and term',
    description: 'Choose IPv4 (₹350/mo + GST) for every broker on our list or IPv6 (₹150/mo + GST) for supported brokers.',
    panelTitle: 'Order Selection',
    row1Label: 'Protocol & Rate',
    row1Value: 'Static IPv4 · ₹350/mo + 18% GST',
    row1Status: '1 broker included',
    row2Label: 'Extra / Switch Broker',
    row2Value: '₹50/mo extra or ₹50/mo prorated switch (once a day/IP)',
  },
  {
    eyebrow: 'Step 3 · Issuance preview',
    heading: 'Credentials appear on screen immediately',
    description: 'After payment succeeds, your static IP, port, username, and password are shown right away.',
    panelTitle: 'Issued Proxy Details',
    row1Label: 'Static IP & Port',
    row1Value: '103.x.x.x:8080',
    row1Status: 'Ready now ✓',
    row2Label: 'Username & Password',
    row2Value: 'ip_849102 · •••••••••••• (HTTP / HTTPS Proxy)',
  },
  {
    eyebrow: 'Step 4 · Broker portal preview',
    heading: 'Where to paste your static IP',
    description: 'Log in to your broker API portal, open your API key settings, and paste the dedicated static IP shown on screen.',
    panelTitle: 'Broker API Settings',
    row1Label: 'Registered Static IP',
    row1Value: '103.x.x.x',
    row1Status: 'Whitelisted ✓',
    row2Label: 'Backup Static IP (optional)',
    row2Value: '1 backup IP allowed under NSE rules',
  },
];

/**
 * /setup-guides and /setup-guides/:brokerId — visual 4-step timeline,
 * synchronized interactive stack/console preview, code & tool flip card, and filterable broker guides.
 */
const codeExamples = [
  {
    id: 'python-requests',
    label: 'Python (requests)',
    lang: 'python',
    code: `# Send your broker API calls through your QuantBridge static IP
import requests

proxy = "http://USERNAME:PASSWORD@HOST:PORT"
session = requests.Session()
session.proxies = {"http": proxy, "https": proxy}`,
  },
  {
    id: 'python-aiohttp',
    label: 'Python (aiohttp)',
    lang: 'python',
    code: `import aiohttp

proxy = "http://USERNAME:PASSWORD@HOST:PORT"
async with aiohttp.ClientSession() as session:
    async with session.post("https://api.broker.in/orders", proxy=proxy) as resp:
        data = await resp.json()`,
  },
  {
    id: 'node',
    label: 'Node',
    lang: 'javascript',
    code: `import { ProxyAgent } from "undici";

const dispatcher = new ProxyAgent("http://USERNAME:PASSWORD@HOST:PORT");
const res = await fetch("https://api.broker.in/orders", { dispatcher });`,
  },
  {
    id: 'curl',
    label: 'cURL',
    lang: 'bash',
    code: `curl -x http://USERNAME:PASSWORD@HOST:PORT \\
  https://api.ipify.org`,
  },
  {
    id: 'go',
    label: 'Go',
    lang: 'go',
    code: `proxyURL, _ := url.Parse("http://USERNAME:PASSWORD@HOST:PORT")
client := &http.Client{
  Transport: &http.Transport{Proxy: http.ProxyURL(proxyURL)},
}`,
  },
  {
    id: 'java',
    label: 'Java',
    lang: 'java',
    code: `HttpClient client = HttpClient.newBuilder()
  .proxy(ProxySelector.of(new InetSocketAddress("HOST", PORT)))
  .authenticator(new Authenticator() { /* USERNAME & PASSWORD */ })
  .build();`,
  },
  {
    id: 'csharp',
    label: 'C#',
    lang: 'csharp',
    code: `var handler = new HttpClientHandler {
  Proxy = new WebProxy("http://HOST:PORT") {
    Credentials = new NetworkCredential("USERNAME", "PASSWORD")
  },
  UseProxy = true
};
using var client = new HttpClient(handler);`,
  },
] as const;

export function SetupGuidesPage() {
  const { brokerId } = useParams();
  const broker = brokerId ? findBrokerById(brokerId) : undefined;
  const [filter, setFilter] = useState<GuideFilter>('all');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [toolModeFlipped, setToolModeFlipped] = useState(false);
  const [hoveredGuideId, setHoveredGuideId] = useState<string | null>(null);
  const [activeCodeId, setActiveCodeId] = useState<string>(codeExamples[0].id);
  const [copiedIp, setCopiedIp] = useState(false);
  const helpBot = useHelpBot();

  const handleCopyStaticIp = () => {
    navigator.clipboard?.writeText('103.x.x.x').catch(() => {});
    setCopiedIp(true);
    window.setTimeout(() => setCopiedIp(false), 1800);
  };

  const selectedSnippet = codeExamples.find((c) => c.id === activeCodeId) ?? codeExamples[0];

  useDocumentMeta({
    title: broker ? `${broker.name} setup guide | QuantBridge` : seo.setupGuides.title,
    description: seo.home.description,
  });

  const visibleBrokers = useMemo(() => {
    if (filter === 'ipv6') return brokers.filter((b) => b.protocols?.includes('ipv6'));
    if (filter === 'check') return brokers.filter((b) => !b.protocols?.length);
    return brokers;
  }, [filter]);

  if (brokerId && !broker) return <NotFoundPage />;

  const selfCoder = pickSetup.personas[0];
  const toolUser = pickSetup.personas[1];
  const activePreview = stepPreviewPanels[activeStepIndex] ?? stepPreviewPanels[0];

  return (
    <>
      <PageHeader
        eyebrow="Setup guides"
        title={broker ? broker.name : howItWorks.h2}
        intro={
          <div className="space-y-3">
            {broker ? (
              <p>
                {broker.protocols
                  ? brokerCheck.foundTemplate(
                      broker.name,
                      broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')),
                    )
                  : brokerCheck.foundWithoutProtocolsTemplate(broker.name)}
              </p>
            ) : null}
            <p>{howItWorks.steps[3].body}</p>
          </div>
        }
        aside={
          broker ? (
            <TiltCard maxTilt={3.2} float>
              <div className="fx-card p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                  Protocols
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {broker.protocols ? (
                    broker.protocols.map((protocol) => (
                      <Badge key={protocol} tone="mint">
                        {protocol === 'ipv4' ? 'IPv4' : 'IPv6'}
                      </Badge>
                    ))
                  ) : (
                    <Badge tone="neutral">Check with your broker</Badge>
                  )}
                </div>
                <ButtonLink
                  to={`${routes.getIp}/${broker.protocols?.includes('ipv6') ? 'ipv6' : 'ipv4'}`}
                  full
                  className="mt-5"
                >
                  Get your static IP
                </ButtonLink>
                {broker.note ? (
                  <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-400/30 dark:bg-amber-950/45 dark:text-amber-200">
                    {broker.note}
                  </p>
                ) : null}
              </div>
            </TiltCard>
          ) : null
        }
      />

      {/* Visual 4-step timeline with synchronized stacked deck & live console preview */}
      <section className="bg-fintech-mint border-b border-slate-200 py-8 dark:border-white/10 sm:py-10">
        <div className="shell">
          <Reveal>
            <div className="mb-5 max-w-2xl">
              <p className="eyebrow">Step-by-step timeline</p>
              <h2 className="h2 mt-1.5">From sign-up to registered IP in minutes</h2>
            </div>
          </Reveal>

          <div className="relative">
            {/* Illuminated horizontal track connecting the 4 step cards on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-1 overflow-hidden rounded-full bg-slate-200/90 dark:bg-white/15 lg:block"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.5)] transition-all duration-300 ease-spring"
                style={{
                  width: `${(activeStepIndex / Math.max(1, howItWorks.steps.length - 1)) * 100}%`,
                }}
              />
            </div>

            <Reveal
              as="ol"
              className="reveal-stagger relative z-10 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {howItWorks.steps.map((step, index) => {
                const selected = activeStepIndex === index;
                const passed = index < activeStepIndex;
                return (
                  <li key={step.title} className="h-full">
                    <div
                      className={cn(
                        'group relative flex h-full min-h-[208px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-out focus-within:ring-2 focus-within:ring-emerald-500/40 sm:p-5',
                        selected
                          ? 'border-emerald-500/75 bg-white shadow-sm ring-2 ring-emerald-500/20 dark:border-emerald-400/65 dark:bg-[#171A2E] dark:ring-emerald-400/25'
                          : passed
                            ? 'border-emerald-300/75 bg-white hover:border-emerald-500/50 dark:border-emerald-400/30 dark:bg-[#171A2E] dark:hover:border-emerald-400/45'
                            : 'border-slate-200/85 bg-white hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#171A2E] dark:hover:border-emerald-400/45',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStepIndex(index)}
                        aria-pressed={selected}
                        className="relative z-10 flex h-full w-full flex-col justify-between text-left focus:outline-none"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={cn(
                                'grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-150 ease-out',
                                selected
                                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                                  : passed
                                    ? 'border-emerald-300 bg-[#ECFDF5] text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'border-emerald-200 bg-[#ECFDF5] text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300',
                              )}
                            >
                              <TimelineIcon index={index} />
                            </span>
                            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold num">
                              <span
                                className={cn(
                                  selected
                                    ? 'text-emerald-700 dark:text-emerald-300'
                                    : passed
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : 'text-slate-400 dark:text-slate-500',
                                )}
                              >
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              {index < howItWorks.steps.length - 1 ? (
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'hidden lg:inline',
                                    selected
                                      ? 'text-emerald-600 dark:text-emerald-300'
                                      : passed
                                        ? 'text-emerald-600 dark:text-emerald-400'
                                        : 'text-slate-300 dark:text-slate-600',
                                  )}
                                >
                                  →
                                </span>
                              ) : null}
                            </div>
                          </div>
                          <h3 className="h4 mt-3">{step.title}</h3>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
                        </div>

                        <div
                          className={cn(
                            'mt-3 flex items-center justify-between border-t pt-2.5 font-mono text-[11px]',
                            selected ? 'border-emerald-200/80 dark:border-emerald-400/25' : 'border-slate-100 dark:border-white/10',
                          )}
                        >
                          <span
                            className={cn(
                              selected
                                ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                                : passed
                                  ? 'text-emerald-700 dark:text-emerald-300'
                                  : 'text-slate-400 dark:text-slate-500',
                            )}
                          >
                            {selected ? 'Active step' : passed ? 'Completed' : `Step ${index + 1}`}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              selected
                                ? 'text-emerald-600 dark:text-emerald-300'
                                : passed
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-300 dark:text-slate-600',
                            )}
                          >
                            {selected ? '●' : passed ? '✓' : '○'}
                          </span>
                        </div>
                      </button>

                      {/* Contained sliding forest-green / dark overlay panel inside card on hover or focus */}
                      <div
                        className={cn(
                          'pointer-events-none absolute inset-x-0 bottom-0 top-[76px] z-20 flex translate-y-full flex-col justify-between border-t px-5 py-4 text-white opacity-0 transition-[transform,opacity] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100',
                          selected
                            ? 'border-emerald-400/45 bg-[#102820]'
                            : 'border-emerald-400/30 bg-[#111322]',
                        )}
                      >
                        <div>
                          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
                            {index === 0
                              ? 'Step 01 · ~45 sec'
                              : index === 1
                                ? 'Step 02 · Protocol'
                                : index === 2
                                  ? 'Step 03 · Checkout'
                                  : 'Step 04 · Whitelist'}
                          </p>
                          <p className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-white">
                            {index === 0
                              ? 'Google or Email OTP'
                              : index === 1
                                ? 'IPv4 (₹350/mo) or IPv6 (₹150/mo)'
                                : index === 2
                                  ? 'UPI, Card or Net Banking'
                                  : 'Paste IP in broker API settings'}
                          </p>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-200">
                            {index === 0
                              ? 'No broker passwords or trading credentials required.'
                              : index === 1
                                ? '1, 3, 6 or 12 months · First broker included.'
                                : index === 2
                                  ? 'IP, port, username and password appear immediately.'
                                  : 'Route orders through your single-user exit IP.'}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-2.5 font-mono text-[11px]">
                          {index === 0 ? (
                            <>
                              <span className="text-slate-300">Email &amp; mobile</span>
                              <span className="font-semibold text-emerald-300">OTP verified ✓</span>
                            </>
                          ) : null}

                          {index === 1 ? (
                            <>
                              <span className="text-slate-300">Zerodha · Dhan +</span>
                              <span className="font-semibold text-emerald-300">1 IP = 1 broker</span>
                            </>
                          ) : null}

                          {index === 2 ? (
                            <>
                              <span className="text-slate-300">Optional GSTIN</span>
                              <span className="font-semibold text-emerald-300">GST receipt ✓</span>
                            </>
                          ) : null}

                          {index === 3 ? (
                            <>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-white">103.x.x.x</span>
                                <button
                                  type="button"
                                  onClick={handleCopyStaticIp}
                                  className="pointer-events-auto rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white transition-colors duration-150 hover:bg-white/20"
                                >
                                  {copiedIp ? 'Copied ✓' : 'Copy'}
                                </button>
                              </div>
                              <span className="font-semibold text-emerald-300">Whitelisted</span>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </Reveal>
          </div>

          {/* Split Visual-Left (Interactive Stacked Cards) / Live Dynamic Dark Console Preview Right */}
          <Reveal
            delay={90}
            className="doc-sheet mt-5 grid grid-cols-1 items-center gap-6 bg-white p-4 dark:bg-[#171A2E] sm:p-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]"
          >
            <div className="min-w-0">
              <StackedCardDeck
                compact
                activeIndex={activeStepIndex}
                onActiveChange={setActiveStepIndex}
                items={
                  howItWorks.steps.map((step, idx) => ({
                    id: `stack-step-${idx}`,
                    step: `Step ${String(idx + 1).padStart(2, '0')}`,
                    tag: idx === 3 ? 'Final link' : idx === 2 ? 'Instant' : idx === 1 ? 'IPv4 / IPv6' : 'Account',
                    title: step.title,
                    summary: step.body,
                    highlight:
                      idx === 0
                        ? 'Takes under a minute'
                        : idx === 1
                          ? 'Dedicated IPv4 or IPv6'
                          : idx === 2
                            ? 'IP & password shown right away'
                            : 'Paste once in broker API settings',
                    tone: stepDeckTones[idx],
                    icon: <TimelineIcon index={idx} />,
                  })) as StackedCardItem[]
                }
              />
            </div>

            <div key={activeStepIndex} className="min-w-0 fade-in">
              <p className="eyebrow">{activePreview.eyebrow}</p>
              <h3 className="h3 mt-1.5 text-ink dark:text-slate-100">{activePreview.heading}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                {activePreview.description}
              </p>

              <TiltCard maxTilt={2.8} className="mt-3.5">
                <div aria-hidden="true" className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
                  <div
                    aria-hidden="true"
                    className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                  />
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                      {activePreview.panelTitle} · Live Preview
                    </span>
                    <span className="font-mono text-xs text-slate-400 num">
                      Step {String(activeStepIndex + 1).padStart(2, '0')} / 04
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                      <span className="block font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                        {activePreview.row1Label}
                      </span>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-white num">
                          {activePreview.row1Value}
                        </span>
                        <span className="font-mono text-xs font-medium text-emerald-400">
                          {activePreview.row1Status}
                        </span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                      <span className="block font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                        {activePreview.row2Label}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-slate-300">
                        {activePreview.row2Value}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="code" className="bg-fintech-indigo scroll-mt-[88px] border-b border-slate-200 py-14 dark:border-white/10 sm:py-16">
        <Reveal className="shell grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <TiltCard maxTilt={2.2}>
              <FlipCard3D
                flipped={toolModeFlipped}
                front={
                  <div className="fx-card flex h-full w-full min-w-0 flex-col justify-between bg-white p-5 dark:bg-[#171A2E] sm:p-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2.5">
                        <p className="eyebrow">Code &amp; tools</p>
                        <button
                          type="button"
                          onClick={() => setToolModeFlipped(true)}
                          className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                        >
                          Using an algo tool? ↻
                        </button>
                      </div>
                      <h2 className="h2 mt-2">{selfCoder.title}</h2>
                      <p className="body mt-3">{selfCoder.body}</p>
                    </div>
                    <p className="mt-5 border-t border-slate-200/80 pt-3.5 text-xs font-medium text-emerald-800 dark:border-white/10 dark:text-emerald-300">
                      {selfCoder.note}
                    </p>
                  </div>
                }
                back={
                  <div className="surface-dark flex h-full w-full min-w-0 flex-col justify-between rounded-2xl p-5 text-white sm:p-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2.5">
                        <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                          No code required
                        </p>
                        <button
                          type="button"
                          onClick={() => setToolModeFlipped(false)}
                          className="whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                        >
                          ← Self-coder code
                        </button>
                      </div>
                      <h2 className="h3 mt-2 text-white">{toolUser.title}</h2>
                      <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{toolUser.body}</p>
                    </div>
                    <p className="mt-5 border-t border-white/10 pt-3.5 text-xs font-medium text-emerald-300">
                      {toolUser.note}
                    </p>
                  </div>
                }
              />
            </TiltCard>
          </div>
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5">
              {codeExamples.map((snippet) => (
                <button
                  key={snippet.id}
                  type="button"
                  onClick={() => setActiveCodeId(snippet.id)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors',
                    activeCodeId === snippet.id
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-200 dark:hover:border-white/30',
                  )}
                >
                  {snippet.label}
                </button>
              ))}
            </div>
            <CodeBlock
              code={selectedSnippet.code}
              label={selectedSnippet.lang}
              copyLabel={howItWorks.developerTab.copyLabel}
              copiedLabel={howItWorks.developerTab.copiedLabel}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="doc-sheet bg-white p-5 dark:bg-[#171A2E]">
                <p className="eyebrow text-emerald-700 dark:text-emerald-400">Test your setup</p>
                <p className="mt-1.5 text-sm font-medium text-ink dark:text-slate-100">
                  Confirm traffic exits through your static IP before placing a live order:
                </p>
                <p className="mt-2 rounded-lg bg-slate-900 px-3 py-2 font-mono text-xs text-emerald-300 dark:border dark:border-white/10 dark:bg-[#060C18]">
                  curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  The response should print <span className="font-mono font-semibold text-ink dark:text-white">103.x.x.x</span> (your QuantBridge static IP).
                </p>
              </div>

              <div className="doc-sheet bg-white p-5 dark:bg-[#171A2E]">
                <p className="eyebrow text-slate-600 dark:text-slate-400">Troubleshooting</p>
                <table className="mt-2 w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400">
                      <th className="py-1.5 pr-3 font-mono">Code</th>
                      <th className="py-1.5 font-medium">What it means</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 dark:divide-white/10 dark:text-slate-200">
                    <tr>
                      <td className="py-2 pr-3 font-mono font-semibold text-amber-700 dark:text-amber-300">407</td>
                      <td className="py-2">Wrong proxy username or password. Check credentials in your dashboard.</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-mono font-semibold text-rose-700 dark:text-rose-300">403</td>
                      <td className="py-2">Broker not attached to this IP yet, or your IP plan is inactive / expired.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="tools" className="bg-fintech-warm scroll-mt-[88px] py-14 sm:py-16">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="h2">{howItWorks.steps[3].title}</h2>
              <p className="body mt-3 max-w-2xl">{howItWorks.steps[3].body}</p>
            </div>

            <SlidingTabs
              role="group"
              ariaLabel="Filter setup guides"
              value={filter}
              onChange={setFilter}
              options={[
                { id: 'all', label: 'All guides' },
                { id: 'ipv6', label: 'Supports IPv6' },
                { id: 'check', label: 'Check broker' },
              ]}
            />
          </Reveal>

          {visibleBrokers.length > 1 ? (
            <div
              key={filter}
              className="flow-marquee pop-in mt-6 py-4"
              aria-label="Broker setup guides"
              onMouseLeave={() => setHoveredGuideId(null)}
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
                    {visibleBrokers.map((item) => {
                      const active = item.id === broker?.id;
                      const isHovered = hoveredGuideId === item.id;
                      const hasHover = hoveredGuideId !== null;
                      return (
                        <li
                          key={`${copyIdx}-${item.id}`}
                          id={copyIdx === 0 ? item.id : undefined}
                          onMouseEnter={() => setHoveredGuideId(item.id)}
                          onMouseLeave={() => setHoveredGuideId(null)}
                          onFocus={() => setHoveredGuideId(item.id)}
                          onBlur={() => setHoveredGuideId(null)}
                          className={cn(
                            'group flex w-[300px] shrink-0 scroll-mt-[88px] flex-col justify-between rounded-2xl border p-6 text-left transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-150 ease-out sm:w-[335px]',
                            isHovered
                              ? 'z-10 -translate-y-1 border-emerald-400/55 bg-gradient-to-br from-[#070D16] via-[#0B1926] to-[#0C2B27] text-white shadow-[0_24px_48px_-16px_rgba(7,13,22,0.68)]'
                              : hasHover
                                ? 'border-slate-200/70 bg-white/75 opacity-60 dark:border-white/10 dark:bg-[#171A2E]/65'
                                : active
                                  ? 'border-emerald-500/60 bg-white opacity-100 shadow-sm ring-2 ring-emerald-500/20 dark:border-emerald-400/60 dark:bg-[#171A2E]'
                                  : 'border-slate-200/80 bg-white shadow-xs dark:border-white/10 dark:bg-[#171A2E]',
                          )}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <BrokerLogo
                                  id={item.id}
                                  size="md"
                                  className={cn(
                                    'transition-shadow duration-150',
                                    isHovered && 'shadow-md',
                                  )}
                                />
                                <h3
                                  className={cn(
                                    'truncate font-display text-[17px] font-semibold transition-colors duration-150',
                                    isHovered ? 'text-white' : 'text-ink dark:text-slate-100',
                                  )}
                                >
                                  {item.name}
                                </h3>
                              </div>
                              <span
                                className={cn(
                                  'shrink-0 font-mono text-xs font-medium transition-colors duration-300',
                                  isHovered
                                    ? 'text-emerald-300'
                                    : item.protocols
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-slate-500 dark:text-slate-400',
                                )}
                              >
                                {item.protocols
                                  ? item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')
                                  : 'Check broker'}
                              </span>
                            </div>
                            <p
                              className={cn(
                                'mt-3.5 text-[14.5px] leading-relaxed transition-colors duration-300',
                                isHovered ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300',
                              )}
                            >
                              {item.note ??
                                'Add the IP in your broker’s API settings, then add your login details to your code or tool.'}
                            </p>
                          </div>
                          <div
                            className={cn(
                              'mt-5 border-t pt-3.5 transition-colors duration-300',
                              isHovered ? 'border-white/10' : 'border-slate-100 dark:border-white/10',
                            )}
                          >
                            <SmartLink
                              to={`${routes.setupGuides}/${item.id}`}
                              tabIndex={copyIdx === 1 ? -1 : undefined}
                              className={cn(
                                'inline-flex items-center gap-1.5 text-[14.5px] font-medium underline underline-offset-4 transition-colors duration-300',
                                isHovered
                                  ? 'text-emerald-400 decoration-emerald-400/40 hover:text-emerald-300'
                                  : 'text-green-700 decoration-emerald-500/35 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300',
                              )}
                            >
                              {`See how to register your IP with ${item.name} →`}
                            </SmartLink>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </div>
          ) : (
            <ul key={filter} className="pop-in mt-8 grid max-w-md grid-cols-1">
              {visibleBrokers.map((item) => {
                const isHovered = hoveredGuideId === item.id;
                return (
                  <li
                    key={item.id}
                    id={item.id}
                    onMouseEnter={() => setHoveredGuideId(item.id)}
                    onMouseLeave={() => setHoveredGuideId(null)}
                    className={cn(
                      'group flex flex-col justify-between rounded-2xl border p-6 text-left transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-150 ease-out',
                      isHovered
                        ? '-translate-y-1 border-emerald-400/55 bg-gradient-to-br from-[#070D16] via-[#0B1926] to-[#0C2B27] text-white shadow-[0_24px_48px_-16px_rgba(7,13,22,0.68)]'
                        : 'border-slate-200/80 bg-white shadow-xs dark:border-white/10 dark:bg-[#171A2E]',
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <BrokerLogo id={item.id} size="md" />
                          <h3 className={cn('font-display text-[17px] font-semibold', isHovered ? 'text-white' : 'text-ink dark:text-slate-100')}>
                            {item.name}
                          </h3>
                        </div>
                        <span className={cn('font-mono text-xs font-medium', isHovered ? 'text-emerald-300' : 'text-emerald-700 dark:text-emerald-400')}>
                          {item.protocols
                            ? item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')
                            : 'Check broker'}
                        </span>
                      </div>
                      <p className={cn('mt-3.5 text-[14.5px] leading-relaxed', isHovered ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300')}>
                        Add the IP in your broker’s API settings, then add your login details to your code or tool.
                      </p>
                    </div>
                    <div className={cn('mt-5 border-t pt-3.5', isHovered ? 'border-white/10' : 'border-slate-100 dark:border-white/10')}>
                      <SmartLink
                        to={`${routes.setupGuides}/${item.id}`}
                        className={cn(
                          'inline-flex items-center gap-1.5 text-[14.5px] font-medium underline underline-offset-4',
                          isHovered ? 'text-emerald-400 decoration-emerald-400/40' : 'text-green-700 decoration-emerald-500/35 dark:text-emerald-400',
                        )}
                      >
                        {`See how to register your IP with ${item.name} →`}
                      </SmartLink>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="small">{withPlaceholder.supportHours()}</p>
            <button
              type="button"
              onClick={() => helpBot.open()}
              className="text-sm font-semibold text-emerald-700 underline decoration-emerald-400 underline-offset-4 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Ask Help Bot →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
