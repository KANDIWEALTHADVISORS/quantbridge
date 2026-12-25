import { useMemo, useState } from 'react';
import { faqs, helpSection } from '@/config/siteConfig';
import { Accordion } from '@/components/ui/Accordion';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';

type HomeFaqFilter = 'all' | (typeof faqs)[number]['category'];

/** Section 11: the eight homepage questions with quick topic filter, Help Bot & "See all questions →". */
export function FaqPreview() {
  const helpBot = useHelpBot();
  const [topic, setTopic] = useState<HomeFaqFilter>('all');

  const homepageFaqs = useMemo(() => {
    const base = faqs.filter((faq) => faq.onHomepage);
    return topic === 'all' ? base : base.filter((faq) => faq.category === topic);
  }, [topic]);

  return (
    <section id="help" className="bg-fintech-indigo viewport-section scroll-mt-[calc(var(--navbar-height)+0.5rem)] border-b border-slate-200/80 dark:border-white/10">
      <div className="shell">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-14">
          <Reveal className="min-w-0">
            <p className="eyebrow">{helpSection.eyebrow}</p>
            <h2 className="mt-2.5 h2">{helpSection.h2}</h2>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <SmartLink to={helpSection.allQuestionsLink.to} className="link-underline inline-flex text-[15px]">
                {helpSection.allQuestionsLink.label}
              </SmartLink>
              <button
                type="button"
                onClick={() => helpBot.open()}
                className="min-h-[36px] whitespace-nowrap rounded-lg border border-emerald-600/30 bg-white px-3.5 py-1.5 text-sm font-semibold text-emerald-800 shadow-xs transition-colors hover:border-emerald-600 hover:bg-emerald-50 dark:border-emerald-400/35 dark:bg-[#171A2E] dark:text-emerald-300 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/15"
              >
                Ask Help Bot
              </button>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0 space-y-4">
            <SlidingTabs<HomeFaqFilter>
              ariaLabel="Filter homepage questions by topic"
              value={topic}
              onChange={setTopic}
              options={[
                { id: 'all', label: 'All questions' },
                { id: 'Getting started', label: 'Getting started' },
                { id: 'Safety and speed', label: 'Safety & speed' },
                { id: 'Changing things later', label: 'Changing later' },
                { id: 'Paying and renewing', label: 'Paying & renewing' },
              ]}
            />
            <Accordion
              key={topic}
              className="border-slate-300/80 dark:border-white/10 fade-in"
              items={homepageFaqs.map((faq) => ({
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
