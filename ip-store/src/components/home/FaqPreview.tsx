import { faqs, helpSection } from '@/config/siteConfig';
import { Accordion } from '@/components/ui/Accordion';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 11: the eight homepage questions, then Help Bot & "See all questions →". */
export function FaqPreview() {
  const helpBot = useHelpBot();

  return (
    <section id="help" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-16 dark:border-white/10 sm:py-24">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <p className="eyebrow">{helpSection.eyebrow}</p>
            <h2 className="mt-3 h2">{helpSection.h2}</h2>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <SmartLink to={helpSection.allQuestionsLink.to} className="link-underline inline-flex text-[15px]">
                {helpSection.allQuestionsLink.label}
              </SmartLink>
              <button
                type="button"
                onClick={() => helpBot.open()}
                className="rounded-lg border border-emerald-600/30 bg-white px-3.5 py-1.5 text-sm font-semibold text-emerald-800 shadow-xs transition-colors hover:border-emerald-600 hover:bg-emerald-50 dark:border-emerald-400/35 dark:bg-[#0D1628] dark:text-emerald-300 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/15"
              >
                Ask Help Bot
              </button>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0">
            <Accordion
              className="border-slate-300/80 dark:border-white/10"
              items={faqs
                .filter((faq) => faq.onHomepage)
                .map((faq) => ({
                  id: faq.id,
                  question: faq.question,
                content: (
                  <div className="space-y-2">
                    {faq.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ),
              }))}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
