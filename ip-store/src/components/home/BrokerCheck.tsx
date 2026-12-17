import { useEffect, useState } from 'react';
import { brokerCheck } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { brokerService } from '@/services/api/brokerService';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { BrokerLogo } from '@/components/ui/BrokerLogo';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { TiltCard } from '@/components/ui/Card3D';
import { cn } from '@/lib/cn';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { ApiError, type Broker } from '@/types';

type LookupState =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'found'; broker: Broker; query: string }
  | { status: 'not-found'; query: string };

/** Section 3: zero-jump broker compatibility lookup with supported brokers anchored on the left. */
export function BrokerCheck() {
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query, 140);
  const [state, setState] = useState<LookupState>({ status: 'idle' });
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const trimmed = debounced.trim();

    if (trimmed.length < 2) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'searching' });
    brokerService
      .lookup(trimmed)
      .then((result) => {
        if (cancelled) return;
        setSubmitted(false);
        setEmailError(undefined);
        setState(
          result.found
            ? { status: 'found', broker: result.broker, query: result.query }
            : { status: 'not-found', query: result.query },
        );
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'not-found', query: trimmed });
      });

    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const handleBrokerSelect = (broker: Broker) => {
    setQuery(broker.name);
  };

  const handleNotify = async (event: React.FormEvent) => {
    event.preventDefault();
    if (state.status !== 'not-found') return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Enter a valid email address.');
      return;
    }

    setEmailError(undefined);
    setSubmitting(true);
    try {
      await brokerService.requestBrokerSupport({ brokerName: state.query, email });
      setSubmitted(true);
      setEmail('');
    } catch (error) {
      setEmailError(
        error instanceof ApiError ? error.message : 'We could not save that. Try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="brokers" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-16 dark:border-white/10 sm:py-20">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow text-slate-500 dark:text-emerald-400">Broker compatibility</p>
            <h2 className="h2 mt-3">{brokerCheck.label}</h2>
          </div>

          <TiltCard maxTilt={2} sheen={false} className="min-w-0">
            <div className="fx-card min-w-0 max-w-full overflow-hidden p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="broker-search" className="font-display text-sm font-semibold text-ink dark:text-slate-100">
                  Broker lookup
                </label>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Instant compatibility check
                </span>
              </div>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  id="broker-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={brokerCheck.placeholder}
                  autoComplete="off"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-3.5 text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 ease-out focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-[#0A1324] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400 dark:focus:bg-[#0A1324] dark:focus:ring-emerald-400/15"
                />
              </div>

              <ScrollableRail
                className="mt-4 pb-1 sm:overflow-visible"
                ariaLabel="Popular brokers"
                hint="Hover or pick broker"
              >
                <div className="flex flex-nowrap gap-2 sm:flex-wrap">
                  {brokers.map((broker) => {
                    const isActive = query.trim().toLowerCase() === broker.name.toLowerCase();
                    return (
                      <button
                        key={broker.id}
                        type="button"
                        onClick={() => handleBrokerSelect(broker)}
                        aria-pressed={isActive}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-[background-color,border-color,color] duration-150 ease-out',
                          isActive
                            ? 'border-ink bg-ink text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-50/60 hover:text-ink dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-white',
                        )}
                      >
                        <BrokerLogo id={broker.id} size="sm" className="!h-5 !w-5 !rounded-md border-0 shadow-none" />
                        <span>{broker.name}</span>
                      </button>
                    );
                  })}
                </div>
              </ScrollableRail>

              {/* Locked-height result container: zero vertical jump across idle, searching, found, and not-found */}
              <div className="mt-4 h-[176px] sm:h-[138px]" aria-live="polite">
                {state.status === 'idle' ? (
                  <div className="flex h-full items-center rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-500 dark:border-white/12 dark:bg-white/[0.02] dark:text-slate-400">
                    <p>{brokerCheck.emptyState}</p>
                  </div>
                ) : null}

                {state.status === 'searching' ? (
                  <div className="flex h-full items-center rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 fade-in dark:border-white/12 dark:bg-white/[0.03]">
                    <p className="small">Checking…</p>
                  </div>
                ) : null}

                {state.status === 'found' ? (
                  <div key={state.broker.id} className="flex h-full items-center rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 fade-in dark:border-emerald-400/30 dark:bg-emerald-500/10">
                    <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink dark:text-slate-100">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded bg-emerald-600">
                        <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <SmartLink
                        to={state.broker.guidePath}
                        className="font-medium underline decoration-emerald-600/30 decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:text-emerald-800 hover:decoration-emerald-700 dark:text-emerald-300 dark:decoration-emerald-400/40 dark:hover:text-emerald-200"
                      >
                        {state.broker.protocols
                          ? brokerCheck.foundTemplate(
                              state.broker.name,
                              state.broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')),
                            )
                          : brokerCheck.foundWithoutProtocolsTemplate(state.broker.name)}
                      </SmartLink>
                    </p>
                  </div>
                ) : null}

                {state.status === 'not-found' ? (
                  <div key={state.query} className="flex h-full flex-col justify-center rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 fade-in dark:border-white/15 dark:bg-white/[0.04]">
                    <p className="text-[14px] leading-snug text-ink dark:text-slate-100">
                      {brokerCheck.notFoundTemplate(state.query)}
                    </p>
                    {submitted ? (
                      <p className="mt-2.5 text-[14px] font-medium text-emerald-700 fade-in dark:text-emerald-400">
                        Request received. We’ll check {state.query} and email you.
                      </p>
                    ) : (
                      <form onSubmit={handleNotify} className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                        <div className="min-w-0 flex-1 sm:max-w-[270px]">
                          <input
                            type="email"
                            value={email}
                            onChange={(event) => {
                              setEmail(event.target.value);
                              if (emailError) setEmailError(undefined);
                            }}
                            placeholder={emailError ?? brokerCheck.emailPlaceholder}
                            aria-label="Email"
                            aria-invalid={Boolean(emailError)}
                            className={cn(
                              'w-full rounded-lg border bg-white px-3 py-2 text-sm text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 dark:bg-[#0A1324] dark:text-slate-100 dark:placeholder:text-slate-500',
                              emailError
                                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
                                : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-500/15 dark:border-slate-700 dark:focus:border-emerald-400',
                            )}
                          />
                        </div>
                        <Button type="submit" size="md" disabled={submitting} className="shrink-0">
                          {submitting ? 'Sending…' : brokerCheck.notifyCta}
                        </Button>
                      </form>
                    )}
                  </div>
                ) : null}
              </div>

              <p className="mt-4 border-t border-slate-200/80 pt-3.5 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                Please verify that your chosen broker accepts static IPs and the address family you plan to order (IPv4 or IPv6) before placing an order — under our Terms (Clause 10.6), fees are non-refundable once allotted if a broker does not support IPv6 or declines an address.
              </p>
            </div>
          </TiltCard>
        </Reveal>

        {/* Leftward-moving flowbar slider of all supported brokers (pauses cleanly on hover/focus) */}
        <div className="mt-10 border-t border-slate-200/80 pt-7 dark:border-white/10">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
              Supported broker network
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Hover to pause · Click any broker to check
            </span>
          </div>

          <div className="flow-marquee py-1" aria-label="All supported brokers slider">
            <div className="flow-marquee-track">
              {[0, 1].map((copyIdx) => (
                <ul
                  key={copyIdx}
                  aria-hidden={copyIdx === 1 || undefined}
                  className="flow-marquee-group"
                >
                  {brokers.map((broker) => {
                    const isActive = query.trim().toLowerCase() === broker.name.toLowerCase();
                    return (
                      <li key={`${copyIdx}-${broker.id}`} className="shrink-0">
                        <button
                          type="button"
                          tabIndex={copyIdx === 1 ? -1 : undefined}
                          onClick={() => handleBrokerSelect(broker)}
                          className={cn(
                            'group flex w-[228px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-out',
                            isActive
                              ? 'border-emerald-500 bg-emerald-50/90 shadow-xs dark:border-emerald-400/70 dark:bg-emerald-500/15'
                              : 'border-slate-200/85 bg-white/95 hover:border-emerald-500/55 hover:bg-white hover:shadow-xs dark:border-white/12 dark:bg-[#171A2E] dark:hover:border-emerald-400/55 dark:hover:bg-[#1c2139]',
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <BrokerLogo id={broker.id} size="sm" />
                            <div className="min-w-0">
                              <p className="truncate font-display text-[14px] font-semibold text-ink dark:text-slate-100">
                                {broker.name}
                              </p>
                              <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {broker.protocols
                                  ? broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')
                                  : 'Supported broker'}
                              </p>
                            </div>
                          </div>
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-xs text-emerald-600 transition-transform duration-150 ease-out group-hover:translate-x-0.5 dark:text-emerald-400"
                          >
                            →
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
