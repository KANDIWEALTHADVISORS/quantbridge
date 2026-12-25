import { useMemo, useState } from 'react';
import { faqs, withPlaceholder, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/cn';

type TopicId =
  | 'all'
  | 'Getting started'
  | 'Safety and speed'
  | 'Changing things later'
  | 'Paying and renewing';

const helpTopics: {
  id: Exclude<TopicId, 'all'>;
  title: string;
  subtitle: string;
  iconBg: string;
  icon: JSX.Element;
}[] = [
  {
    id: 'Getting started',
    title: 'Getting started',
    subtitle: 'SEBI rules, home ISPs, brokers & speed',
    iconBg: 'border-emerald-200 bg-[#ECFDF5] text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="m9.5 12 1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'Safety and speed',
    title: 'Safety and speed',
    subtitle: 'Encrypted keys, Mumbai routing & outages',
    iconBg: 'border-indigo-200 bg-[#EEF2FF] text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="4" y="13" width="16" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="8" cy="7.5" r="1" fill="currentColor" />
        <circle cx="8" cy="16.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'Changing things later',
    title: 'Changing things later',
    subtitle: 'Multi-broker, switching, family & desks',
    iconBg: 'border-teal-200 bg-[#D1FAE5]/55 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="14" y="4" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="14" y="14" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 8h4M10 8c2 0 2 9 4 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'Paying and renewing',
    title: 'Paying and renewing',
    subtitle: 'Plans, discounts, grace, refunds, GST & PAN',
    iconBg: 'border-sky-200 bg-[#E0F2FE]/70 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7.5v5l3.2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/** /help — interactive topic filters, live FAQ search, smooth accordion, and dark CTA panel. */
export function HelpPage() {
  useDocumentMeta({ title: seo.help.title, description: seo.home.description });
  const helpBot = useHelpBot();
  const [activeTopic, setActiveTopic] = useState<TopicId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFaqId, setSelectedFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const byTopic =
      activeTopic === 'all' ? faqs : faqs.filter((f) => f.category === activeTopic);
    if (!q) return byTopic;
    return byTopic.filter(
      (faq) =>
        faq.question.toLowerCase().includes(q) ||
        faq.answer.some((line) => line.toLowerCase().includes(q)),
    );
  }, [activeTopic, searchQuery]);

  const handleSelectTopic = (topicId: TopicId) => {
    setActiveTopic(topicId);
    if (topicId === 'all') {
      setSelectedFaqId(faqs[0]?.id ?? null);
    } else {
      const firstInCategory = faqs.find((f) => f.category === topicId);
      setSelectedFaqId(firstInCategory?.id ?? null);
    }
  };

  return (
    <>
      <div className="lg:fold-frame">
        <PageHeader
          compact
          eyebrow="Help"
          title="Questions before you start"
          intro={<p>{withPlaceholder.supportHours()}</p>}
        />

        {/* Visual topic filter cards + instant FAQ keyword search */}
        <section className="bg-fintech-mint border-b border-slate-200 py-5 dark:border-white/10 sm:py-6">
          <div className="shell">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Browse by topic</p>
                <h2 className="mt-0.5 font-display text-lg font-semibold text-ink dark:text-slate-100">
                  Pick a topic or search questions directly
                </h2>
              </div>
              {(activeTopic !== 'all' || searchQuery.trim().length > 0) ? (
                <button
                  type="button"
                  onClick={() => {
                    handleSelectTopic('all');
                    setSearchQuery('');
                  }}
                  className="min-h-[36px] whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#171A2E] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                >
                  Show all {faqs.length} questions
                </button>
              ) : null}
            </div>

            <Reveal className="reveal-stagger mt-4 grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {helpTopics.map((topic) => {
                const selected = activeTopic === topic.id;
                const topicCount = faqs.filter((f) => f.category === topic.id).length;
                return (
                  <TiltCard key={topic.id} maxTilt={3} className="h-full">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectTopic(selected ? 'all' : topic.id)}
                      className={cn(
                        'group fx-card flex h-full w-full flex-col justify-between p-4 text-left transition-[border-color,background-color,box-shadow] duration-150 ease-out sm:p-5',
                        selected
                          ? 'border-emerald-600 bg-white ring-2 ring-emerald-500 dark:border-emerald-400 dark:bg-[#192038] dark:ring-emerald-400/70'
                          : 'hover:border-emerald-500/70 hover:bg-emerald-50/50 hover:shadow-md dark:hover:border-emerald-400/65 dark:hover:bg-[#1C233D]',
                      )}
                    >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ease-smooth',
                            selected
                              ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                              : cn(topic.iconBg, 'group-hover:border-emerald-500 group-hover:bg-emerald-600 group-hover:text-white dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950'),
                          )}
                        >
                          {topic.icon}
                        </span>
                        <span
                          className={cn(
                            'font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors',
                            selected
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-400 group-hover:text-emerald-700 dark:text-slate-500 dark:group-hover:text-emerald-300',
                          )}
                        >
                          {selected ? 'Active' : 'Topic'}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-emerald-950 dark:text-slate-100 dark:group-hover:text-white">
                        {topic.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {topic.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                      <span className="font-mono font-medium text-slate-500 num dark:text-slate-400">
                        {topicCount} questions
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'font-medium transition-transform duration-200 ease-smooth group-hover:translate-x-1',
                          selected
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-400 group-hover:text-emerald-700 dark:text-slate-500 dark:group-hover:text-emerald-400',
                        )}
                      >
                        {selected ? 'Selected ✓' : 'Filter →'}
                      </span>
                      </div>
                    </button>
                  </TiltCard>
                );
              })}
            </Reveal>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <label htmlFor="help-search" className="sr-only">
                  Search help questions
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                      <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                  <input
                    id="help-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search e.g. GST, grace period, IPv6, family, refund…"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-[14.5px] text-ink shadow-xs placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-[#171A2E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <p
                  aria-live="polite"
                  className="rounded-lg border border-slate-200/90 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-700 num dark:border-white/10 dark:bg-[#171A2E] dark:text-slate-300"
                >
                  Showing {filteredFaqs.length} of {faqs.length} questions
                </p>
                {(activeTopic !== 'all' || searchQuery.trim().length > 0) ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectTopic('all');
                      setSearchQuery('');
                    }}
                    className="min-h-[36px] whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#171A2E] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-white/5"
                  >
                    Clear filters
                  </button>
                ) : null}
              </div>
            </div>

            {/* Instant Help Bot & FAQ Jump Bar */}
            <div className="surface-dark mt-3.5 flex flex-col justify-between gap-3 rounded-xl px-4 py-3 text-white sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  Instant guidance
                </p>
                <p className="mt-0.5 text-xs text-slate-200 sm:text-[13px]">
                  Ask our automated Help Bot for quick rule checks or browse all {faqs.length} answers right below.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => helpBot.open()}
                  className="inline-flex min-h-[36px] items-center justify-center rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  Ask Help Bot
                </button>
                <a
                  href="#faq-list"
                  className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
                >
                  Browse FAQs ↓
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section id="faq-list" className="bg-fintech-indigo section-band scroll-mt-[calc(var(--navbar-height)+0.5rem)]">
        <div className="shell grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-10">
          <div className="min-w-0 space-y-4">
            <SlidingTabs<TopicId>
              ariaLabel="Filter FAQ list by topic"
              value={activeTopic}
              onChange={handleSelectTopic}
              options={[
                { id: 'all', label: `All (${faqs.length})` },
                { id: 'Getting started', label: 'Getting started' },
                { id: 'Safety and speed', label: 'Safety & speed' },
                { id: 'Changing things later', label: 'Changing later' },
                { id: 'Paying and renewing', label: 'Paying & renewing' },
              ]}
            />
            <div key={`${activeTopic}-${searchQuery}-${selectedFaqId ?? ''}`} className="pop-in min-w-0">
              {filteredFaqs.length > 0 ? (
              <div className="doc-sheet px-5 py-1 sm:px-7">
                <Accordion
                  defaultOpenId={selectedFaqId ?? filteredFaqs[0]?.id ?? null}
                  className="border-y-0"
                  items={filteredFaqs.map((faq) => ({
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
              </div>
            ) : (
              <div className="doc-sheet p-6 text-center sm:p-8">
                <p className="font-display text-base font-semibold text-ink dark:text-slate-100">
                  No matching questions found
                </p>
                <p className="mt-1.5 body-sm">
                  Try clearing your search filter to see all {faqs.length} frequently asked questions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleSelectTopic('all');
                  }}
                  className="mt-4 min-h-[36px] rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Reset search
                </button>
              </div>
            )}
            </div>
          </div>

          <TiltCard maxTilt={3.2} float className="lg:sticky lg:top-[calc(var(--navbar-height)+1rem)]">
            <aside className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
              <div
                aria-hidden="true"
                className="ambient-glow drift-aura -right-8 -top-8 h-36 w-36 bg-emerald-400/25"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                Ready in minutes
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-white">Ready to start?</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Pay, and your IP and login details appear on screen straight away.
              </p>
              <ButtonLink to="/get-ip" variant="accent" full className="mt-5">
                Get your static IP
              </ButtonLink>
              <button
                type="button"
                onClick={() => helpBot.open()}
                className="mt-2.5 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
              >
                Ask Help Bot
              </button>
            </aside>
          </TiltCard>
        </div>
      </section>
    </>
  );
}
