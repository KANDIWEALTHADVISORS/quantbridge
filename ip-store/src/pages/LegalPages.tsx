import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { operationalCopy, pricingCopy, routes, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

interface ClauseItem {
  id: string;
  title: string;
  paragraphs: string[];
}

const masterAgreementClauses: ClauseItem[] = [
  {
    id: 'clause-1',
    title: '1. Limited Lease & No Ownership',
    paragraphs: [
      'K&I Wealth Tech Private Limited ("QuantBridge") grants you a limited, non-exclusive, revocable, non-transferable, time-bound right to route broker API traffic through assigned static IPv4 or IPv6 addresses solely during an active paid term.',
      'No title, ownership, permanent allocation, or perpetual routing right in any IP address or subnet is transferred to you. All IP resources revert to QuantBridge upon expiry or termination.',
    ],
  },
  {
    id: 'clause-2',
    title: '2. Upstream Provider Terms & RIR Rules',
    paragraphs: [
      'Your use of assigned static IPs is subject to applicable upstream connectivity provider terms, Acceptable Use Policies (AUP), and Regional Internet Registry (RIR / APNIC) number-resource policies incorporated by reference.',
    ],
  },
  {
    id: 'clause-3',
    title: '3. Customer Representations, KYC, PAN & GSTIN',
    paragraphs: [
      'You represent that account registration details are accurate and kept current, and that you hold lawful authority to enter this agreement on behalf of yourself or your business.',
      'For any single invoice exceeding ₹2,00,000 (including 18% GST), valid PAN is mandatory before checkout completes. Optional GSTIN may be provided to claim GST input tax credit.',
    ],
  },
  {
    id: 'clause-4',
    title: '4. Permitted Use & Family Scope',
    paragraphs: [
      'Assigned static IPs may be used strictly for sending authenticated order/market API requests to brokers enabled on your IP, in line with SEBI retail algorithmic trading circulars for yourself and your immediate family (self, spouse, dependent children, and dependent parents).',
    ],
  },
  {
    id: 'clause-5',
    title: '5. Prohibited Activities',
    paragraphs: [
      'You must not use QuantBridge static IPs for unsolicited bulk messaging or spam, phishing, malware distribution, denial-of-service (DDoS) attacks, unauthorised port scanning or network intrusion, unlawful or sanctioned activities, unlicensed gambling, IP hijacking, blocklist-inducing traffic, or reaching destinations outside your designated brokers.',
    ],
  },
  {
    id: 'clause-6',
    title: '6. End-User & Onward-Use Restrictions',
    paragraphs: [
      'You may not resell, sub-lease, pool across unrelated third parties, operate open/public proxies, or share credentials with external investors or third-party algo clients.',
    ],
  },
  {
    id: 'clause-7',
    title: '7. Abuse Response SLA (24 Hours)',
    paragraphs: [
      'If an abuse report, regulatory inquiry, or upstream complaint is received concerning your assigned IP, you must acknowledge and remediate or supply requested logs within 24 hours. Severe abuse may result in immediate suspension pending review.',
    ],
  },
  {
    id: 'clause-8',
    title: '8. Monitoring & Regulatory Disclosure',
    paragraphs: [
      'QuantBridge does not inspect the contents of TLS-encrypted API payloads carrying your keys or orders, and maintains metadata/connection logs and dashboard credential access audit logs required for security and legal compliance.',
      'QuantBridge may disclose subscriber, IP allocation, and timestamp records when required by applicable law, court order, RIR audit, SEBI, stock exchanges, or competent law enforcement.',
    ],
  },
  {
    id: 'clause-9',
    title: '9. Routing, BGP, ROA & Reverse-DNS Restrictions',
    paragraphs: [
      'QuantBridge retains exclusive control over BGP announcements, Route Origin Authorisations (ROA/RPKI), ASN peering, and reverse DNS (PTR) records. Customers may not independently announce, modify, or spoof routing advertisements.',
    ],
  },
  {
    id: 'clause-10',
    title: '10. Broker Connectivity & Non-Broker Trading Disclaimer',
    paragraphs: [
      'K&I Wealth Tech Private Limited (QuantBridge) is an infrastructure provider, not a SEBI-registered broker, investment adviser, research analyst, or algo provider. Your broker determines API eligibility and static IP whitelisting.',
      'A static IP does not guarantee broker API uptime, order acceptance, latency, or trading profits.',
    ],
  },
  {
    id: 'clause-11',
    title: '11. Allotment & 48-Hour Provisioning SLA',
    paragraphs: [
      'Static IP credentials are ordinarily allotted immediately on payment confirmation. Where upstream or provisioning checks are queued, allotment completes within 48 hours at most.',
    ],
  },
  {
    id: 'clause-12',
    title: '12. Billing, No Auto-Renewal, 3-Day Grace & Quarantine',
    paragraphs: [
      'Plans are billed upfront for the selected 1, 3, 6, or 12-month term with no automatic recurring charges. Renewal reminders are emailed 7, 3, and 1 day before expiry.',
      'If you miss expiry, proxy credentials are disabled immediately while the IP enters a 3-day grace window. If renewed within those 3 days, the same static IP stays yours and the renewed term starts on the payment date. After grace expires, the IP is released into quarantine.',
    ],
  },
  {
    id: 'clause-13',
    title: '13. Taxes, Extra Brokers & Broker Switching',
    paragraphs: [
      'All prices are subject to 18% GST. Your first broker on an IP is included; additional brokers cost ₹50/month + GST (prorated mid-term). Switching primary brokers is ₹50/month + GST, prorated for remaining term days, limited to once a day per IP.',
    ],
  },
  {
    id: 'clause-14',
    title: '14. Suspension, Termination & Deregistration',
    paragraphs: [
      'We may suspend or terminate an IP upon material breach, non-payment, prohibited activity, or upstream/regulatory directive. On termination, proxy credentials are revoked and you should promptly deregister the IP from broker API portals before it enters quarantine and re-allocation.',
    ],
  },
  {
    id: 'clause-15',
    title: '15. No Refund Policy (Clauses 15.3 & 15.5–15.6 Exceptions)',
    paragraphs: [
      'Because static IP addresses are dedicated, limited resources allotted to your account, fees paid are non-refundable once an IP is allotted.',
      'Under Clauses 15.3 and 15.5–15.6, refunds apply strictly to verified duplicate payments or cases where QuantBridge is unable to provision the ordered static IP within the 48-hour SLA.',
    ],
  },
  {
    id: 'clause-16',
    title: '16. As-Is Disclaimer & 7-Day Allotment Claim Window',
    paragraphs: [
      'Services are provided on an "as is" and "as available" basis without implied warranties of merchantability or fitness for a particular trading strategy.',
      'Any claim that an allotted IP failed basic connectivity or allotment specifications must be raised within 7 days of initial allotment.',
    ],
  },
  {
    id: 'clause-17',
    title: '17. Indemnification',
    paragraphs: [
      'You agree to indemnify K&I Wealth Tech Private Limited and its directors, employees, and upstream partners against third-party or regulatory claims arising from prohibited use, unauthorised onward sharing, or breach of broker or exchange rules.',
    ],
  },
  {
    id: 'clause-18',
    title: '18. Force Majeure',
    paragraphs: [
      'Neither party is liable for delay or failure caused by events beyond reasonable control, including upstream fibre cuts, exchange/broker outages, power grid failures, cyberattacks, or regulatory orders.',
    ],
  },
  {
    id: 'clause-19',
    title: '19.1(a)–(c). Limitation of Liability',
    paragraphs: [
      '(a) To the maximum extent permitted by law, QuantBridge is not liable for indirect, incidental, lost-profit, or trading-loss damages.',
      '(b) Subject to (c), QuantBridge’s aggregate liability arising out of or relating to this Agreement is capped at the total subscription fees paid by you to QuantBridge in the 3 months immediately preceding the event giving rise to the claim.',
      '(c) Nothing in this Agreement limits liability that cannot legally be excluded under Indian law (such as fraud or wilful misconduct).',
    ],
  },
];

function PolicyShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={<p>{intro}</p>} />
      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 sm:py-16">
        <div className="shell max-w-4xl">
          <Reveal className="space-y-4">{children}</Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <p className="small">
              K&amp;I Wealth Tech Private Limited · {operationalCopy.supportEmail} ({operationalCopy.supportHoursWindow}) ·{' '}
              {withPlaceholder.lastUpdated()}
            </p>
            <ButtonLink to={routes.getIp} size="md">
              Get your static IP
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  useDocumentMeta({ title: seo.terms.title, description: seo.home.description });

  return (
    <PolicyShell
      eyebrow="Legal · Version 1.0"
      title="Master IP Address Leasing Agreement"
      intro="Governing use of QuantBridge static IP proxy services operated by K&I Wealth Tech Private Limited (Clauses 1 to 19.1(c))."
    >
      <div className="fx-card bg-white p-5 sm:p-6">
        <p className="eyebrow text-slate-600">Jump to clause</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {masterAgreementClauses.map((clause) => (
            <a
              key={clause.id}
              href={`#${clause.id}`}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:bg-emerald-50 hover:text-emerald-800"
            >
              {clause.title}
            </a>
          ))}
        </div>
      </div>

      {masterAgreementClauses.map((clause) => (
        <article
          key={clause.id}
          id={clause.id}
          className="fx-card scroll-mt-[88px] bg-white p-6"
        >
          <h2 className="h4 text-ink">{clause.title}</h2>
          <div className="mt-2.5 space-y-2.5 body-sm text-slate-700">
            {clause.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </article>
      ))}
    </PolicyShell>
  );
}

export function PrivacyPage() {
  useDocumentMeta({ title: seo.privacy.title, description: seo.home.description });

  return (
    <PolicyShell
      eyebrow="Legal"
      title="Privacy Policy"
      intro="How K&I Wealth Tech Private Limited collects, uses, and protects your account, KYC, and connection metadata."
    >
      {[
        {
          title: 'Account & billing details',
          body: 'We collect your name, email address, mobile number, and optional GSTIN/PAN (required above ₹2,00,000 incl. GST) solely to provision your static IP, deliver renewal reminders, and issue GST-compliant tax invoices.',
        },
        {
          title: 'What traffic we see and what stays private',
          body: 'Your broker API requests are TLS-encrypted end-to-end between your machine and your broker. We do not inspect request bodies, API keys, access tokens, or order payloads.',
        },
        {
          title: 'Security & audit logs',
          body: 'Proxy passwords are stored hashed on data-plane servers. Every dashboard credential reveal, copy action, broker change, and IP allotment is logged for security auditing and regulatory compliance under Clause 8.',
        },
      ].map((block) => (
        <article key={block.title} className="fx-card bg-white p-6">
          <h2 className="h4">{block.title}</h2>
          <p className="mt-2 body-sm">{block.body}</p>
        </article>
      ))}
    </PolicyShell>
  );
}

export function RefundsPage() {
  useDocumentMeta({ title: seo.refunds.title, description: seo.home.description });

  return (
    <PolicyShell
      eyebrow="Legal · Clause 15"
      title="Refund & Cancellation Policy"
      intro={pricingCopy.smallPrint}
    >
      {[
        {
          title: 'Non-refundable once allotted',
          body: 'Under Clause 15 of the Master IP Address Leasing Agreement, static IPs are dedicated, non-transferable resources allotted exclusively to you; subscriptions cannot be refunded or prorated back once an IP is allotted.',
        },
        {
          title: 'Exceptions under Clauses 15.3 & 15.5–15.6',
          body: 'If you are charged twice for the same order (duplicate payment) or QuantBridge is unable to allot your static IP within the 48-hour maximum provisioning SLA, contact support with your order reference for a full refund to the original payment method.',
        },
        {
          title: '7-day allotment condition window',
          body: 'Under Clause 16, notify support within 7 days of initial allotment if an assigned IP fails basic connectivity specifications.',
        },
      ].map((block) => (
        <article key={block.title} className="fx-card bg-white p-6">
          <h2 className="h4">{block.title}</h2>
          <p className="mt-2 body-sm">{block.body}</p>
        </article>
      ))}
    </PolicyShell>
  );
}

export function AcceptableUsePage() {
  useDocumentMeta({ title: seo.acceptableUse.title, description: seo.home.description });

  return (
    <PolicyShell
      eyebrow="Legal · Clauses 4–9"
      title="Acceptable Use Policy"
      intro="Rules keeping QuantBridge dedicated static IPs clean, trusted by Indian brokers, and compliant with SEBI guidelines."
    >
      {[
        {
          title: 'Authorised broker API use only',
          body: 'Your static IP only forwards connections to brokers attached to your IP, for trading by you and your immediate family (self, spouse, dependent children, dependent parents).',
        },
        {
          title: 'Zero tolerance for abuse',
          body: 'Spam, phishing, malware, DDoS, port scanning, network intrusion, unlawful/sanctioned activity, unlicensed gambling, IP hijacking, or third-party proxy reselling results in immediate suspension under Clauses 5–6.',
        },
        {
          title: '24-hour abuse response SLA',
          body: 'Customers must respond to any upstream or regulatory abuse notice within 24 hours under Clause 7.',
        },
      ].map((block) => (
        <article key={block.title} className="fx-card bg-white p-6">
          <h2 className="h4">{block.title}</h2>
          <p className="mt-2 body-sm">{block.body}</p>
        </article>
      ))}
    </PolicyShell>
  );
}

export function GraceSuspensionPage() {
  useDocumentMeta({ title: seo.graceSuspension.title, description: seo.home.description });

  return (
    <PolicyShell
      eyebrow="Legal · Clauses 12 & 14"
      title="Grace Period & Suspension Policy"
      intro="How renewals, the 3-day grace window, credential disabling, and IP quarantine work."
    >
      {[
        {
          title: 'No auto-renewal & advance reminders',
          body: 'Plans never auto-debit. QuantBridge emails reminders 7, 3, and 1 day before your plan expires.',
        },
        {
          title: '3-day grace period (Clause 12)',
          body: 'Once expired, proxy credentials stop working immediately. Your static IP stays reserved for 3 days so you can renew and keep the exact same IP; when renewed during grace, the new term starts on the payment date.',
        },
        {
          title: 'Post-grace release & quarantine',
          body: 'If not renewed within 3 days, the IP is released and placed in quarantine before being allocated again. Remember to remove expired IPs from your broker portal as needed.',
        },
        {
          title: 'Related policy pages',
          body: 'Review the full Master IP Address Leasing Agreement or Refunds Policy for complete details.',
        },
      ].map((block, idx) => (
        <article key={block.title} className="fx-card bg-white p-6">
          <h2 className="h4">{block.title}</h2>
          <p className="mt-2 body-sm">{block.body}</p>
          {idx === 3 ? (
            <div className="mt-3 flex gap-4 text-sm">
              <Link to={routes.terms} className="link-underline">Read Terms →</Link>
              <Link to={routes.refunds} className="link-underline">Read Refunds →</Link>
            </div>
          ) : null}
        </article>
      ))}
    </PolicyShell>
  );
}
