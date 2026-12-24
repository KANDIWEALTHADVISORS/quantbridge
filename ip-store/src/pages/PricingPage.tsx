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
      <PageHeader
        compact
        eyebrow={pricingCopy.eyebrow}
        title={pricingCopy.h2}
        intro={
          <p>
            {pricingCopy.sub} Flip either plan card for a GST &amp; broker-slot breakdown, or build your exact multi-IP quote below.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float sheen tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl border border-white/10 p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                  Flat rate card
                </span>
                <span className="font-mono text-[11px] text-slate-400">Mumbai DC · Excl. {pricingConfig.gstPercent}% GST</span>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                <div>
                  <dt className="text-[11px] text-slate-400">IPv4 Static</dt>
                  <dd className="mt-0.5 font-mono text-base font-bold text-white num">
                    {formatInr(350)}<span className="text-[11px] font-normal text-slate-400">/mo</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-slate-400">IPv6 Static</dt>
                  <dd className="mt-0.5 font-mono text-base font-bold text-emerald-400 num">
                    {formatInr(150)}<span className="text-[11px] font-normal text-slate-400">/mo</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-slate-400">Extra broker</dt>
                  <dd className="mt-0.5 font-mono text-base font-bold text-white num">
                    +{formatInr(pricingConfig.extraBrokerMonthlyInr)}<span className="text-[11px] font-normal text-slate-400">/mo</span>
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
      <ComparePreview />
    </>
  );
}
