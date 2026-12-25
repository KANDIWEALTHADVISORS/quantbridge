import { useState } from 'react';
import { comparePreview, withPlaceholder } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';
import { TiltCard } from '@/components/ui/Card3D';

type CompareView = 'table' | 'cards';

/** Section 9: side-by-side preview of the three options with interactive visual mode toggle. */
export function ComparePreview() {
  const [view, setView] = useState<CompareView>('table');

  return (
    <section id="compare" className="bg-fintech-mint viewport-section scroll-mt-[calc(var(--navbar-height)+0.5rem)] border-b border-slate-200/80 dark:border-white/10">
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-2.5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{comparePreview.eyebrow}</p>
            <h2 className="mt-1 h2">{comparePreview.h2}</h2>
            <p className="mt-0.5 body">{comparePreview.sub}</p>
          </div>

          <SlidingTabs
            ariaLabel="Comparison view mode"
            value={view}
            onChange={setView}
            options={[
              { id: 'table', label: 'Side-by-side table' },
              { id: 'cards', label: 'Visual spotlight' },
            ]}
          />
        </Reveal>

        {view === 'table' ? (
          <div
            key="compare-table"
            className="fade-in mt-3 max-w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#171A2E] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]"
          >
            <ScrollableRail
              ariaLabel="Compare options table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <table className="compare-table w-full min-w-[720px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-slate-50/90 dark:bg-white/[0.03]">
                    <th scope="col" className="w-[180px] px-3.5 py-2" />
                    <th
                      scope="col"
                      className="border-l border-t-2 border-l-slate-200 border-t-emerald-600 bg-emerald-50/40 px-3.5 py-2 dark:border-l-white/10 dark:border-t-emerald-400 dark:bg-emerald-950/35"
                    >
                      <span className="block font-display text-[14px] font-semibold text-emerald-800 dark:text-emerald-300">
                        {comparePreview.columns.product}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        Dedicated
                      </span>
                    </th>
                    <th scope="col" className="border-l border-slate-200 px-3.5 py-2 dark:border-white/10">
                      <span className="block font-display text-[14px] font-semibold text-ink dark:text-slate-100">
                        {comparePreview.columns.cloud}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Self-managed
                      </span>
                    </th>
                    <th scope="col" className="border-l border-slate-200 px-3.5 py-2 dark:border-white/10">
                      <span className="block font-display text-[14px] font-semibold text-ink dark:text-slate-100">
                        {comparePreview.columns.isp}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Router dependent
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparePreview.rows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-t border-slate-200 transition-colors duration-150 ease-smooth hover:bg-slate-50/70 dark:border-white/10 dark:hover:bg-white/[0.03]"
                    >
                      <th
                        scope="row"
                        className="bg-slate-50/40 px-3.5 py-2 align-top font-display text-[13px] font-semibold text-slate-700 dark:bg-white/[0.02] dark:text-slate-200"
                      >
                        {row.label}
                      </th>
                      <td className="border-l border-slate-200 bg-emerald-50/25 px-3.5 py-2 align-top font-medium text-ink dark:border-white/10 dark:bg-emerald-950/20 dark:text-slate-100 num">
                        {row.product}
                      </td>
                      <td className="border-l border-slate-200 px-3.5 py-2 align-top text-slate-600 dark:border-white/10 dark:text-slate-300 num">
                        {row.cloud}
                      </td>
                      <td className="border-l border-slate-200 px-3.5 py-2 align-top text-slate-600 dark:border-white/10 dark:text-slate-300 num">
                        {row.isp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </div>
        ) : (
          <div key="compare-cards" className="pop-in mt-5 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            <TiltCard maxTilt={2.5} tone="dark" className="h-full">
              <article className="surface-dark flex h-full flex-col justify-between rounded-2xl p-5 text-white">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="font-display text-[15px] font-semibold text-white">
                      {comparePreview.columns.product}
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-400">Dedicated</span>
                  </div>
                  <dl className="mt-3 space-y-2.5 text-[13px]">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-white num">{row.product}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-4 border-t border-white/10 pt-2.5 font-mono text-xs text-emerald-300">
                  Ready in minutes · Works on hotspot
                </p>
              </article>
            </TiltCard>

            <TiltCard maxTilt={2.5} className="h-full">
              <article className="fx-card flex h-full flex-col justify-between bg-white p-5 dark:bg-[#171A2E]">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-white/10">
                    <span className="font-display text-[15px] font-semibold text-ink dark:text-slate-100">
                      {comparePreview.columns.cloud}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">Self-managed</span>
                  </div>
                  <dl className="mt-3 space-y-2.5 text-[13px]">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 text-slate-700 dark:text-slate-200 num">{row.cloud}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-2.5 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                  Requires server setup &amp; upkeep
                </p>
              </article>
            </TiltCard>

            <TiltCard maxTilt={2.5} className="h-full">
              <article className="fx-card flex h-full flex-col justify-between bg-white p-5 dark:bg-[#171A2E]">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-white/10">
                    <span className="font-display text-[15px] font-semibold text-ink dark:text-slate-100">
                      {comparePreview.columns.isp}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">Router dependent</span>
                  </div>
                  <dl className="mt-3 space-y-2.5 text-[13px]">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 text-slate-700 dark:text-slate-200 num">{row.isp}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-2.5 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                  Tied to one router / broadband line
                </p>
              </article>
            </TiltCard>
          </div>
        )}

        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl body-sm">{comparePreview.guidance}</p>
          <ButtonLink to={comparePreview.cta.to} size="md" className="shrink-0 self-start sm:self-auto">
            {comparePreview.cta.label}
          </ButtonLink>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 pt-2.5 dark:border-white/10">
          <p className="footnote">{withPlaceholder.priceFootnote()}</p>
          <SmartLink to={comparePreview.link.to} className="link-underline text-[13.5px]">
            {comparePreview.link.label}
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
