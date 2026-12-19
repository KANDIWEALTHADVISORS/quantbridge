/**
 * Single source of truth for every word, link and reference on the site.
 *
 * Do not add unverified marketing claims, testimonials, wallet/coupon/referral
 * rewards or metrics until those features ship.
 */

/* ------------------------------------------------------------------ */
/* Shared dates, hours, and operational copy                          */
/* ------------------------------------------------------------------ */

export const operationalCopy = {
  supportHoursWindow: 'Mon–Sat, 9:00 AM – 7:00 PM IST',
  supportEmail: 'support@quantbridge.in',
  pricingAsOf: 'December 2026',
  lastUpdatedDate: '1 December 2026',
  heroCardValidTill: 'Valid till 31 Dec 2026',
  dataCentreAndCity: 'Hosted in Mumbai, India with dedicated outbound static IPs.',
  latencyNote: 'Routed from Mumbai near major Indian exchange and broker endpoints.',
  statusNote: 'Service health and incident updates are shown in your dashboard.',
  familyUseTerms:
    'For you and your family (yourself, spouse, dependent children and dependent parents), in line with SEBI’s definition.',
  backupIpNote: 'Coming soon: a backup IP on a separate server.',
  toolCompatibilityNote:
    'Works with desktop algo software that supports HTTP or HTTPS proxy settings.',
} as const;

/** Text builders for sentences used across multiple pages. */
export const withPlaceholder = {
  supportHours: () =>
    'Stuck? Ask our help bot. If it can’t answer, it raises a query and our team replies by email within 24 hours.',
  lastUpdated: () => `Last updated: ${operationalCopy.lastUpdatedDate}.`,
  lastChecked: () => `Last checked: ${operationalCopy.lastUpdatedDate}.`,
  priceFootnote: () =>
    `Cloud and provider prices are typical ranges as of ${operationalCopy.pricingAsOf} and vary by plan.`,
  compareFootnote: () =>
    `Cloud and provider prices are typical ranges as of ${operationalCopy.pricingAsOf} and vary by provider and plan; check with the provider before you decide.`,
};

/* ------------------------------------------------------------------ */
/* Brand, SEO, links                                                   */
/* ------------------------------------------------------------------ */

export const brand = {
  name: 'QuantBridge',
  tagline: 'COMPLIANT. RELIABLE. SECURE. FAST.',
  brandLine:
    'Compliant. Reliable. Secure. Fast. Static IPs for broker API trading in India, used only by you.',
};

export const seo = {
  home: {
    title: 'Static IP for Algo Trading in India | QuantBridge',
    description:
      'Compliant. Reliable. Secure. Fast. A static IP used only by you, ready in minutes for Zerodha, Upstox, Angel One and more. From ₹150/month + GST.',
  },
  sebiRule: {
    title: "SEBI's Static IP Rule for Algo Trading, Explained | QuantBridge",
    description:
      "What SEBI's 2025 circular says about static IPs for API trading, in plain English, with links to the official documents.",
  },
  compare: {
    title: 'Static IP for Algo Trading: QuantBridge vs AWS vs Your Internet Provider | QuantBridge',
    description:
      'Three ways to get a static IP for API trading in India, compared on cost, setup and what happens when something goes wrong.',
  },
  /** Supporting routes. All end cleanly in | QuantBridge. */
  pricing: { title: 'Pricing | QuantBridge' },
  brokers: { title: 'Brokers | QuantBridge' },
  setupGuides: { title: 'Setup guides | QuantBridge' },
  help: { title: 'Help | QuantBridge' },
  getIp: { title: 'Get your static IP | QuantBridge' },
  login: { title: 'Log in | QuantBridge' },
  dashboard: { title: 'Your dashboard | QuantBridge' },
  checkMyIp: { title: 'Check my IP | QuantBridge' },
  ipv6Guide: { title: 'IPv6 guide for algo trading | QuantBridge' },
  businessAccounts: { title: 'Business & trading desk accounts | QuantBridge' },
  status: { title: 'Service status | QuantBridge' },
  about: { title: 'About QuantBridge | QuantBridge' },
  contact: { title: 'Contact & Help Bot | QuantBridge' },
  referral: { title: 'Refer a friend | QuantBridge' },
  terms: { title: 'Master IP Address Leasing Agreement | QuantBridge' },
  privacy: { title: 'Privacy Policy | QuantBridge' },
  refunds: { title: 'Refund & Cancellation Policy | QuantBridge' },
  acceptableUse: { title: 'Acceptable Use Policy | QuantBridge' },
  graceSuspension: { title: 'Grace Period & Suspension Policy | QuantBridge' },
  reliability: {
    title: 'How QuantBridge Keeps Your Algo Trading Reliable and Secure | QuantBridge',
    description:
      'The five ways an IP can make an API order fail, how we prevent each one, and how we keep your broker keys private.',
  },
};

/**
 * External documents. Only URLs confirmed against the issuing body are filled
 * in; everything else renders as plain text rather than a guessed link.
 */
export const officialDocuments = {
  sebiCircular2025: {
    label:
      'Safer participation of retail investors in Algorithmic trading, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013 (PDF)',
    url: 'https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1738665456458.pdf',
  },
  sebiExtension2025: {
    label:
      'Extension of timeline for implementation, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132',
    url: 'https://www.sebi.gov.in/legal/circulars/sep-2025/extension-of-timeline-for-implementation-of-sebi-circular-dated-february-04-2025-on-safer-participation-of-retail-investors-in-algorithmic-trading-_96979.html',
  },
  nseCircular67858: {
    label: 'Implementation standards, NSE/INVG/67858 (PDF)',
    url: 'https://nsearchives.nseindia.com/content/circulars/INVG67858.pdf',
  },
  nseRetailAlgoFaqs: {
    label: 'FAQs on retail algo trading',
    url: 'https://www.nseindia.com/static/trade/non-neat-front-end-registration-process-faqs',
  },
  sebiCircularPage: {
    url: 'https://www.sebi.gov.in/legal/circulars/feb-2025/safer-participation-of-retail-investors-in-algorithmic-trading_91614.html',
  },
};

export const routes = {
  home: '/',
  pricing: '/pricing',
  brokers: '/brokers',
  setupGuides: '/setup-guides',
  sebiRule: '/sebi-static-ip-rule',
  help: '/help',
  compare: '/compare',
  reliability: '/reliability-and-security',
  getIp: '/get-ip',
  login: '/login',
  dashboard: '/dashboard',
  checkMyIp: '/check-my-ip',
  ipv6Guide: '/ipv6-guide',
  businessAccounts: '/business-accounts',
  status: '/status',
  about: '/about',
  contact: '/contact',
  referral: '/referral',
  terms: '/terms',
  privacy: '/privacy',
  refunds: '/refunds',
  acceptableUse: '/acceptable-use',
  graceSuspension: '/grace-and-suspension',
} as const;

/* ------------------------------------------------------------------ */
/* 1. Header                                                          */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  to: string | null;
  /** Page copy for this destination is not in the copy deck yet. */
  pending?: boolean;
}

