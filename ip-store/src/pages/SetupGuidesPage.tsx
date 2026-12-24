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
  const helpBot = useHelpBot();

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
      {/* Compact broker-specific header ONLY when viewing /setup-guides/:brokerId, keeping main /setup-guides one-view clean */}
      {broker ? (
        <PageHeader
          compact
          eyebrow="Setup guides"
          title={broker.name}
          intro={
            <div className="space-y-2">
              <p>
                {broker.protocols
                  ? brokerCheck.foundTemplate(
                      broker.name,
                      broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')),
                    )
                  : brokerCheck.foundWithoutProtocolsTemplate(broker.name)}
              </p>
              <p>{howItWorks.steps[3].body}</p>
            </div>
          }
          aside={
            <TiltCard maxTilt={3.2} float sheen>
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
          }
        />
      ) : (
        <PageHeader
          compact
          eyebrow="Setup guides"
          title="From sign-up to your first order in four steps"
          intro={
            <p>
              {howItWorks.steps[3].body} Everything you need — step-by-step walkthrough, copy-paste proxy snippets, and per-broker API settings — starts below.
            </p>
          }
          aside={
            <TiltCard maxTilt={3.2} float sheen tone="dark">
              <div className="surface-dark relative overflow-hidden rounded-2xl border border-white/10 p-4 text-white sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                />
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                  Quick jump
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-left">
                  <a
                    href="#timeline"
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 transition-colors hover:border-emerald-400/50 hover:bg-white/[0.08]"
                  >
                    <span className="block font-mono text-[10px] text-emerald-400">01</span>
                    <span className="mt-0.5 block font-display text-xs font-semibold text-white">Four steps</span>
                  </a>
                  <a
                    href="#code"
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 transition-colors hover:border-emerald-400/50 hover:bg-white/[0.08]"
                  >
                    <span className="block font-mono text-[10px] text-emerald-400">02</span>
                    <span className="mt-0.5 block font-display text-xs font-semibold text-white">Code snippets</span>
                  </a>
                  <a
                    href="#tools"
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 transition-colors hover:border-emerald-400/50 hover:bg-white/[0.08]"
                  >
                    <span className="block font-mono text-[10px] text-emerald-400">03</span>
                    <span className="mt-0.5 block font-display text-xs font-semibold text-white">Broker guides</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          }
        />
      )}

      {/* Visual 4-step timeline with synchronized hover-active 3D stacked deck & live console preview in ONE viewport */}
      <section id="timeline" className="bg-fintech-mint scroll-mt-[80px] border-b border-slate-200 py-3.5 dark:border-white/10 sm:py-4">
        <div className="shell">
          <Reveal>
            <div className="mb-2.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">Setup guides · Step-by-step</p>
                <h2 className="mt-0.5 font-display text-[clamp(1.32rem,1.08rem+1.1vw,1.82rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink dark:text-slate-50">
                  {howItWorks.h2}
                </h2>
                <p className="mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-300 sm:text-[13.5px]">
                  {howItWorks.steps[3].body}
                </p>
              </div>
              <p className="shrink-0 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                Hover any step or layer to inspect
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Illuminated horizontal track connecting the 4 step cards on desktop (GPU scaleX transform) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-1 overflow-hidden rounded-full bg-slate-200/90 dark:bg-white/15 lg:block"
            >
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.5)] transition-transform duration-300 ease-spring"
                style={{
                  transform: `scaleX(${activeStepIndex / Math.max(1, howItWorks.steps.length - 1)})`,
                }}
              />
            </div>

            <Reveal
              as="ol"
              className="reveal-stagger relative z-10 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {howItWorks.steps.map((step, index) => {
                const selected = activeStepIndex === index;
                const passed = index < activeStepIndex;
                return (
                  <li key={step.title} className="h-full">
                    <div
                      className={cn(
                        'group relative flex h-full min-h-[124px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-3 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-out focus-within:ring-2 focus-within:ring-emerald-500/40 sm:p-3.5',
                        selected
                          ? 'border-emerald-500/75 bg-white shadow-sm ring-2 ring-emerald-500/20 dark:border-emerald-400/65 dark:bg-[#171A2E] dark:ring-emerald-400/25'
                          : passed
                            ? 'border-emerald-300/75 bg-white hover:border-emerald-500/50 dark:border-emerald-400/30 dark:bg-[#171A2E] dark:hover:border-emerald-400/45'
                            : 'border-slate-200/85 bg-white hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#171A2E] dark:hover:border-emerald-400/45',
                      )}
                    >
                      <button
                        type="button"
                        onPointerEnter={() => setActiveStepIndex(index)}
                        onMouseEnter={() => setActiveStepIndex(index)}
                        onFocus={() => setActiveStepIndex(index)}
                        onClick={() => setActiveStepIndex(index)}
                        aria-pressed={selected}
                        className="relative z-10 flex h-full w-full flex-col justify-between text-left focus:outline-none"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                'grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors duration-150 ease-out',
                                selected
                                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                                  : passed
                                    ? 'border-emerald-300 bg-[#ECFDF5] text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'border-emerald-200 bg-[#ECFDF5] text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300',
                              )}
                            >
                              <TimelineIcon index={index} />
                            </span>
                            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold num">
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
                          <h3 className="mt-1.5 font-display text-[14.5px] font-bold leading-snug text-ink transition-colors duration-150 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 text-[12px] leading-snug text-slate-600 dark:text-slate-300">{step.body}</p>
                        </div>

                        <div
                          className={cn(
                            'mt-1.5 flex items-center justify-between border-t pt-1.5 font-mono text-[10px]',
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
                    </div>
                  </li>
                );
              })}
            </Reveal>
          </div>

          {/* Split Visual-Left (Interactive Stacked Cards) / Live Dynamic Dark Console Preview Right */}
          <Reveal
            delay={90}
            className="doc-sheet mt-2.5 grid grid-cols-1 items-center gap-4 bg-white p-3.5 dark:bg-[#171A2E] sm:p-4 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]"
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
              <h3 className="mt-0.5 font-display text-[17px] font-bold tracking-[-0.02em] text-ink dark:text-slate-100">{activePreview.heading}</h3>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                {activePreview.description}
              </p>

              <TiltCard maxTilt={2.6} className="mt-2">
                <div aria-hidden="true" className="surface-dark relative overflow-hidden rounded-2xl p-3.5 text-white">
                  <div
                    aria-hidden="true"
                    className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                  />
                  <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                      {activePreview.panelTitle} · Live Preview
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 num">
                      Step {String(activeStepIndex + 1).padStart(2, '0')} / 04
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5 text-xs">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {activePreview.row1Label}
                      </span>
                      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[13px] font-semibold text-white num">
                          {activePreview.row1Value}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-emerald-400">
                          {activePreview.row1Status}
                        </span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {activePreview.row2Label}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11.5px] text-slate-300">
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

      <section id="code" className="bg-fintech-indigo section-band scroll-mt-[88px] border-b border-slate-200 dark:border-white/10">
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
              preClassName="min-h-[212px]"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

      <section id="tools" className="bg-fintech-warm section-band scroll-mt-[88px]">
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
              onPointerLeave={() => setHoveredGuideId(null)}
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
                          onPointerEnter={() => setHoveredGuideId(item.id)}
                          onMouseEnter={() => setHoveredGuideId(item.id)}
                          onPointerLeave={() => setHoveredGuideId((prev) => (prev === item.id ? null : prev))}
                          onMouseLeave={() => setHoveredGuideId((prev) => (prev === item.id ? null : prev))}
                          onFocus={() => setHoveredGuideId(item.id)}
                          onBlur={() => setHoveredGuideId((prev) => (prev === item.id ? null : prev))}
                          className={cn(
                            'group flex w-[300px] shrink-0 scroll-mt-[88px] flex-col justify-between rounded-2xl border p-6 text-left transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-150 ease-out sm:w-[335px]',
                            isHovered
                              ? 'z-10 -translate-y-1 border-emerald-500/70 bg-white text-ink shadow-[0_18px_38px_-16px_rgba(16,185,129,0.2)] dark:border-emerald-400/60 dark:bg-[#1B223C] dark:text-white dark:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)]'
                              : hasHover
                                ? 'border-slate-200/70 bg-white/80 opacity-65 dark:border-white/10 dark:bg-[#171A2E]/65'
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
                                <h3 className="truncate font-display text-[17px] font-semibold text-ink dark:text-slate-100">
                                  {item.name}
                                </h3>
                              </div>
                              <span
                                className={cn(
                                  'shrink-0 font-mono text-xs font-medium',
                                  item.protocols
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-500 dark:text-slate-400',
                                )}
                              >
                                {item.protocols
                                  ? item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')
                                  : 'Check broker'}
                              </span>
                            </div>
                            <p className="mt-3.5 text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                              {item.note ??
                                'Add the IP in your broker’s API settings, then add your login details to your code or tool.'}
                            </p>
                          </div>
                          <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-white/10">
                            <SmartLink
                              to={`${routes.setupGuides}/${item.id}`}
                              tabIndex={copyIdx === 1 ? -1 : undefined}
                              className="link-underline text-[14.5px]"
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
                        ? '-translate-y-1 border-emerald-500/70 bg-white text-ink shadow-[0_18px_38px_-16px_rgba(16,185,129,0.2)] dark:border-emerald-400/60 dark:bg-[#1B223C] dark:text-white dark:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)]'
                        : 'border-slate-200/80 bg-white shadow-xs dark:border-white/10 dark:bg-[#171A2E]',
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <BrokerLogo id={item.id} size="md" />
                          <h3 className="font-display text-[17px] font-semibold text-ink dark:text-slate-100">
                            {item.name}
                          </h3>
                        </div>
                        <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {item.protocols
                            ? item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')
                            : 'Check broker'}
                        </span>
                      </div>
                      <p className="mt-3.5 text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                        Add the IP in your broker’s API settings, then add your login details to your code or tool.
                      </p>
                    </div>
                    <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-white/10">
                      <SmartLink
                        to={`${routes.setupGuides}/${item.id}`}
                        className="link-underline text-[14.5px]"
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
              className="link-underline text-sm font-semibold"
            >
              Ask Help Bot →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
