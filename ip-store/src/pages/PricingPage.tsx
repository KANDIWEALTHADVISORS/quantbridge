import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { PricingSection } from '@/components/home/PricingSection';
import { ComparePreview } from '@/components/home/ComparePreview';
import { TiltCard } from '@/components/ui/Card3D';
import { formatInr } from '@/lib/pricing';
import { pricingConfig, terms } from '@/config/pricing';
import { pricingCopy, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { TermMonths } from '@/types';

/** /pricing and /pricing/:term — compact dark rate-summary header + single-view plan stage + ComparePreview + Figma-aligned Order Estimator. */
export function PricingPage() {
  useDocumentMeta({ title: seo.pricing.title, description: seo.home.description });
  const { term } = useParams();
  const navigate = useNavigate();

  const parsed = Number(term);
  const months = (terms.some((t) => t.months === parsed) ? parsed : 1) as TermMonths;

  return (
    <>
      <div className="lg:fold-frame">
        <PageHeader
          compact
          eyebrow={pricingCopy.eyebrow}
          title={pricingCopy.h2}
          intro={
            <div className="space-y-0.5 text-[12.5px] leading-snug">
              <p>{pricingCopy.sub}</p>
              <p className="text-slate-600 dark:text-slate-300">
                {pricingCopy.moreBrokers} · Pay by UPI, card or net banking ({pricingConfig.gstPercent}% GST invoice)
              </p>
            </div>
          }
          aside={
            <TiltCard maxTilt={3.2} float sheen tone="dark">
              <div className="surface-dark relative overflow-hidden rounded-2xl border border-white/10 p-3 text-white sm:p-3.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                />
                <div className="flex items-center justify-between gap-2 pb-1">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                    At a glance
                  </span>
                  <span className="font-mono text-[10.5px] text-slate-400">INR · Transparent rates</span>
                </div>
                <dl className="divide-y divide-white/10 text-[12px]">
                  <div className="flex items-baseline justify-between gap-3 py-0.5">
                    <dt className="shrink-0 text-slate-300">IPv4 static IP</dt>
                    <dd className="whitespace-nowrap text-right font-mono font-semibold text-white num">
                      {formatInr(350)}/mo + GST
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-0.5">
                    <dt className="shrink-0 text-slate-300">IPv6 static IP</dt>
                    <dd className="whitespace-nowrap text-right font-mono font-semibold text-emerald-400 num">
                      {formatInr(150)}/mo + GST
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-0.5">
                    <dt className="shrink-0 text-slate-300">Extra / switch broker</dt>
                    <dd className="text-right font-mono text-[11px] font-semibold text-white num">
                      {formatInr(pricingConfig.extraBrokerMonthlyInr)}/mo extra · {formatInr(pricingConfig.extraBrokerMonthlyInr)}/mo switch
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 pt-0.5">
                    <dt className="shrink-0 text-slate-300">Tax</dt>
                    <dd className="whitespace-nowrap text-right font-mono font-medium text-white num">
                      {pricingConfig.gstPercent}% GST invoice
                    </dd>
                  </div>
                </dl>
              </div>
            </TiltCard>
          }
        />

        <PricingSection
          showHeading={false}
          months={months}
          onMonthsChange={(next) => navigate(`/pricing/${next}`, { replace: true })}
        />
      </div>
      <ComparePreview />
    </>
  );
}
