import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { faqs, helpBotCopy, operationalCopy, routes } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/cn';

interface HelpBotContextValue {
  isOpen: boolean;
  open: (initialQuery?: string) => void;
  close: () => void;
}

const HelpBotContext = createContext<HelpBotContextValue | null>(null);

export function useHelpBot() {
  const ctx = useContext(HelpBotContext);
  if (!ctx) {
    return {
      isOpen: false,
      open: () => { },
      close: () => { },
    };
  }
  return ctx;
}

const quickPrompts = [
  'Do I really need a static IP?',
  'How much will I pay?',
  'Can I use one IP with more than one broker?',
  'What if I forget to renew on time?',
  'What happens if my home internet or power goes out?',
];

function matchFaq(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;
  const words = normalized.split(/\s+/).filter((w) => w.length >= 3);
  let best = null as (typeof faqs)[number] | null;
  let bestScore = 0;

  for (const faq of faqs) {
    const haystack = `${faq.question} ${faq.answer.join(' ')}`.toLowerCase();
    let score = 0;
    if (haystack.includes(normalized)) score += 5;
    for (const word of words) {
      if (haystack.includes(word)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }
  return bestScore > 0 ? best : null;
}

export function HelpBotProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [stage, setStage] = useState<'questions' | 'answer' | 'fallback' | 'raised'>('questions');
  const [email, setEmail] = useState('');
  const [ticketId, setTicketId] = useState('');

  const open = useCallback((initialQuery?: string) => {
    setIsOpen(true);
    if (initialQuery) {
      setSelectedQuestion(initialQuery);
      setStage(matchFaq(initialQuery) ? 'answer' : 'fallback');
    } else {
      setStage('questions');
      setSelectedQuestion(null);
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const matched = selectedQuestion ? matchFaq(selectedQuestion) : null;

  const submitQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setSelectedQuestion(trimmed);
    setInput('');
    setStage(matchFaq(trimmed) ? 'answer' : 'fallback');
  };

  const raiseQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `#QB-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(id);
    setStage('raised');
  };

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <HelpBotContext.Provider value={value}>
      {children}
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-ink/40 p-4 backdrop-blur-[2px] dark:bg-black/65 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="QuantBridge Help Bot"
          onClick={close}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-slide-panel flex max-h-[90svh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift dark:border-white/15 dark:bg-[#171A2E]"
          >
            <div className="surface-dark flex items-center justify-between gap-3 px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/20 text-emerald-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17H6.5A2.5 2.5 0 0 1 4 14.5v-8Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">QuantBridge Help Bot</p>
                  <p className="text-[11px] text-slate-300">Available {operationalCopy.supportHoursWindow}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close help bot"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 text-sm">
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 text-slate-800 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-slate-100">
                {helpBotCopy.greeting}
              </div>

              {stage === 'questions' ? (
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Popular questions
                  </p>
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => submitQuestion(prompt)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-left font-medium text-ink transition-colors hover:border-emerald-500/50 hover:bg-emerald-50/60 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
                    >
                      <span>{prompt}</span>
                      <span aria-hidden="true" className="text-emerald-700 dark:text-emerald-400">→</span>
                    </button>
                  ))}
                </div>
              ) : null}

              {stage === 'answer' && matched ? (
                <div className="space-y-3 fade-in">
                  <div className="rounded-xl bg-slate-100 px-3.5 py-2.5 font-medium text-ink dark:bg-white/[0.06] dark:text-slate-100">
                    {selectedQuestion}
                  </div>
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-slate-700 dark:border-white/12 dark:bg-[#0A1222] dark:text-slate-300">
                    <p className="font-display font-semibold text-ink dark:text-slate-100">{matched.question}</p>
                    {matched.answer.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setStage('questions')}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      ← {helpBotCopy.backToQuestionsCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage('fallback')}
                      className="text-xs font-medium text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-white"
                    >
                      {helpBotCopy.raiseQueryCta}
                    </button>
                  </div>
                </div>
              ) : null}

              {stage === 'fallback' ? (
                <form onSubmit={raiseQuery} className="space-y-3 fade-in">
                  {selectedQuestion ? (
                    <div className="rounded-xl bg-slate-100 px-3.5 py-2.5 font-medium text-ink dark:bg-white/[0.06] dark:text-slate-100">
                      {selectedQuestion}
                    </div>
                  ) : null}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-700 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300">
                    {helpBotCopy.fallback(email.trim() || 'your email address')}
                  </div>
                  <div>
                    <label htmlFor="help-bot-email" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Your email
                    </label>
                    <input
                      id="help-bot-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-[#0A1324] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    >
                      {helpBotCopy.raiseQueryCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage('questions')}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      {helpBotCopy.backToQuestionsCta}
                    </button>
                  </div>
                </form>
              ) : null}

              {stage === 'raised' ? (
                <div className="space-y-3 fade-in">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                    {helpBotCopy.ticketRaised(ticketId, email.trim() || 'your email address')}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStage('questions')}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    ← {helpBotCopy.backToQuestionsCta}
                  </button>
                </div>
              ) : null}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuestion(input);
              }}
              className="border-t border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#09111F]"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question…"
                  className={cn(
                    'flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-[#0A1324] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400',
                  )}
                />
                <button
                  type="submit"
                  className="min-h-[36px] shrink-0 whitespace-nowrap rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Ask
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>Support email: {operationalCopy.supportEmail}</span>
                <span onClick={close}>
                  <SmartLink to={routes.help} className="font-medium text-emerald-700 hover:underline dark:text-emerald-400">
                    Full Help page →
                  </SmartLink>
                </span>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </HelpBotContext.Provider>
  );
}