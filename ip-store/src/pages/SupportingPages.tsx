import { useState } from 'react';
import {
  brand,
  operationalCopy,
  postClickCopy,
  reliabilityPage,
  routes,
  seo,
  withPlaceholder,
} from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/cn';

export function CheckMyIpPage() {
  useDocumentMeta({ title: seo.checkMyIp.title, description: seo.home.description });
  const [simulatedIp, setSimulatedIp] = useState<'49.36.x.x (Home Wi-Fi)' | '103.x.x.x (QuantBridge Static IP)'>(
    '49.36.x.x (Home Wi-Fi)',
  );
  const isStatic = simulatedIp.startsWith('103.');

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
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <Reveal className="fx-card p-6 sm:p-7">
            <p className="eyebrow">Step 1 · Command check</p>
            <h2 className="mt-2 h3">Test from terminal or Python</h2>
            <p className="mt-2.5 body-sm">
              Run this command with the credentials shown on your QuantBridge dashboard to confirm traffic exits through your
              dedicated static IP:
            </p>
            <div className="mt-4 rounded-xl bg-slate-900 p-4 font-mono text-xs text-emerald-300 dark:border dark:border-white/10 dark:bg-[#050810]">
              curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org
            </div>
            <p className="mt-3 small">
              Expected output: <span className="font-mono font-semibold text-ink dark:text-slate-100">103.x.x.x</span> (or{' '}
              <span className="font-mono font-semibold text-ink dark:text-slate-100">2001:db8::x</span> for IPv6).
            </p>
          </Reveal>

          <Reveal delay={80} className="surface-dark rounded-2xl p-6 text-white sm:p-7">
            <p className="eyebrow text-emerald-400">Interactive comparison</p>
            <h2 className="mt-2 h3 text-white">Direct internet vs QuantBridge proxy</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(['49.36.x.x (Home Wi-Fi)', '103.x.x.x (QuantBridge Static IP)'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSimulatedIp(option)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors',
                    simulatedIp === option
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-white/10 bg-[#050810] p-4 font-mono text-xs">
              <p className="text-slate-400">Detected exit IP</p>
              <p className={cn('mt-1 text-base font-semibold', isStatic ? 'text-emerald-300' : 'text-amber-300')}>
                {simulatedIp}
              </p>
              <p className="mt-2 text-slate-300">
                {isStatic
                  ? 'Matches your broker whitelist across Wi-Fi, hotspot, or VPS changes ✓'
                  : 'Rotates on router restart or tower switch — broker API may reject orders'}
              </p>
            </div>
            <ButtonLink to={routes.dashboard} variant="accent" size="md" className="mt-5">
              Open dashboard to copy credentials
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function Ipv6GuidePage() {
  useDocumentMeta({ title: seo.ipv6Guide.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="IPv6 guide"
        title="IPv6 (₹150/month) vs IPv4 (₹350/month)"
        intro={
          <p>
            IPv6 costs ₹150/month + GST instead of ₹350/month + GST, but only use it if your broker explicitly supports
            whitelisting IPv6 addresses.
          </p>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 md:grid-cols-2">
          <article className="fx-card p-6">
            <span className="eyebrow">When to pick IPv6</span>
            <h2 className="mt-2 h3">Zerodha &amp; IPv6-ready brokers</h2>
            <p className="mt-2.5 body-sm">
              Zerodha accepts both IPv4 and IPv6 static IPs (2001:db8::x). If you trade on Zerodha and want the lowest
              monthly rate, IPv6 works out of the box.
            </p>
            <ButtonLink to={`${routes.getIp}/ipv6`} size="md" className="mt-5">
              Get IPv6 (₹150/mo + GST)
            </ButtonLink>
          </article>

          <article className="fx-card p-6">
            <span className="eyebrow text-slate-600 dark:text-slate-400">When to pick IPv4</span>
            <h2 className="mt-2 h3">All listed brokers</h2>
            <p className="mt-2.5 body-sm">
              If your broker only accepts IPv4 whitelisting or you aren&apos;t sure yet, choose IPv4 (103.x.x.x). Note that
              IPv4 traffic never falls back to IPv6.
            </p>
            <ButtonLink to={`${routes.getIp}/ipv4`} variant="outline" size="md" className="mt-5">
              Get IPv4 (₹350/mo + GST)
            </ButtonLink>
          </article>
        </div>
      </section>
    </>
  );
}

export function BusinessAccountsPage() {
  useDocumentMeta({ title: seo.businessAccounts.title, description: seo.home.description });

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
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Optional GSTIN on every order',
              body: 'Enter your company name and 15-digit GSTIN in checkout to claim 18% GST input tax credit.',
            },
            {
              title: 'PAN rule above ₹2,00,000',
              body: 'Single invoices over ₹2,00,000 (including GST) require your 10-character PAN before payment.',
            },
            {
              title: 'Bulk renewals & multi-broker',
              body: 'Renew multiple static IPs together in your dashboard. Extra brokers are ₹50/month, prorated.',
            },
          ].map((item) => (
            <article key={item.title} className="fx-card p-6">
              <h2 className="h4">{item.title}</h2>
              <p className="mt-2 body-sm">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="shell mt-8">
          <ButtonLink to={`${routes.getIp}?business=1`} size="lg">
            Start a desk order
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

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
          <div className="fx-card p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Data plane · Mumbai
            </span>
            <h2 className="mt-3 h3">Current status</h2>
            <p className="mt-2 body-sm">{operationalCopy.dataCentreAndCity}</p>
            <p className="mt-2 body-sm">{reliabilityPage.reliability.whereWeRun.uptimeNote}</p>
          </div>

          <div className="fx-card p-6">
            <h2 className="h3">Renewal &amp; expiry email schedule</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {postClickCopy.expirySubjects.map((item) => (
                <li
                  key={item.when}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0B1324]"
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

export function AboutPage() {
  useDocumentMeta({ title: seo.about.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="About QuantBridge"
        intro={<p>{brand.brandLine}</p>}
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell max-w-4xl space-y-5">
          <div className="fx-card p-6">
            <h2 className="h3">Operated by K&amp;I Wealth Tech Private Limited</h2>
            <p className="mt-2.5 body-sm">
              QuantBridge provides dedicated static IPv4 and IPv6 HTTP/HTTPS proxy infrastructure hosted in Mumbai so retail
              and desk algorithmic traders can meet broker IP whitelisting rules without running their own servers.
            </p>
            <p className="mt-2.5 body-sm">
              We are not affiliated with SEBI, NSE, BSE, or any broker, and we do not provide trading advice or order
              execution software.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={routes.sebiRule} variant="outline">
              Read SEBI rules summary →
            </ButtonLink>
            <ButtonLink to={routes.terms} variant="outline">
              Master IP Leasing Agreement →
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  useDocumentMeta({ title: seo.contact.title, description: seo.home.description });
  const helpBot = useHelpBot();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Support & Help Bot"
        intro={<p>{withPlaceholder.supportHours()}</p>}
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell grid gap-6 md:grid-cols-2">
          <div className="fx-card p-6">
            <h2 className="h3">QuantBridge Help Bot</h2>
            <p className="mt-2 body-sm">
              Get immediate answers on setup, brokers, pricing, and renewals, or raise a support query directly.
            </p>
            <Button type="button" size="lg" className="mt-5" onClick={() => helpBot.open()}>
              Open Help Bot
            </Button>
          </div>

          <div className="fx-card p-6">
            <h2 className="h3">Company &amp; billing details</h2>
            <dl className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <dt className="font-semibold text-ink dark:text-slate-100">Legal entity</dt>
                <dd>K&amp;I Wealth Tech Private Limited</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink dark:text-slate-100">Support email &amp; hours</dt>
                <dd>{operationalCopy.supportEmail} ({operationalCopy.supportHoursWindow})</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink dark:text-slate-100">GSTIN</dt>
                <dd>[GSTIN]</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink dark:text-slate-100">Registered address</dt>
                <dd>[Registered address]</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

export function ReferralPage() {
  useDocumentMeta({ title: seo.referral.title, description: seo.home.description });
  const [showEmpty, setShowEmpty] = useState(false);

  const referralCode = 'QB-[code]';
  const referralLink = `https://quantbridge.in/login?ref=${referralCode}`;

  return (
    <>
      <PageHeader
        eyebrow="Referral"
        title="Share QuantBridge with friends who trade via broker APIs"
        intro={
          <p>
            Your referral link: <span className="font-mono font-semibold text-ink dark:text-slate-100">[link]</span> · Code:{' '}
            <span className="font-mono font-semibold text-ink dark:text-slate-100">[code]</span>. Share it with friends who trade through a
            broker API. They need to sign up straight from this link.
          </p>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-16">
        <div className="shell max-w-3xl space-y-6">
          <div className="fx-card p-6">
            <p className="eyebrow">Your referral link</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-[#0B1324]">
              <div className="min-w-0">
                <p className="truncate font-mono text-sm font-medium text-ink dark:text-slate-100">{referralLink}</p>
                <p className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">Code: {referralCode}</p>
              </div>
              <CopyButton value={referralLink} label="Copy link" copiedLabel="Copied" />
            </div>
            <p className="mt-3 body-sm">
              Share it with friends who trade through a broker API. They need to sign up straight from this link.
            </p>
          </div>

          <div className="fx-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="h4">Activity log</h2>
              <button
                type="button"
                onClick={() => setShowEmpty((v) => !v)}
                className="text-xs font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-400"
              >
                {showEmpty ? 'Show sample activity' : 'Preview empty state'}
              </button>
            </div>

            {showEmpty ? (
              <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-300">
                No referrals yet. Share your link with friends who trade through a broker API.
              </p>
            ) : (
              <div className="mt-4 space-y-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-[#0B1324]">
                  <span className="font-semibold text-ink dark:text-slate-100">[Ra••• K.]</span>
                  <span>Signed up [date]</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">Bought an IP ✓</span>
                </div>
              </div>
            )}
          </div>
          <SmartLink to={routes.dashboard} className="link-underline inline-flex text-sm">
            Back to your dashboard →
          </SmartLink>
        </div>
      </section>
    </>
  );
}