export const header = {
  nav: [
    { label: 'Pricing', to: routes.pricing },
    { label: 'Brokers', to: routes.brokers },
    { label: 'Setup guides', to: routes.setupGuides },
    { label: 'SEBI rules', to: routes.sebiRule },
    { label: 'Check my IP', to: routes.checkMyIp },
    { label: 'Help', to: routes.help },
    { label: 'Log in', to: routes.login },
  ] as NavItem[],
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 2. Hero                                                            */
/* ------------------------------------------------------------------ */

export type HeadlineVariant = 'default' | 'ads' | 'toolUsers';

export const hero = {
  eyebrow: [
    { label: 'Compliant.', anchor: '#why-quantbridge', cardId: 'why-compliant' },
    { label: 'Reliable.', anchor: '#why-quantbridge', cardId: 'why-reliable' },
    { label: 'Secure.', anchor: '#why-quantbridge', cardId: 'why-secure' },
    { label: 'Fast.', anchor: '#why-quantbridge', cardId: 'why-fast' },
  ],
  headline: {
    default: {
      line1: 'The bridge between your algo and your broker.',
      line2: 'One static IP. Ready in minutes.',
    },
    ads: {
      line1: 'Broker rejecting your API orders?',
      line2: 'Fix it in minutes.',
    },
    toolUsers: {
      line1: 'A static IP for algo trading,',
      line2: 'without the setup headache.',
    },
  },
  /** Which variant the page renders. Switch in one place. */
  activeHeadline: 'default' as HeadlineVariant,
  sub: 'QuantBridge gives you an IP address that only you use. Register it with your broker once, and your algo keeps trading from your laptop, home PC or server.',
  primaryCta: { label: 'Get your static IP', to: routes.getIp },
  secondaryCta: { label: 'Check if my broker is supported', to: '#brokers' },
  trustStrip: ['Pay by UPI or card', 'No server needed', 'From ₹150/month + GST'],
  card: {
    ip: '103.x.x.x',
    lines: ['Used only by you', 'Zerodha ✓ Registered'],
    validTill: operationalCopy.heroCardValidTill,
  },
};

/* ------------------------------------------------------------------ */
/* 3. Broker check                                                    */
/* ------------------------------------------------------------------ */

export const brokerCheck = {
  label: 'Works with Zerodha, Upstox, Angel One, Dhan, Fyers, Kotak Neo, Groww and more',
  placeholder: "Type your broker's name",
  foundTemplate: (name: string, protocols: string[]) =>
    `${name} is supported on ${protocols.join(' and ')}. See how to register your IP with ${name} →`,
  /** Used when the copy deck does not state the protocols for a broker. */
  foundWithoutProtocolsTemplate: (name: string) =>
    `${name} is supported. See how to register your IP with ${name} →`,
  notFoundTemplate: (name: string) => `We don’t list ${name} yet. Leave your email and we’ll check it for you.`,
  notifyCta: 'Notify me',
  emailPlaceholder: 'you@example.com',
  emptyState: 'Start typing to check your broker.',
  noMatches: 'No broker matches that name.',
};

/* ------------------------------------------------------------------ */
/* 4. Why you need one                                                */
/* ------------------------------------------------------------------ */

export const whyYouNeed = {
  eyebrow: 'Why you need one',
  h2: 'Since 1 April 2026, API orders must come from a static IP your broker has registered',
  sub: 'It’s SEBI’s rule for retail algo trading: every API order has to be traceable to the investor who sent it.',
  sourcePrefix: 'SEBI circular',
  sourceCitation:
    'SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013, 4 February 2025, para 5.I(d) →',
  cards: [
    {
      title: 'Your home internet changes its IP',
      body: 'Most home and mobile connections get a new address when the router restarts. Your broker rejects the next order.',
    },
    {
      title: 'It has to point to you',
      body: 'SEBI wants every API order traced to the investor who placed it. A shared office, VPN or public Wi-Fi address can’t do that.',
    },
    {
      title: 'You can’t change it often',
      body: 'Under the exchange rules that put SEBI’s circular into practice, you can change your registered IP at most once a calendar week. You need one that stays the same.',
    },
  ],
  link: { label: 'Read SEBI’s rule in plain English, with the official documents →', to: routes.sebiRule },
};

/* ------------------------------------------------------------------ */
/* 5. Pick your setup                                                 */
/* ------------------------------------------------------------------ */

export const pickSetup = {
  eyebrow: 'Works the way you trade',
  h2: 'However you place orders, setup takes a few minutes',
  personas: [
    {
      title: 'I write my own code',
      body: 'Python, Node or any language. Add your IP’s details to your script; it’s two lines.',
      cta: 'See code examples',
      to: `${routes.setupGuides}#code`,
    },
    {
      title: 'I use an algo tool',
      body: 'If your trading software has a proxy setting, paste your details there. Our guides show you exactly where.',
      cta: 'Find your tool’s guide',
      note: operationalCopy.toolCompatibilityNote,
      to: `${routes.setupGuides}#tools`,
    },
    {
      title: 'I manage family accounts',
      body: 'Keep your own and your family’s IPs, brokers and renewals on one screen.',
      cta: 'How family accounts work',
      to: `${routes.sebiRule}#family-accounts`,
    },
    {
      title: 'I run a trading desk',
      body: 'As many IPs as you need, GST invoices with input credit, and renewals in bulk.',
      cta: 'Business accounts',
      to: routes.businessAccounts,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 6. Why QuantBridge                                                 */
/* ------------------------------------------------------------------ */

export const whyQuantBridge = {
  eyebrow: 'Why QuantBridge',
  h2: 'Compliant. Reliable. Secure. Fast.',
  sub: 'Built so your algo keeps trading, every market day.',
  cards: [
    {
      id: 'why-compliant',
      title: 'Compliant.',
      lead: 'Built for SEBI’s rule.',
      body: 'SEBI requires API orders to come from a static IP registered with your broker, so each order can be traced to you. Your IP is fixed and used only by you, so it does exactly that.',
      link: { label: 'Read the rule →', to: routes.sebiRule },
    },
    {
      id: 'why-reliable',
      title: 'Reliable.',
      lead: 'Keeps working when your internet doesn’t.',
      body: 'Your IP lives in our data centre, not on your router. A restart, a power cut or a switch to your phone’s hotspot doesn’t change what your broker sees, and every order leaves from exactly the IP you registered.',
      link: {
        label: 'How we prevent the five common IP failures →',
        to: `${routes.reliability}#reliable`,
      },
    },
    {
      id: 'why-secure',
      title: 'Secure.',
      lead: 'Your API keys stay private.',
      body: 'Your keys and orders travel through an encrypted connection we can’t read. Your IP has its own password and works only with the brokers you choose.',
      link: null,
    },
    {
      id: 'why-fast',
      title: 'Fast.',
      lead: 'Ready in minutes.',
      body: 'Pay, and your IP and login details appear on screen straight away. Add or change a broker from your dashboard whenever you need to.',
      link: null,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 7. How it works                                                    */
/* ------------------------------------------------------------------ */

export const howItWorks = {
  eyebrow: 'How it works',
  h2: 'From sign-up to your first order in four steps',
  steps: [
    {
      title: 'Sign up',
      body: 'With Google, or with your email and a one-time code. It takes a minute.',
    },
    { title: 'Choose your IP', body: 'IPv4 or IPv6, your broker, how many months and Qty' },
    {
      title: 'Pay',
      body: 'UPI, card or net banking. On completion, your IP details appear right away.',
    },
    {
      title: 'Register and connect',
      body: 'Add the IP in your broker’s API settings, then add your login details to your code or tool. Our guide for your broker shows every click.',
    },
  ],
  developerTab: {
    label: 'Developer tab',
    caption: 'Python snippet',
    code: `# Send your broker API calls through your QuantBridge IP
proxy = "http://USERNAME:PASSWORD@HOST:PORT"
session.proxies = {"http": proxy, "https": proxy}`,
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
  },
};

/* ------------------------------------------------------------------ */
/* 8. Pricing                                                         */
/* ------------------------------------------------------------------ */

export const pricingCopy = {
  eyebrow: 'Pricing',
  h2: 'Simple pricing. No surprises at checkout.',
  sub: 'One broker is included with every IP. Prices are before 18% GST.',
  termLabel: 'How many months?',
  ipv6SupportLink: { label: 'Check IPv6 support →', to: routes.brokers },
  moreBrokers:
    'Trade with more than one broker? Add each one to the same IP for ₹50/month. Switching brokers? Also ₹50/month, charged only for the days left in your term.',
  cloudBenchmarkNote: 'A cloud server costs about ₹700–1,000 a month.',
  exampleLabel: 'Example',
  example: 'One IPv4 used with 3 brokers: ₹450/month + GST.',
  smallPrint:
    'Add your GSTIN to claim input tax credit. Each order is limited to the IPs in stock. IPs can’t be refunded once issued.',
  calculator: {
    title: 'Build your order',
    protocolLabel: 'IPv4 or IPv6',
    brokerLabel: 'Brokers on this IP',
    brokersHelp: 'Your first broker is included. Each extra broker is ₹50/month.',
    quantityLabel: 'Number of IPs',
    quantityHelp: 'As many IPs as you need, subject to stock and per-order capacity.',
    subtotalLabel: 'Before GST',
    gstLabel: 'GST 18%',
    totalLabel: 'Total',
    perMonthLabel: 'per month, before GST',
    businessToggleLabel: 'Add optional GSTIN / business name for input tax credit',
    businessNameLabel: 'Business name',
    gstinLabel: 'GSTIN (optional)',
    panLabel: 'PAN (required for invoices over ₹2,00,000 incl. GST)',
    panRequiredMessage: "Add your PAN to continue. It's needed for invoices over ₹2,00,000.",
    lowStockMessage: (available: number, protocol: string) =>
      `Only ${available} ${protocol.toUpperCase()} IPs are available right now. Lower the number to continue, or choose IPv6.`,
    perOrderCapMessage: (cap: number) =>
      `You can buy up to ${cap} IPs in one order. Place another order for more, or contact us for a large order.`,
    continueCta: 'Continue to checkout',
  },
};

/* ------------------------------------------------------------------ */
/* 9. Compare preview                                                 */
/* ------------------------------------------------------------------ */

export const comparePreview = {
  eyebrow: 'Compare',
  h2: 'Can’t I just get one from my internet provider, or AWS?',
  sub: 'You can. Here’s how the options compare.',
  columns: {
    product: 'QuantBridge',
    cloud: 'Cloud server (AWS, Google Cloud, Azure)',
    isp: 'Static IP from your internet provider (Airtel, ACT, BSNL)',
  },
  rows: [
    {
      label: 'Monthly cost',
      product: '₹350 IPv4 or ₹150 IPv6, + GST',
      cloud: '₹700–1,000+ for a small server and IP',
      isp: '₹250–300 add-on, plus your broadband plan',
    },
    {
      label: 'Getting one',
      product: 'Online, in minutes',
      cloud: 'Online, if you can set up a server',
      isp: 'Through customer care; some home plans don’t offer it',
    },
    {
      label: 'Where your algo can run',
      product: 'Anywhere',
      cloud: 'Only on that server',
      isp: 'Only on that connection',
    },
    {
      label: 'If your home internet goes down',
      product: 'Switch to another connection, same IP',
      cloud: 'Not affected',
      isp: 'Orders stop until it’s back',
    },
    {
      label: 'Ongoing work',
      product: 'None',
      cloud: 'Updates, security, monitoring',
      isp: 'Router and outage issues',
    },
    {
      label: 'Billing',
      product: 'Fixed price, GST invoice',
      cloud: 'Changes with usage',
      isp: 'Monthly ISP bill',
    },
  ],
  guidance:
    'Already run your algo on a cloud server you manage? Its own static IP may be enough. Trade from home or a laptop, or don’t want to manage a server? That’s what QuantBridge is for.',
  link: { label: 'See the full comparison, with 12-month costs →', to: routes.compare },
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 10. Dashboard preview                                              */
/* ------------------------------------------------------------------ */

export const dashboardPreview = {
  eyebrow: 'Your dashboard',
  h2: 'Every IP and renewal, in one place',
  sub: 'See what’s expiring, renew in one go, and copy your login details whenever you need them.',
  callouts: [
    'Expiring soon',
    'Renew several at once',
    'Add or change a broker',
    'Download GST invoices',
    'Lease history of past IPs',
  ],
  cta: { label: 'Create your account', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 11. Help (FAQ)                                                     */
/* ------------------------------------------------------------------ */

export type FaqCategory =
  | 'Getting started'
  | 'Safety and speed'
  | 'Changing things later'
  | 'Paying and renewing';

export interface Faq {
  id: string;
  category: FaqCategory;
  onHomepage?: boolean;
  question: string;
  answer: string[];
}

export const faqs: Faq[] = [
  // Getting started (7)
  {
    id: 'need-static-ip',
    category: 'Getting started',
    onHomepage: true,
    question: 'Do I really need a static IP?',
    answer: [
      'If you place orders through your broker’s API using your own code or a desktop algo tool that uses your API key, yes. Since 1 April 2026, SEBI’s rule requires brokers to accept API orders only from a registered static IP.',
      'If you trade manually on your broker’s app or website, or run your algo on a platform hosted on your broker’s own servers, you don’t need one.',
    ],
  },
  {
    id: 'home-internet-isp',
    category: 'Getting started',
    onHomepage: true,
    question: 'I have Jio or Airtel at home. Can’t I use that?',
    answer: [
      'Most home broadband and mobile connections are given a different IP address when your router restarts. Your broker will then reject your API orders.',
      'Even if your provider sells a static IP add-on, it works only on that one home connection — if the broadband or power goes out, your algo can’t place orders. With QuantBridge, your static IP lives in our data centre, so you can trade from any connection and still show your broker the exact same IP.',
    ],
  },
  {
    id: 'broker-supported',
    category: 'Getting started',
    onHomepage: true,
    question: 'Does it work with my broker?',
    answer: [
      'It works with Zerodha, Upstox, Angel One, Dhan, Fyers, Kotak Neo, Groww and other Indian brokers that support API static IP whitelisting.',
      'Check the supported brokers list before ordering. Every IPv4 address works across every listed broker; IPv6 works only with brokers that accept IPv6 API connections.',
    ],
  },
  {
    id: 'no-code-tool-user',
    category: 'Getting started',
    onHomepage: true,
    question: 'I don’t write code. Can I still use this?',
    answer: [
      'Yes. If your algo tool or desktop software has an HTTP or HTTPS proxy setting, you paste the four details we give you (host, port, username and password) and your orders travel through your static IP.',
      'If you use code in Python, Node or another language, it takes two lines — and our setup guides show every step.',
    ],
  },
  {
    id: 'exclusive-to-me',
    category: 'Getting started',
    onHomepage: true,
    question: 'Can anyone else use my IP?',
    answer: [
      'No. Each static IP you lease is dedicated strictly to your account while your plan is active, behind your own username and password, and is restricted to the brokers you designate.',
    ],
  },
  {
    id: 'allotment-speed',
    category: 'Getting started',
    question: 'How fast do I get my IP after I pay?',
    answer: [
      'Ordinarily straight away — your assigned static IP and broker credentials appear on screen and arrive by email as soon as payment completes.',
      'If provisioning is delayed for technical reasons, allotment is completed within 48 hours at most (otherwise a replacement or refund applies under our Terms).',
    ],
  },
  {
    id: 'broker-rejects-ipv6',
    category: 'Getting started',
    question: 'What happens if my broker rejects IPv6?',
    answer: [
      'Not every Indian broker accepts IPv6 static IPs yet. Before ordering IPv6, verify in our Brokers list or with your broker that your broker supports IPv6 API whitelisting.',
      'Under our Terms, fees are not refundable once an IP is allotted if a chosen broker does not support or later stops accepting IPv6 — use IPv4 if you want universal broker compatibility.',
    ],
  },

  // Safety and speed (4)
  {
    id: 'privacy-api-keys',
    category: 'Safety and speed',
    onHomepage: true,
    question: 'Can you see my API keys or orders?',
    answer: [
      'No. Your connection to your broker is end-to-end encrypted (HTTPS/TLS). We pass the encrypted stream along without opening or inspecting it, so we never see your API keys, access tokens or orders.',
      'We only log connection metadata (timestamps, source and destination broker service) for billing, security and abuse compliance.',
    ],
  },
  {
    id: 'order-latency',
    category: 'Safety and speed',
    question: 'Does it add delay to my orders?',
    answer: [
      'Our exit nodes sit in Mumbai near major Indian exchange and broker endpoints, adding minimal network hop time compared to an unrouted broadband path.',
      'We route traffic directly to the broker you designated without opening TLS payloads.',
    ],
  },
  {
    id: 'internet-power-outage',
    category: 'Safety and speed',
    question: 'What happens if my home internet or power goes out?',
    answer: [
      'Because your static IP sits in our data centre rather than on your router, you can switch straight to a phone hotspot, a second broadband line or a cloud server.',
      'Your broker still sees the exact same static IP, with nothing to re-register.',
    ],
  },
  {
    id: 'website-outage',
    category: 'Safety and speed',
    question: 'What happens if your website goes down?',
    answer: [
      'The proxy system that carries your broker traffic runs separately from our website and billing.',
      'If our website or billing goes down, existing active IPs continue routing for up to 6 hours from their local copy of your settings, and services restart automatically after a fault.',
    ],
  },

  // Changing things later (4)
  {
    id: 'multiple-brokers',
    category: 'Changing things later',
    onHomepage: true,
    question: 'Can I use one IP with more than one broker?',
    answer: [
      'Yes. Your first broker is included with every IP. You can add each extra broker to the same IP from your dashboard for ₹50/month + GST (mid-term, you pay only a prorated amount for the days left in your term).',
      'Extra brokers share that IP’s validity period and carry into its next renewal.',
    ],
  },
  {
    id: 'switch-brokers',
    category: 'Changing things later',
    question: 'Can I switch brokers without losing my IP?',
    answer: [
      'Yes. Your static IP stays the same when you switch your primary broker in the dashboard. Switching costs ₹50/month + GST, prorated for the remaining days in your term, up to once a day per IP.',
      'Once switched, credentials for the replaced broker stop working immediately — register the IP with your new broker before your next order.',
    ],
  },
  {
    id: 'family-accounts',
    category: 'Changing things later',
    question: 'Can I manage IPs for my family’s accounts too?',
    answer: [
      'Yes, within SEBI’s family boundary: yourself, your spouse, dependent children and dependent parents. You can manage their designated IPs, brokers and renewals from one dashboard.',
    ],
  },
  {
    id: 'business-multiple-ips',
    category: 'Changing things later',
    question: 'Can a business or trading desk buy more than one IP?',
    answer: [
      'Yes. Order as many IPs as you need, subject to available stock and per-order capacity, add an optional GSTIN for input tax credit, and renew multiple IPs together in your dashboard.',
    ],
  },

  // Paying and renewing (7)
  {
    id: 'pricing-cost',
    category: 'Paying and renewing',
    onHomepage: true,
    question: 'How much will I pay?',
    answer: [
      'IPv4 starts at ₹350/month + 18% GST and IPv6 starts at ₹150/month + 18% GST, with one broker included on every IP.',
      'Each extra broker on an IP is ₹50/month + GST. Choose 1, 3, 6 or 12 months upfront at the same flat monthly rate.',
    ],
  },
  {
    id: 'multi-month-discounts',
    category: 'Paying and renewing',
    question: 'Can I pay upfront for 3, 6 or 12 months?',
    answer: [
      'Yes — choose 1, 3, 6 or 12 months upfront at the same transparent monthly rate (₹350/month for IPv4 or ₹150/month for IPv6, + 18% GST), shown clearly in the checkout estimator before payment.',
    ],
  },
  {
    id: 'no-auto-renew',
    category: 'Paying and renewing',
    question: 'Do you auto-renew or auto-charge my card?',
    answer: [
      'No. We never auto-renew or automatically charge your card or UPI. You renew only when you initiate and complete payment.',
      'We email courtesy reminders 7, 3 and 1 day before expiry, and renewing early never costs you days.',
    ],
  },
  {
    id: 'missed-renewal-grace',
    category: 'Paying and renewing',
    question: 'What if I forget to renew on time?',
    answer: [
      'After expiry, your Access Credentials stop working immediately, and you have a 3-day Grace Period during which you can renew and keep the exact same IP.',
      'If renewed during the Grace Period, the renewed Lease Period starts on the date of payment (not the previous expiry date). After 3 days, the IP is released and may be quarantined.',
    ],
  },
  {
    id: 'refund-policy',
    category: 'Paying and renewing',
    question: 'What if I need a refund?',
    answer: [
      'Once an IP address is allotted, fees are non-refundable (including if you no longer need it or a broker does not accept IPv6).',
      'Refunds or replacements apply only if we cannot allot an IP within 48 hours of payment confirmation due to causes within our reasonable control, if an upstream provider discontinues your IP and no comparable replacement exists, or for duplicate/erroneous charges.',
    ],
  },
  {
    id: 'gst-invoice',
    category: 'Paying and renewing',
    question: 'Do I get a GST invoice?',
    answer: [
      'Yes. A GST tax invoice is generated for every paid order and can be downloaded from your dashboard at any time. Add your business name and GSTIN at checkout to claim input tax credit.',
    ],
  },
  {
    id: 'pan-required',
    category: 'Paying and renewing',
    question: 'Do I need to enter my PAN?',
    answer: [
      'Only if a single invoice exceeds ₹2,00,000 (including GST), or where otherwise required by applicable tax or KYC rules under our Terms.',
    ],
  },
];

export const helpSection = {
  eyebrow: 'Help',
  h2: 'Questions before you start',
  allQuestionsLink: { label: 'See all questions →', to: routes.help },
};

/* ------------------------------------------------------------------ */
/* 12. Final call to action                                           */
/* ------------------------------------------------------------------ */

export const finalCta = {
  eyebrow: brand.tagline,
  h2: 'Get your static IP before the next market open',
  sub: 'Ready in minutes. From ₹150/month + GST.',
  primary: { label: 'Get your static IP', to: routes.getIp },
  secondary: { label: 'Ask a question', to: routes.help },
};

/* ------------------------------------------------------------------ */
/* 13. Footer                                                         */
/* ------------------------------------------------------------------ */

export const footer = {
  groups: [
    {
      title: 'Product',
      items: [
        { label: 'Pricing', to: routes.pricing },
        { label: 'Brokers', to: routes.brokers },
        { label: 'IPv6 guide', to: routes.ipv6Guide },
        { label: 'Business accounts', to: routes.businessAccounts },
      ] as NavItem[],
    },
    {
      title: 'Help',
      items: [
        { label: 'Setup guides', to: routes.setupGuides },
        { label: 'Check my IP', to: routes.checkMyIp },
        { label: 'SEBI rules', to: routes.sebiRule },
        { label: 'Compare', to: routes.compare },
        { label: 'Reliability and security', to: routes.reliability },
        { label: 'Status', to: routes.status },
        { label: 'Help', to: routes.help },
      ] as NavItem[],
    },
    {
      title: 'Company',
      items: [
        { label: 'About', to: routes.about },
        { label: 'Contact', to: routes.contact },
        { label: 'Referral', to: routes.referral },
      ] as NavItem[],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Terms', to: routes.terms },
        { label: 'Privacy', to: routes.privacy },
        { label: 'Refunds', to: routes.refunds },
        { label: 'Acceptable use', to: routes.acceptableUse },
      ] as NavItem[],
    },
  ],
  legalLine:
    'K&I Wealth Tech Private Limited · Mumbai, Maharashtra, India · support@quantbridge.in · Support: Mon–Sat, 9:00 AM – 7:00 PM IST',
  disclaimer:
    'QuantBridge is not affiliated with SEBI, NSE, BSE or any broker. Broker names belong to their owners. A static IP doesn’t guarantee API access; your broker approves access and registration.',
  pendingNote: '',
};

/* ------------------------------------------------------------------ */
/* SEBI rule page                                                     */
/* ------------------------------------------------------------------ */

export const sebiPage = {
  h1: 'SEBI’s static IP rule, explained simply',
  intro:
    'If you place orders through your broker’s API, SEBI’s rules say those orders must come from a static IP your broker has registered. This page explains what the rule says, where it comes from, why it exists and how to meet it, with a link to every official document.',
  lastUpdated: 'Last updated: 18 December 2026.',
  lastChecked: 'Last checked: 18 December 2026.',
  shortVersion: {
    title: 'The short version',
    points: [
      'Since 1 April 2026, every broker in India must follow SEBI’s framework for retail algo trading.',
      'Under it, your broker may let you use its API only from a static IP it has registered, together with your own API key.',
      'The point is traceability: every API order must be traceable to the investor who sent it.',
      'You need your own static IP if you send orders through the API with your own code or tool. You don’t if you only trade in your broker’s app, or use an algo platform that runs on your broker’s servers.',
      'The IP is for you and your family only: yourself, your spouse, dependent children and dependent parents.',
    ],
  },
  sources: {
    title: 'Where the rule comes from',
    intro: 'SEBI sets the rule. The stock exchanges turn it into detailed standards. Your broker applies them to your account.',
    columns: ['Document', 'Issued by', 'Date', 'What it says about static IPs'],
    rows: [
      {
        document:
          'Safer participation of retail investors in Algorithmic trading, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013 (PDF)',
        url: officialDocuments.sebiCircular2025.url,
        issuer: 'SEBI',
        date: '4 Feb 2025',
        summary:
          'The rule itself: API access only with a unique API key and a static IP whitelisted by the broker (para 5.I(d))',
      },
      {
        document: 'Extension of timeline for implementation, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132',
        url: officialDocuments.sebiExtension2025.url,
        issuer: 'SEBI',
        date: '30 Sep 2025',
        summary: 'Makes the framework mandatory for all brokers from 1 April 2026 (para 8)',
      },
      {
        document: 'Implementation standards, NSE/INVG/67858',
        url: officialDocuments.nseCircular67858.url,
        issuer: 'NSE',
        date: '5 May 2025',
        summary:
          'The details: static IP mapped to your API key, one backup IP, at most one IP change a calendar week, daily logout, a threshold of 10 orders a second',
      },
      {
        document: 'FAQs on retail algo trading',
        url: officialDocuments.nseRetailAlgoFaqs.url,
        issuer: 'NSE',
        date: '3 Nov 2025',
        summary:
          'Who needs a static IP (FAQs 3 and 6), and whose IP counts when an algo runs on the broker’s servers (FAQ 10)',
      },
    ],
  },
  points: {
    title: 'What the rule says, point by point',
    intro: 'For each point: what the document says, what it means for you, and where to read it.',
    items: [
      {
        title: 'No open APIs',
        what: 'Brokers must not allow open APIs.',
        forYou: 'Nobody can place orders through your broker’s API without being identified.',
        source: 'SEBI circular of 4 Feb 2025, para 5.I(d).',
      },
      {
        title: 'A unique API key and a registered static IP',
        what: 'Brokers may allow API access only through a unique API key and a static IP they have whitelisted.',
        forYou: 'You register one fixed IP with your broker, and API orders from any other IP are rejected.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Why: identification and traceability',
        what: 'The key and IP exist so that both the algo provider and the investor can be identified.',
        forYou: 'Your IP should point to you and no one else. That’s why a shared office, VPN or public Wi-Fi address won’t do.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Secure login',
        what: 'API access must use OAuth and two-factor authentication.',
        forYou: 'You still log in with your broker’s own login and 2FA; the static IP is a second check on top.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Every algo order is tagged',
        what: 'Algo orders carry an identifier from the exchange, which creates an audit trail.',
        forYou: 'Your broker does this; nothing to set up.',
        source: 'SEBI, paras 5.I(b) and 5.II(b).',
      },
      {
        title: 'Your own algos need registration only above a speed limit',
        what: 'Algos you write yourself must be registered with the exchange only if they cross an orders-per-second threshold, which the exchanges have set at 10 orders a second.',
        forYou: 'Most retail strategies stay under it and need only the static IP.',
        source: 'SEBI, para 5.I(c); NSE implementation standards.',
      },
      {
        title: 'For you and your family only',
        what: 'Algos you build may be used by you and your family (self, spouse, dependent children, dependent parents), not by other investors.',
        forYou: 'Your static IP is for you and your family’s accounts, not for friends or clients.',
        source: 'SEBI, para 5.I(c).',
      },
      {
        title: 'One backup IP is allowed',
        what: 'You may register a second static IP as a backup.',
        forYou: 'Useful if your main setup goes down.',
        source: 'NSE implementation standards.',
      },
      {
        title: 'IP changes are limited',
        what: 'You can update your registered IP at most once a calendar week, except in extraordinary cases handled by your broker.',
        forYou: 'Pick an IP that won’t change.',
        source: 'NSE implementation standards, Annexure A, point 6.',
      },
      {
        title: 'In force for every broker from 1 April 2026',
        what: 'The framework is mandatory for all brokers from 1 April 2026.',
        forYou: 'If your broker hasn’t asked you for a static IP yet, it will.',
        source: 'SEBI circular of 30 Sep 2025, para 8.',
      },
    ],
  },
  checklist: {
    title: 'Do I need a static IP?',
    items: [
      {
        condition:
          'You send orders through your broker’s API with your own code (Python, Node or any language)',
        verdict: 'yes' as const,
        answer: 'yes',
      },
      {
        condition:
          'You use a desktop algo tool that places orders through your own API key from your computer',
        verdict: 'yes' as const,
        answer: 'yes, in most cases. Check with the tool’s maker.',
      },
      {
        condition: 'You use an algo platform that runs on your broker’s servers',
        verdict: 'no' as const,
        answer: 'no. The broker’s server IP is the one that counts (NSE FAQ 10).',
      },
      {
        condition: 'You only trade by hand in your broker’s app or website',
        verdict: 'no' as const,
        answer: 'no.',
      },
    ],
  },
  mapping: {
    title: 'How QuantBridge meets the rule',
    columns: ['What the rule asks', 'How QuantBridge meets it', 'Reference'],
    rows: [
      {
        asks: 'A static IP your broker can register',
        meets:
          'A fixed IPv4 or IPv6 address that stays the same for as long as you renew, including when you change brokers',
        reference: 'SEBI, para 5.I(d)',
      },
      {
        asks: 'Orders traceable to you',
        meets: 'Each IP is used by one customer only, behind your own username and password',
        reference: 'SEBI, para 5.I(d)',
      },
      {
        asks: 'Use by you and your family only',
        meets: operationalCopy.familyUseTerms,
        reference: 'SEBI, para 5.I(c)',
      },
      {
        asks: 'A backup IP, if you want one',
        meets: operationalCopy.backupIpNote,
        reference: 'NSE implementation standards',
      },
      {
        asks: 'Few IP changes',
        meets: 'Your IP never changes, so you never use up your weekly change',
        reference: 'NSE implementation standards',
      },
      {
        asks: 'Secure API access',
        meets:
          'Your broker’s OAuth and 2FA work as usual. Your API keys pass through encrypted, and we can’t read them',
        reference: 'SEBI, para 5.I(d)',
      },
    ],
  },
  disclaimer: {
    title: 'What we are, and what we aren’t',
    paragraphs: [
      'We provide static IPs built to meet the requirement in SEBI’s circular. SEBI’s framework regulates brokers and algo providers; it doesn’t approve static IP providers, and we are not registered with SEBI.',
      'We’re not a broker or an algo provider. We don’t run strategies or place orders for you.',
      'Your broker decides whether to give you API access, and registers your IP.',
      'This page is a plain-English summary, not legal advice. The official documents linked above are the final word.',
    ],
  },
  closing:
    'Rules change. We update this page whenever SEBI or the exchanges issue new circulars.',
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* Compare page                                                       */
/* ------------------------------------------------------------------ */

export const comparePage = {
  h1: 'Three ways to get a static IP for algo trading',
  intro:
    'You can get a static IP from your internet provider, from a cloud server, or from QuantBridge. All three can meet SEBI’s rule. They differ in cost, in setup, and in what happens when something goes wrong. Here’s an honest comparison.',
  whichIsRight: {
    title: 'Which is right for you?',
    scenarios: [
      {
        title: 'Your algo already runs on a cloud server you manage',
        body: 'That server’s own static IP may be all you need, and you pay only for the IP. QuantBridge makes sense only if you’d rather not manage it, or want one IP across several machines.',
      },
      {
        title: 'Your algo runs on a home PC, and your internet plan includes a static IP',
        body: 'It works, but only from that connection. If your internet or power goes out, your orders stop until it’s back.',
      },
      {
        title: 'You trade from a laptop or home PC, use more than one machine or broker, or don’t want to manage a server',
        body: 'This is what QuantBridge is built for.',
      },
    ],
  },
  table: {
    title: 'The full comparison',
    columns: {
      product: 'QuantBridge',
      cloud: 'Cloud server with a static IP (AWS, Google Cloud, Azure)',
      isp: 'Static IP from your internet provider (Airtel, ACT, BSNL)',
    },
    rows: [
      {
        label: 'Monthly cost',
        product: '₹350 IPv4 or ₹150 IPv6, + GST',
        cloud:
          '₹700–1,000+ for a small server and its IP. On AWS the public IPv4 alone is $0.005 an hour (about $3.60 a month) on top of the server',
        isp: '₹250–300 add-on (Airtel ₹299 + GST, ACT ₹250), on top of your broadband plan',
      },
      {
        label: 'Cost over 12 months, before GST',
        product: '₹4,200 IPv4 or ₹1,800 IPv6 (12 × monthly rate)',
        cloud: '₹8,400–12,000+',
        isp: '₹3,000–3,600, plus the broadband you already pay for',
      },
      {
        label: 'Who can get it',
        product: 'Anyone, online',
        cloud: 'Anyone with a cloud account and a card',
        isp: 'Depends on provider and area. JioFiber offers it only on business plans; some users report Airtel asking for a business name',
      },
      {
        label: 'Time to get it',
        product: 'Minutes',
        cloud: 'An hour or more, if you know how',
        isp: 'A request to customer care; the router may need setting up',
      },
      {
        label: 'Skills you need',
        product: 'Paste four details into your code or tool',
        cloud: 'Linux, networking, firewall and security updates',
        isp: 'Router settings',
      },
      {
        label: 'Where your algo can run',
        product: 'Anywhere: laptop, home PC, office, any cloud',
        cloud: 'Only on that server, unless you build your own proxy',
        isp: 'Only on that home or office connection',
      },
      {
        label: 'If your home internet or power fails',
        product: 'Switch to a hotspot or another machine; same IP',
        cloud: 'Not affected',
        isp: 'Orders stop until it’s back',
      },
      {
        label: 'If you move house or change provider',
        product: 'Nothing changes',
        cloud: 'Nothing changes',
        isp: 'You lose the IP and must register a new one with your broker (at most one change a week)',
      },
      {
        label: 'Does the IP stay the same?',
        product: 'Yes, as long as you renew',
        cloud:
          'Only if you reserve a static (Elastic) IP; an ordinary public IP is lost when the server stops',
        isp: 'It should; it depends on the provider',
      },
      {
        label: 'Several brokers',
        product: '₹50/month per extra broker on the same IP',
        cloud: 'Free; you set it up',
        isp: 'Free',
      },
      {
        label: 'Ongoing work',
        product: 'None',
        cloud: 'OS updates, monitoring, security, and a bill that changes with usage',
        isp: 'Router problems and outages',
      },
      {
        label: 'GST invoice',
        product: 'With every order',
        cloud: 'Depends on how you’re billed',
        isp: 'On your broadband bill',
      },
      {
        label: 'Help registering your IP with your broker',
        product: 'A step-by-step guide for each broker',
        cloud: 'No',
        isp: 'No',
      },
    ],
  },
  costNote:
    'Read the cost row honestly: an internet provider’s add-on costs least if your plan already offers one. What QuantBridge adds is freedom from a single connection, no setup and no upkeep.',
  whatEachInvolves: {
    title: 'What each option involves',
    options: [
      {
        title: 'Cloud server',
        steps: [
          'Create a cloud account and add a card.',
          'Launch a server in an Indian region.',
          'Reserve a static IP and attach it to the server.',
          'Lock down the firewall and keep the operating system updated.',
          'Run your algo on the server, or set up your own proxy to use it from your PC.',
          'Watch the bill each month.',
        ],
      },
      {
        title: 'Internet provider',
        steps: [
          'Check that your plan offers a static IP; many home plans don’t.',
          'Request it from customer care.',
          'Have your router configured with it.',
          'Run your algo only on that connection.',
          'Plan for outages and power cuts.',
        ],
      },
      {
        title: 'QuantBridge',
        steps: [
          'Sign up.',
          'Choose IPv4 or IPv6, your broker and how many months.',
          'Pay by UPI, card or net banking.',
          'Register the IP with your broker and add the details to your code or tool.',
        ],
      },
    ],
  },
  sourcesLine:
    'Sources for the figures: AWS public IPv4 charge, AWS public IP behaviour, Marketcalls: static IP charges in India, Kite forum: JioFiber, Kite forum: Airtel.',
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* Reliability and security page                                      */
/* ------------------------------------------------------------------ */

export const reliabilityPage = {
  h1: 'How we keep your orders flowing, and your keys private',
  intro:
    'When an API order fails because of an IP problem, it’s almost always one of five things. Here’s each one and what we do about it, followed by how we keep your account and your broker keys safe.',
  reliability: {
    title: 'Reliable: five ways an IP breaks an order, and how we stop each one',
    items: [
      {
        title: 'Your IP changes',
        problem:
          'Home and mobile connections get a new IP when the router restarts, and a cloud server’s ordinary IP changes when it stops. Your broker then rejects the order.',
        response:
          'Your IP sits in our data centre, not on your internet connection. It never changes while your plan is active, and stays the same when you renew or change brokers.',
      },
      {
        title: 'Your broker sees a different IP from the one you registered',
        problem:
          'This happens when traffic slips out another way: over IPv6 when you registered IPv4, through a VPN, or over a shared connection.',
        response:
          'Every request leaves from exactly your IP. IPv4 traffic can never go out over IPv6, no connection is shared with another customer, and proxy headers that could reveal another address are removed.',
      },
      {
        title: 'Your internet or power goes down',
        problem: 'With a static IP from your internet provider, orders stop until it’s back.',
        response:
          'Because your IP lives with us, you can switch to a phone hotspot, another computer or a cloud server and keep trading from the same registered IP, with nothing to re-register at your broker.',
      },
      {
        title: 'Your plan runs out without you noticing',
        problem: null,
        response:
          'We email you 7, 3 and 1 day before expiry. Miss it, and you still have 3 days to renew and keep the same IP. Renewing early never costs you days.',
      },
      {
        title: 'Something goes wrong on our side',
        problem: null,
        response:
          'The system that carries your orders runs separately from our website and billing. If those go down, your IP keeps working for up to 6 hours from its own copy of your settings. Our services restart automatically after a fault, and changes you make, like adding a broker, reach it within about 2 minutes without interrupting anyone.',
        footnotes: [operationalCopy.statusNote, operationalCopy.backupIpNote],
      },
    ],
    whereWeRun: {
      label: 'Where we run',
      dataCentre: operationalCopy.dataCentreAndCity,
      latency: operationalCopy.latencyNote,
      uptimeNote: "We'll publish an uptime figure only after measuring it over 3 months.",
    },
  },
  security: {
    title: 'Secure: what protects your account and your trades',
    items: [
      {
        title: 'Your API keys stay private',
        body: 'Your connection is encrypted all the way from your computer to your broker. We pass it along without opening it, so we can’t see your API keys, access tokens or orders; we only see which broker you’re connecting to.',
      },
      {
        title: 'Your IP is yours alone',
        body: 'No other customer uses it, and it only answers to your username and password.',
      },
      {
        title: 'It only reaches your brokers',
        body: 'Your IP can connect only to the brokers you’ve chosen. Even with your password, it can’t be used to reach any other website.',
      },
      {
        title: 'Your password is stored encrypted',
        body: 'The servers that carry your traffic hold only a scrambled version of it (a hash), never the password itself.',
      },
      {
        title: 'We know who has seen your details',
        body: 'Every reveal or copy of your IP password in the dashboard is logged.',
      },
      {
        title: 'Your account is protected',
        body: 'HTTPS everywhere, email verification at sign-up, bot checks, and limits on repeated login attempts.',
      },
      {
        title: 'When you stop, access stops',
        body: 'When your plan ends or you remove a broker, access is switched off within minutes.',
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Checkout and dashboard copy                                        */
/* ------------------------------------------------------------------ */

export const helpBotCopy = {
  greeting:
    'Hi, I can help with setup, brokers, pricing, renewals and your account. Pick a question below or type your own.',
  fallback: (email = 'your email address') =>
    `I don’t have an answer for that one. Want me to raise a query? Our team will reply to ${email} within 24 hours.`,
  raiseQueryCta: 'Raise a query',
  backToQuestionsCta: 'Back to questions',
  ticketRaised: (id: string, email = 'your email address') =>
    `Query ${id} raised. We’ll reply to ${email} within 24 hours. Keep this number if you need to follow up.`,
  triggerLabel: 'Ask a question',
} as const;

export const postClickCopy = {
  signUp:
    "Create your account. It takes a minute: continue with Google, or enter your email and we'll send you a one-time code. You'll choose your IP next.",
  signIn:
    "Log in. Continue with Google, or enter your email and we'll send you a one-time code. No password to remember.",
  googleProfileStep:
    'One more step. Add your mobile number to finish setting up. Have a GSTIN? Add it to get invoices you can claim input credit on. Accept the Terms to continue.',
  paymentPending:
    "Waiting for your bank to confirm. This can take up to 30 minutes. Please don't pay again; this page will update.",
  allotmentDelayed:
    "Payment received. We're setting up your IP and will email you as soon as it's ready, within 48 hours at most.",
  ipReadyTemplate: (ip: string, brokerName: string) =>
    `Your static IP is ready. Next, register ${ip} with ${brokerName}, then add these details to your code or tool.`,
  ipReadyEmailed: "We've also emailed these to you.",
  referralArrival: (inviter = 'A friend') =>
    `${inviter} invited you. Sign up with your email to use their referral code; we've filled it in for you.`,
  updatedTermsNotice: "We've updated our Terms. Please review and accept them to continue.",
  expirySubjects: [
    { when: '7 days before', subject: 'Your static IP 103.x.x.x expires in 7 days' },
    { when: '1 day before', subject: 'Renew today to keep 103.x.x.x' },
    { when: 'Expired (3-day grace)', subject: '103.x.x.x has stopped working. Renew within 3 days to keep it' },
    { when: 'Released', subject: '103.x.x.x has been released' },
  ],
  emailFooter: 'QuantBridge · Compliant. Reliable. Secure. Fast. · support@quantbridge.in · Manage your IPs →',
  invoiceFooter:
    'Compliant. Reliable. Secure. Fast. · K&I Wealth Tech Private Limited · Mumbai, Maharashtra, India',
} as const;

export const checkoutCopy = {
  h1: 'Get your static IP',
  intro: 'Four steps. Your IP and login details appear as soon as payment completes.',
  steps: ['Account', 'Configuration', 'Payment', 'Your IP'],
  auth: {
    title: 'Step 1 · Create your account',
    body: postClickCopy.signUp,
    googleCta: 'Continue with Google',
    emailCta: 'Continue with email',
    nameLabel: 'Name',
    emailLabel: 'Email',
    otpLabel: 'One-time code',
    otpHint: "We'll send a one-time code to verify your email.",
    submitEmail: 'Send one-time code',
    verifyOtpCta: 'Verify and continue',
    errors: {
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
      otp: 'Enter the 6-digit code (any 6 digits in demo).',
    },
  },
  config: {
    title: 'Step 2 · Choose your IP',
    protocolLabel: 'IPv4 or IPv6',
    brokerLabel: 'Your broker',
    extraBrokersLabel: 'Extra brokers on the same IP',
    extraBrokersHelp: 'Your first broker is included. Add each extra broker for ₹50/month.',
    monthsLabel: 'How many months',
    quantityLabel: 'Quantity',
    businessTitle: 'Add optional GSTIN for input tax credit',
    businessHelp: 'As many IPs as you need, subject to available stock and per-order capacity.',
    businessNameLabel: 'Business name (optional)',
    gstinLabel: 'GSTIN (optional)',
    panLabel: 'PAN',
    panHelp: "Add your PAN to continue. It's needed for invoices over ₹2,00,000.",
    errors: {
      broker: 'Choose your primary broker.',
      quantity: 'Quantity must be at least 1.',
      gstin: 'Enter a 15-character GSTIN.',
      pan: "Add your PAN to continue. It's needed for invoices over ₹2,00,000.",
      lowStock: (available: number, protocol: string) =>
        `Only ${available} ${protocol.toUpperCase()} IPs are available right now. Lower the number to continue, or choose IPv6.`,
      perOrderCap: (cap: number) =>
        `You can buy up to ${cap} IPs in one order. Place another order for more, or contact us for a large order.`,
    },
    back: 'Back',
    next: 'Review order',
  },
  payment: {
    title: 'Step 3 · Order summary',
    methodLabel: 'Payment method',
    methods: [
      { id: 'upi' as const, label: 'UPI' },
      { id: 'card' as const, label: 'Card' },
      { id: 'netbanking' as const, label: 'Net banking' },
    ],
    summaryTitle: 'Summary',
    lines: {
      plan: 'Plan',
      brokers: 'Extra brokers',
      term: 'Term',
      quantity: 'Quantity',
      subtotal: 'Before GST',
      gst: 'GST 18%',
      total: 'Total payable',
    },
    payCta: 'Pay and get my IP',
    payingCta: 'Completing payment…',
    back: 'Back',
    backToCart: 'Back to cart',
    error: 'We could not complete the order. Try again.',
  },
  reveal: {
    title: 'Step 4 · Your IP is ready',
    body: 'Your static IP is ready. Next, register 103.x.x.x with your broker, then add these details to your code or tool.',
    labels: {
      ip: 'Assigned IP',
      host: 'HOST',
      port: 'PORT',
      username: 'USERNAME',
      password: 'PASSWORD',
    },
    guideCta: (brokerName: string) => `Open the ${brokerName} guide`,
    copyAllCta: 'Copy all details',
    copyCta: 'Copy',
    copiedCta: 'Copied',
    dashboardCta: 'Go to your dashboard',
    anotherCta: 'Order another IP',
    revealWarning: 'This password is shown once. Copy it now.',
    emailedNote: postClickCopy.ipReadyEmailed,
  },
};

export const dashboardCopy = {
  h1: 'Your dashboard',
  intro: 'See what’s expiring, renew in one go, and copy your login details whenever you need them.',
  emptyTitle: 'No IPs yet',
  emptyBody: "No IPs yet. Get a static IP to start placing orders through your broker's API.",
  emptyCta: 'Get your static IP',
  columns: {
    ip: 'IP',
    plan: 'Plan',
    brokers: 'Brokers',
    expires: 'Expires',
    status: 'Status',
    actions: 'Actions',
  },
  badges: {
    active: 'Active',
    expiring: 'Expiring soon',
    grace: 'Grace period',
    expired: 'Expired',
  },
  actions: {
    reveal: 'Reveal password',
    hide: 'Hide password',
    copy: 'Copy',
    copyPassword: 'Copy password',
    copyIp: 'Copy IP address',
    copied: 'Copied',
    renew: 'Renew',
    renewSelected: 'Renew selected',
    addBroker: 'Add broker',
    switchBroker: 'Switch broker',
    invoice: 'Download GST invoice',
    guide: 'Setup guide',
  },
  renew: {
    title: 'Renew',
    body: 'Renewing early never costs you days.',
    monthsLabel: 'Extend by',
    confirm: 'Confirm renewal',
    cancel: 'Cancel',
    success: 'Renewal done. Your IP stays the same.',
  },
  broker: {
    title: 'Change brokers',
    addLabel: 'Add a broker',
    switchLabel: 'Switch your primary broker',
    feeNote: 'Switching brokers is ₹50/month, prorated (charged only for the days left in your term), once a day per IP.',
    addNote: 'Your first broker is included. Add each extra broker for ₹50/month. Mid-term, you pay only for the days left.',
    confirmSwitch: (
      fromName: string,
      toName: string,
      ip: string,
      amountInr?: number,
      daysRemaining?: number,
    ) =>
      `Change ${fromName} to ${toName} on ${ip}? ${
        amountInr !== undefined ? `₹${amountInr}` : 'Prorated fee'
      } + GST (₹50/month for ${daysRemaining !== undefined ? `${daysRemaining} days left` : 'the remaining days'}). Register this IP with ${toName} before your next order there.`,
    confirmAdd: 'Add broker',
    confirmSwitchCta: 'Change broker',
    keepCta: (currentName: string) => `Keep ${currentName}`,
    cancel: 'Cancel',
    success: 'Broker change applied.',
  },
  invoice: {
    success: 'Invoice download started.',
    error: 'Invoice is not available for this IP yet.',
  },
  revealToast: 'Password shown. This reveal has been logged.',
  copyToast: 'Copied. This has been logged.',
  ipCopyToast: 'IP address copied.',
};
