import { useState } from 'react';
import { comparePage, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { FlipCard3D, TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { CompareArchitectureVisual } from '@/components/ui/ContextDiagrams';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SlidingTabs } from '@/components/ui/SlidingTabs';

const stressScenarios = [
  {
    id: 'wifi',
    label: 'Home Wi-Fi drops',
    summary: 'Switch instantly to a mobile hotspot during market hours.',
    product: comparePage.table.rows[6].product,
    cloud: comparePage.table.rows[6].cloud,
    isp: comparePage.table.rows[6].isp,
  },
  {
    id: 'setup',
    label: 'Setup effort',
    summary: 'Time and server knowledge needed before your first live order.',
    product: comparePage.table.rows[3].product,
    cloud: comparePage.table.rows[3].cloud,
    isp: comparePage.table.rows[3].isp,
  },
  {
    id: 'cost',
    label: 'Monthly cost',
    summary: 'What each path costs per month on a regular billing cycle.',
    product: comparePage.table.rows[0].product,
    cloud: comparePage.table.rows[0].cloud,
    isp: comparePage.table.rows[0].isp,
  },
  {
    id: 'compliance',
    label: 'SEBI IP rule',
    summary: 'Whether the static IP stays dedicated to you and your broker.',
    product: comparePage.table.rows[8].product,
    cloud: comparePage.table.rows[8].cloud,
    isp: comparePage.table.rows[8].isp,
  },
];

/** /compare — interactive scenario comparator, honest 3-way table, and 3D flip involvement cards. */
export function ComparePage() {
  useDocumentMeta(seo.compare);
  const [activeStressId, setActiveStressId] = useState(stressScenarios[0].id);
  const [flippedOptions, setFlippedOptions] = useState<Record<string, boolean>>({});

  const activeStress = stressScenarios.find((s) => s.id === activeStressId) ?? stressScenarios[0];

  const toggleOptionFlip = (title: string, next?: boolean) => {
    setFlippedOptions((prev) => ({
      ...prev,
      [title]: next ?? !prev[title],
    }));
  };

  return (
    <>
      <div className="lg:fold-frame">
        <PageHeader
          compact
          eyebrow="Compare"
          title={comparePage.h1}
          intro={<p>{comparePage.intro}</p>}
          aside={
            <div className="surface-dark flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-white">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  3-Way Exit Snapshot
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  QuantBridge ₹150–350 · Cloud VM ₹700–1k+ · ISP router-locked
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                Hotspot Safe
              </span>
            </div>
          }
        />

        <section className="bg-fintech-mint overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-5">
          <Reveal className="shell">
            <CompareArchitectureVisual />
          </Reveal>
        </section>
      </div>

      <section className="bg-fintech-warm viewport-section border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <h2 className="h2">{comparePage.whichIsRight.title}</h2>
          </Reveal>
          <Reveal className="reveal-stagger mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {comparePage.whichIsRight.scenarios.map((scenario, index) => (
              <TiltCard key={scenario.title} maxTilt={3.2}>
                <article className="group fx-card h-full p-4 transition-[border-color,box-shadow] duration-150 hover:border-emerald-500/60 dark:hover:border-emerald-400/50 sm:p-5">
                  <span className="mb-2.5 grid h-7 w-7 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 font-mono text-xs font-semibold text-emerald-700 num transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="h4 transition-colors duration-150 group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                    {scenario.title}
                  </h3>
                  <p className="mt-1.5 body-sm">{scenario.body}</p>
                </article>
              </TiltCard>
            ))}
          </Reveal>

          {/* Interactive Scenario Stress-Test Bar */}
          <Reveal delay={80} className="mt-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-[#ECFDF5]/65 via-white to-[#EEF2FF]/65 p-4 shadow-card dark:border-white/10 dark:from-emerald-950/35 dark:via-[#171A2E] dark:to-indigo-950/35 sm:p-6">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <p className="eyebrow">Interactive check</p>
                <h3 className="h3 mt-0.5 text-ink dark:text-slate-100">Compare side by side by situation</h3>
              </div>
              <SlidingTabs
                ariaLabel="Pick comparison scenario"
                size="sm"
                value={activeStressId}
                onChange={setActiveStressId}
                options={stressScenarios.map((item) => ({
                  id: item.id,
                  label: item.label,
                }))}
              />
            </div>

            <div key={activeStress.id} className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3 fade-in">
              <TiltCard maxTilt={2.8} className="h-full">
                <div className="surface-dark h-full rounded-xl p-4 text-white">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    {comparePage.table.columns.product}
                  </p>
                  <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-white num">
                    {activeStress.product}
                  </p>
                </div>
              </TiltCard>
              <TiltCard maxTilt={2.5} className="h-full">
                <div className="fx-card h-full bg-white p-4 transition-colors duration-150 hover:border-slate-300 dark:bg-[#171A2E] dark:hover:border-white/25">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {comparePage.table.columns.cloud}
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200 num">
                    {activeStress.cloud}
                  </p>
                </div>
              </TiltCard>
              <TiltCard maxTilt={2.5} className="h-full">
                <div className="fx-card h-full bg-white p-4 transition-colors duration-150 hover:border-slate-300 dark:bg-[#171A2E] dark:hover:border-white/25">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {comparePage.table.columns.isp}
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200 num">
                    {activeStress.isp}
                  </p>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-indigo section-band border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <h2 className="h2">{comparePage.table.title}</h2>
          </Reveal>

          <Reveal delay={70} className="fx-card mt-7 max-w-full overflow-hidden">
            <ScrollableRail
              ariaLabel="Full comparison table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-2 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <table className="doc-table min-w-[900px]">
                <thead>
                  <tr>
                    <th scope="col" className="w-[190px]" />
                    <th scope="col" className="border-t-2 border-t-emerald-600 bg-emerald-50/50 text-emerald-800 dark:border-t-emerald-400 dark:bg-emerald-950/35 dark:text-emerald-300">
                      <span className="block font-display text-sm font-semibold normal-case tracking-normal text-emerald-800 dark:text-emerald-300">
                        {comparePage.table.columns.product}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium normal-case tracking-normal text-emerald-700 dark:text-emerald-400">
                        Dedicated
                      </span>
                    </th>
                    <th scope="col">
                      <span className="block font-display text-sm font-semibold normal-case tracking-normal text-ink dark:text-slate-100">
                        {comparePage.table.columns.cloud}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">
                        Self-managed
                      </span>
                    </th>
                    <th scope="col">
                      <span className="block font-display text-sm font-semibold normal-case tracking-normal text-ink dark:text-slate-100">
                        {comparePage.table.columns.isp}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">
                        Router dependent
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparePage.table.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="text-sm font-semibold text-slate-700 dark:text-slate-200 sm:text-[15px]">
                        {row.label}
                      </th>
                      <td className="bg-emerald-50/30 font-medium text-ink dark:bg-emerald-950/20 dark:text-slate-100 num">{row.product}</td>
                      <td className="num">{row.cloud}</td>
                      <td className="num">{row.isp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </Reveal>

          <p className="mt-6 w-full max-w-full rounded-xl border border-indigo-200 bg-[#EEF2FF]/90 px-4 py-3.5 text-base leading-relaxed text-indigo-950 dark:border-indigo-400/30 dark:bg-indigo-950/45 dark:text-indigo-200 sm:max-w-4xl">
            {comparePage.costNote}
          </p>
        </div>
      </section>

      <section className="bg-fintech-sky viewport-section border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <h2 className="h2">{comparePage.whatEachInvolves.title}</h2>
          </Reveal>
          <Reveal className="reveal-stagger mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {comparePage.whatEachInvolves.options.map((option, optIdx) => {
              const isFlipped = Boolean(flippedOptions[option.title]);
              const colKey = optIdx === 0 ? 'cloud' : optIdx === 1 ? 'isp' : 'product';
              return (
                <TiltCard key={option.title} maxTilt={3.2} className="h-full w-full min-w-0">
                  <FlipCard3D
                    flipped={isFlipped}
                    front={
                      <div className="fx-card flex h-full w-full min-w-0 flex-col justify-between bg-white p-4 dark:bg-[#171A2E] sm:p-5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="h4">{option.title}</h3>
                            <button
                              type="button"
                              onClick={() => toggleOptionFlip(option.title, true)}
                              className="min-h-[36px] whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                            >
                              Summary ↻
                            </button>
                          </div>
                          <ol className="mt-2.5 space-y-1.5">
                            {option.steps.map((step, index) => (
                              <li key={step} className="flex gap-2.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                                <span className="mt-[2px] grid h-5 w-5 shrink-0 place-items-center rounded bg-slate-100 font-mono text-[11px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300 num">
                                  {index + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    }
                    back={
                      <div className="surface-dark flex h-full w-full min-w-0 flex-col justify-between rounded-2xl p-4 text-white sm:p-5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-2.5">
                            <h3 className="h4 text-white">{option.title}</h3>
                            <button
                              type="button"
                              onClick={() => toggleOptionFlip(option.title, false)}
                              className="min-h-[36px] whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                            >
                              ← Steps
                            </button>
                          </div>
                          <dl className="mt-3 space-y-2 text-[13px]">
                            <div className="flex items-baseline justify-between gap-3">
                              <dt className="shrink-0 text-slate-400">Monthly cost</dt>
                              <dd className="text-right font-mono font-medium text-emerald-300 num">
                                {comparePage.table.rows[0][colKey]}
                              </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-3">
                              <dt className="shrink-0 text-slate-400">Setup effort</dt>
                              <dd className="text-right font-medium text-white">
                                {comparePage.table.rows[3][colKey]}
                              </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-3">
                              <dt className="shrink-0 text-slate-400">Home outage</dt>
                              <dd className="text-right text-slate-200">
                                {comparePage.table.rows[6][colKey]}
                              </dd>
                            </div>
                          </dl>
                        </div>
                        {optIdx === 2 ? (
                          <ButtonLink to={comparePage.cta.to} variant="accent" size="sm" full className="mt-3.5">
                            {comparePage.cta.label}
                          </ButtonLink>
                        ) : (
                          <p className="mt-3.5 border-t border-white/10 pt-2.5 text-xs text-slate-400">
                            {comparePage.table.rows[5][colKey]}
                          </p>
                        )}
                      </div>
                    }
                  />
                </TiltCard>
              );
            })}
          </Reveal>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-3.5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl footnote">
              {withPlaceholder.compareFootnote()}
            </p>
            <ButtonLink to={comparePage.cta.to} size="md" className="shrink-0 self-start sm:self-auto">
              {comparePage.cta.label}
            </ButtonLink>
          </div>
          <p className="mt-2 footnote">{comparePage.sourcesLine}</p>
        </div>
      </section>
    </>
  );
}
