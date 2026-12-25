import { howItWorks, withPlaceholder } from '@/config/siteConfig';
import { DeveloperTab } from '@/components/ui/CodeBlock';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** Section 7: open connected step track with oversized numerals, dark routing console, developer tab, and support hours. */
export function HowItWorks() {
  const helpBot = useHelpBot();

  return (
    <section
      id="how-it-works"
      className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-3.5 dark:border-white/10 sm:py-4 lg:flex lg:min-h-[calc(100svh-68px)] lg:flex-col lg:justify-center"
    >
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 className="mt-0.5 font-display text-[clamp(1.35rem,1.05rem+1.25vw,2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-slate-50">
            {howItWorks.h2}
          </h2>
        </Reveal>

        {/* Open horizontal step track with oversized numerals & connecting hairline rail */}
        <ScrollableRail
          className="mt-2 pb-0.5 sm:overflow-visible"
          ariaLabel="How it works steps"
          hint="Swipe steps"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 right-4 top-[13px] hidden h-px bg-gradient-to-r from-emerald-600/45 via-slate-300 to-emerald-600/45 dark:via-white/20 lg:block"
            />
            <Reveal
              as="ol"
              className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 lg:gap-4"
            >
              {howItWorks.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group relative w-[82%] max-w-[295px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <div className="relative flex items-center justify-between gap-2.5">
                    <span className="relative z-10 inline-flex h-6 items-center rounded-full border border-emerald-600/30 bg-white px-2.5 font-mono text-[10.5px] font-bold text-emerald-800 shadow-xs transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/35 dark:bg-[#171A2E] dark:text-emerald-300 dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950 num">
                      Step {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-xl font-bold leading-none tracking-[-0.04em] text-emerald-950/15 transition-colors duration-300 ease-smooth group-hover:text-emerald-700/35 dark:text-emerald-300/15 dark:group-hover:text-emerald-400/40 num"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-[14.5px] font-bold text-ink dark:text-slate-100">{step.title}</h3>
                  <p className="mt-0.5 text-[12px] leading-snug text-slate-600 dark:text-slate-300">{step.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </ScrollableRail>

        {/* Deep Obsidian-Emerald live routing anchor */}
        <Reveal delay={60}>
          <RoutingDiagram className="mt-2" variant="dark" />
        </Reveal>

        <Reveal delay={90}>
          <DeveloperTab
            label={howItWorks.developerTab.label}
            caption={howItWorks.developerTab.caption}
            code={howItWorks.developerTab.code}
            copyLabel={howItWorks.developerTab.copyLabel}
            copiedLabel={howItWorks.developerTab.copiedLabel}
          />
        </Reveal>

        <Reveal
          delay={110}
          className="mt-2 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-200/85 bg-white/80 px-3.5 py-2 text-xs dark:border-white/10 dark:bg-[#171A2E]/80 sm:text-[12.5px]"
        >
          <span className="text-slate-600 dark:text-slate-300">{withPlaceholder.supportHours()}</span>
          <button
            type="button"
            onClick={() => helpBot.open()}
            className="link-underline shrink-0 font-semibold"
          >
            Open Help Bot →
          </button>
        </Reveal>
      </div>
    </section>
  );
}
