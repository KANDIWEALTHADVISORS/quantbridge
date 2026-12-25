import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { pricingCopy } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { plans, pricingConfig, terms } from '@/config/pricing';
import { calculateQuote, formatInr } from '@/lib/pricing';
import { ButtonLink } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { SmartLink } from '@/components/ui/SmartLink';
import { FlipCard3D } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/cn';
import type { IpProtocol, TermMonths } from '@/types';

function Check() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/25">
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M1.5 6.5 4.5 9.5 10.5 3"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** 3D isometric protocol badge integrated directly into the plan header. */
function IsometricProtocolMark({ isMint }: { isMint: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <span
        aria-hidden="true"
        className={cn(
          'grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-150 ease-out sm:h-9 sm:w-9 sm:rounded-xl',
          isMint
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
            : 'bg-slate-100 text-ink dark:bg-white/10 dark:text-slate-100',
        )}
      >
        {isMint ? (
          <svg width="17" height="17" viewBox="0 0 28 28" fill="none" className="sm:h-[19px] sm:w-[19px]">
            <path
              d="M14 3.5 23 8.7v10.6L14 24.5 5 19.3V8.7L14 3.5Z"
              fill="rgba(16,185,129,0.14)"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M5 8.7 14 14l9-5.3M14 14v10.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="17" height="17" viewBox="0 0 28 28" fill="none" className="sm:h-[19px] sm:w-[19px]">
            <rect x="4" y="5" width="8.5" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
            <rect x="15.5" y="5" width="8.5" height="7.5" rx="2" fill="rgba(148,163,184,0.14)" stroke="currentColor" strokeWidth="1.6" />
            <rect x="4" y="15.5" width="8.5" height="7.5" rx="2" fill="rgba(148,163,184,0.14)" stroke="currentColor" strokeWidth="1.6" />
            <rect x="15.5" y="15.5" width="8.5" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        )}
      </span>
      <div className="min-w-0">
        <span
          className={cn(
            'block truncate font-mono text-[10px] font-semibold uppercase tracking-[0.07em] sm:text-[11px]',
            isMint ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300',
          )}
        >
          {isMint ? 'IPv6 · Modern 128-bit' : 'IPv4 · Universal 32-bit'}
        </span>
      </div>
    </div>
  );
}

const TERM_LABELS: Record<TermMonths, string> = {
  1: 'Monthly',
  3: 'Quarterly',
  6: 'Semi-Annual',
  12: 'Annual',
};

const PRICING_NOTES = [
  {
    id: 'included',
    tag: '01',
    title: '1 IP = 1 broker included',
    body: 'First broker free. Extra or switch broker is ₹50/mo + GST (prorated, once/day/IP).',
  },
  {
    id: 'gst',
    tag: '02',
    title: '18% GST · Optional GSTIN',
    body: 'Add GSTIN for input tax credit. PAN required above ₹2,00,000 incl. GST.',
  },
  {
    id: 'ipv6',
    tag: '03',
    title: 'Stock & non-refundable',
    body: 'Subject to stock; non-refundable once allotted. Confirm broker IPv6 support first.',
  },
] as const;

const PricingNotesStrip = memo(function PricingNotesStrip({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn('grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5', compact ? 'mt-1.5' : 'mt-2')}>
      {PRICING_NOTES.map((note) => (
        <div
          key={note.id}
          className={cn(
            'group flex h-full flex-col justify-start rounded-xl border border-slate-200/85 bg-white/90 px-3 transition-[border-color,background-color] duration-150 ease-out hover:border-emerald-500/55 hover:bg-emerald-50/40 dark:border-white/10 dark:bg-[#171A2E]/90 dark:hover:border-emerald-400/50 dark:hover:bg-[#1D233D]',
            compact ? 'py-1' : 'py-1.5',
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400 num">
              {note.tag}
            </span>
            <p className="font-display text-[11.5px] font-semibold text-ink transition-colors group-hover:text-emerald-800 dark:text-slate-100 dark:group-hover:text-emerald-300">
              {note.title}
            </p>
          </div>
          <p className="mt-0.5 text-[10.5px] leading-snug text-slate-600 dark:text-slate-300">
            {note.body}
          </p>
        </div>
      ))}
    </div>
  );
});

const TermSelector = memo(function TermSelector({
  value,
  onChange,
  align = 'start',
  size = 'sm',
}: {
  value: TermMonths;
  onChange: (months: TermMonths) => void;
  align?: 'start' | 'end';
  size?: 'sm' | 'md';
}) {
  return (
    <div className={cn('flex w-full min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between', align === 'end' && 'lg:w-auto lg:flex-col lg:items-end')}>
      <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-600 dark:text-slate-300">
          {pricingCopy.termLabel}
        </p>
        <SlidingTabs
          role="radiogroup"
          ariaLabel={pricingCopy.termLabel}
          size={size}
          singleLine
          value={value}
          onChange={onChange}
          options={terms.map((term) => ({
            id: term.months,
            label: (
              <span className="inline-flex items-center gap-1">
                <span className="num">{TERM_LABELS[term.months]}</span>
                <span className="hidden opacity-70 sm:inline num">({term.label})</span>
                {term.discountPercent > 0 ? (
                  <span
                    className={cn(
                      'rounded px-1 py-0.5 font-mono text-[10px] font-bold transition-colors duration-150 num',
                      term.months === value ? 'bg-emerald-500 text-slate-950' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
                    )}
                  >
                    −{term.discountPercent}%
                  </span>
                ) : null}
              </span>
            ),
          }))}
        />
      </div>
      <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300 num">
        Upfront for {value} {value === 1 ? 'month' : 'months'} · +{pricingConfig.gstPercent}% GST
      </p>
    </div>
  );
});

const PlanCard = memo(function PlanCard({
  protocol,
  months,
  highlighted = false,
  compact = false,
}: {
  protocol: IpProtocol;
  months: TermMonths;
  highlighted?: boolean;
  compact?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const plan = plans.find((item) => item.id === protocol);
  const quote = useMemo(
    () => (plan ? calculateQuote({ protocol: plan.id, months, quantity: 1, extraBrokers: 0 }) : null),
    [plan, months],
  );
  if (!plan || !quote) return null;

  const term = terms.find((item) => item.months === months);
  const discountPercent = term?.discountPercent ?? 0;
  const monthly = plan.monthlyInr * (1 - discountPercent / 100);
  const isMint = plan.variant === 'mint';

  const frontFace = (
    <article
      className={cn(
        'group relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5',
        compact ? 'p-2.5 sm:p-3' : 'p-3 sm:p-3.5',
        isMint
          ? 'border border-emerald-200/85 border-t-[3px] border-t-emerald-600 bg-[#EFFCF6] shadow-[0_6px_18px_-12px_rgba(16,185,129,0.12)] hover:border-emerald-500/75 hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.22)] dark:border-emerald-400/25 dark:border-t-emerald-400 dark:bg-[#102523] dark:shadow-[0_8px_22px_-14px_rgba(0,0,0,0.42)] dark:hover:border-emerald-400/70'
          : 'border border-slate-200/85 border-t-[3px] border-t-ink bg-white shadow-[0_6px_18px_-12px_rgba(15,23,42,0.06)] hover:border-emerald-500/65 hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.14)] dark:border-white/10 dark:border-t-slate-200 dark:bg-[#171A2E] dark:shadow-[0_8px_22px_-14px_rgba(0,0,0,0.42)] dark:hover:border-emerald-400/65',
        highlighted && 'ring-2 ring-emerald-600/60 dark:ring-emerald-400/70',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-12 opacity-60',
          isMint
            ? 'bg-gradient-to-b from-emerald-100/80 to-transparent dark:from-emerald-400/15'
            : 'bg-gradient-to-b from-slate-50/90 to-transparent dark:from-white/[0.04]',
        )}
      />

      <div className="relative min-w-0">
        <div className="flex items-center justify-between gap-2">
          <IsometricProtocolMark isMint={isMint} />
          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={cn(
                'hidden whitespace-nowrap rounded-full border px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.05em] sm:inline-flex',
                isMint
                  ? 'border-emerald-300 bg-emerald-100/90 text-emerald-900 dark:border-emerald-400/35 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-900 bg-ink text-white dark:border-emerald-400/40 dark:bg-emerald-500 dark:text-slate-950',
              )}
            >
              {isMint ? 'Lower cost' : 'Standard choice'}
            </span>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`View ${plan.name} cost and rule breakdown`}
              className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-2xs transition-colors duration-150 ease-out hover:border-emerald-600/50 hover:bg-emerald-50/70 hover:text-emerald-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
            >
              Breakdown ↻
            </button>
          </div>
        </div>

        <div className="mt-1 border-b border-slate-200/80 pb-1 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[16px] font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-emerald-800 dark:text-slate-50 dark:group-hover:text-emerald-300 sm:text-[17.5px]">
              {plan.name}
            </h3>
            <span
              className={cn(
                'inline-flex whitespace-nowrap rounded-full border px-2 py-0.5 font-display text-[10px] font-semibold tracking-tight sm:hidden',
                isMint
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-900 bg-ink text-white dark:border-emerald-400/40 dark:bg-emerald-500 dark:text-slate-950',
              )}
            >
              {isMint ? 'Lower cost' : 'Standard'}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] leading-snug text-slate-600 dark:text-slate-300">
            {plan.tagline}
          </p>
        </div>

        {/* Price + clear tax summary bar */}
        <div className="mt-1.5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              {discountPercent > 0 ? (
                <span className="font-mono text-xs font-medium text-slate-400 line-through num">
                  {formatInr(plan.monthlyInr)}
                </span>
              ) : isMint ? (
                <span
                  title="Standard IPv4 monthly rate"
                  className="font-mono text-xs font-medium text-slate-400 line-through num"
                >
                  ₹350
                </span>
              ) : (
                <span
                  title={pricingCopy.cloudBenchmarkNote}
                  className="font-mono text-xs font-medium text-slate-400 line-through num"
                >
                  ₹850
                </span>
              )}
              <span
                key={`monthly-${plan.id}-${months}`}
                className="qb-digit-roll inline-block font-display text-[clamp(1.55rem,1.2rem+1.3vw,2.05rem)] font-bold leading-none tracking-[-0.035em] text-ink dark:text-white num"
              >
                {formatInr(monthly)}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">/mo + GST</span>
              {discountPercent > 0 ? (
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white num">
                  −{discountPercent}%
                </span>
              ) : isMint ? (
                <span className="rounded bg-emerald-600/95 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white num">
                  Save ₹200/mo
                </span>
              ) : null}
            </div>
            {!isMint ? (
              <SmartLink to="/compare" className="link-underline text-[11px]">
                vs ₹700–1,000 cloud →
              </SmartLink>
            ) : (
              <SmartLink to="/ipv6-guide" className="link-underline text-[11px]">
                IPv6 broker guide →
              </SmartLink>
            )}
          </div>

          <div
            className={cn(
              'mt-1 flex w-full min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-xl border px-2.5 py-1 font-mono text-[10.5px] num sm:text-[11px]',
              isMint
                ? 'border-emerald-200/80 bg-white/85 dark:border-emerald-400/20 dark:bg-emerald-950/35'
                : 'border-slate-200/85 bg-slate-50/85 dark:border-white/10 dark:bg-white/[0.04]',
            )}
          >
            <span className="text-slate-700 dark:text-slate-300">
              {TERM_LABELS[months]}: <strong className="text-ink dark:text-white">{formatInr(quote.subtotalInr)}</strong> + {pricingConfig.gstPercent}% GST ({formatInr(quote.gstInr)})
            </span>
            <span
              key={`tot-${plan.id}-${months}`}
              className="qb-digit-roll inline-block whitespace-nowrap font-semibold text-emerald-700 dark:text-emerald-400"
            >
              Total {formatInr(quote.totalInr)}
            </span>
          </div>
        </div>

        <ul className="mt-2 grid grid-cols-2 gap-x-2.5 gap-y-1.5 border-t border-slate-200/75 pt-2 dark:border-white/10">
          {plan.features.map((feature) => (
            <li key={feature} className="flex min-w-0 items-center gap-1.5 text-[11.5px] font-medium text-slate-700 dark:text-slate-200 sm:text-[12.5px]">
              <Check />
              <span className="min-w-0 leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-2 flex min-w-0 flex-col gap-1">
        <ButtonLink
          to={`/get-ip/${plan.id}?months=${months}`}
          variant={isMint ? 'accent' : 'primary'}
          size="md"
          full
          className="min-h-[38px] py-1.5 text-[13px]"
        >
          {plan.cta}
        </ButtonLink>
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10.5px] sm:text-[11.5px]">
          {isMint ? (
            <SmartLink to={pricingCopy.ipv6SupportLink.to} className="link-underline w-fit">
              {pricingCopy.ipv6SupportLink.label}
            </SmartLink>
          ) : (
            <SmartLink to="/brokers" className="link-underline w-fit">
              Works with every broker on our list →
            </SmartLink>
          )}
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            Click Breakdown for tax view
          </span>
        </div>
      </div>
    </article>
  );

  const backFace = (
    <article
      className={cn(
        'surface-dark relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl p-3 text-white sm:p-3.5',
        highlighted && 'ring-2 ring-emerald-400/70',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-1.5">
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-medium text-emerald-400 num">
              {plan.name} · {months} {months === 1 ? 'month' : 'months'}
            </span>
            <h3 className="font-display text-[15.5px] font-bold tracking-[-0.02em] text-white sm:text-[17px]">
              Cost &amp; account breakdown
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            aria-label={`Return to ${plan.name} front`}
            className="shrink-0 whitespace-nowrap rounded-lg border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors duration-150 hover:bg-white/20"
          >
            ← Front
          </button>
        </div>

        <dl className="mt-2 space-y-1 text-[12px] sm:text-[12.5px]">
          <div className="flex items-baseline justify-between gap-x-3 gap-y-0.5">
            <dt className="shrink-0 text-slate-400">Monthly rate (1 broker)</dt>
            <dd className="text-right font-mono font-medium text-white num">{formatInr(monthly)} / mo</dd>
          </div>
          <div className="flex items-baseline justify-between gap-x-3 gap-y-0.5">
            <dt className="shrink-0 text-slate-400">
              Term subtotal ({months} {months === 1 ? 'month' : 'months'})
            </dt>
            <dd className="text-right font-mono font-medium text-white num">
              {formatInr(quote.subtotalInr)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-x-3 gap-y-0.5">
            <dt className="shrink-0 text-slate-400">GST ({pricingConfig.gstPercent}%)</dt>
            <dd className="text-right font-mono font-medium text-emerald-400 num">
              + {formatInr(quote.gstInr)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-x-3 gap-y-0.5 border-t border-white/10 pt-1 font-semibold text-white">
            <dt className="shrink-0">Estimated total (1 IP)</dt>
            <dd className="text-right font-mono text-[15px] text-white num sm:text-base">
              {formatInr(quote.totalInr)}
            </dd>
          </div>
        </dl>

        <ul className="mt-2 space-y-0.5 border-t border-white/10 pt-1.5 text-[11px] leading-snug text-slate-300">
          <li>· First broker included; extra or switch broker is {formatInr(pricingConfig.extraBrokerMonthlyInr)}/mo + GST (prorated, once/day/IP).</li>
          <li>· Order multiple IPs as needed (up to per-order capacity) with optional GSTIN.</li>
        </ul>
      </div>

      <div className="mt-2 flex min-w-0 flex-col gap-1">
        <ButtonLink
          to={`/get-ip/${plan.id}?months=${months}`}
          variant="accent"
          size="md"
          full
          className="py-1.5 text-[13px]"
        >
          {plan.cta}
        </ButtonLink>
        <span className="font-mono text-[10px] text-slate-400">
          Non-refundable once issued · Instant activation
        </span>
      </div>
    </article>
  );

  return (
    <div className="h-full w-full min-w-0">
      <FlipCard3D flipped={flipped} front={frontFace} back={backFace} />
    </div>
  );
});

interface IpRowConfig {
  id: number;
  primaryBrokerId: string;
  extraBrokerIds: string[];
}

const brokerNameById = Object.fromEntries(brokers.map((b) => [b.id, b.name])) as Record<string, string>;

const SELECT_CHEVRON_STYLE = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none'%3E%3Cpath d='m3.5 6 4.5 4.5L12.5 6' stroke='%2394A3B8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 9px center',
} as const;

const OrderCalculator = memo(function OrderCalculator({
  months,
  onMonthsChange,
}: {
  months: TermMonths;
  onMonthsChange: (next: TermMonths) => void;
}) {
  const [protocol, setProtocol] = useState<IpProtocol>('ipv4');
  const [ipRows, setIpRows] = useState<IpRowConfig[]>([
    { id: 1, primaryBrokerId: brokers[0].id, extraBrokerIds: [] },
  ]);
  const nextIdRef = useRef(2);
  const [business, setBusiness] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');

  const maxQuantity = pricingConfig.perOrderMaxIps;
  const maxBrokers = brokers.length;
  const availableStock = pricingConfig.availableStockIps[protocol];
  const quantity = ipRows.length;

  const addIpRow = useCallback(() => {
    setIpRows((prev) => {
      if (prev.length >= maxQuantity) return prev;
      const id = nextIdRef.current++;
      return [
        ...prev,
        { id, primaryBrokerId: brokers[0].id, extraBrokerIds: [] },
      ];
    });
  }, [maxQuantity]);

  const removeIpRow = useCallback((id: number) => {
    setIpRows((prev) => (prev.length <= 1 ? prev : prev.filter((row) => row.id !== id)));
  }, []);

  const updateIpPrimaryBroker = useCallback((id: number, primaryBrokerId: string) => {
    setIpRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              primaryBrokerId,
              extraBrokerIds: row.extraBrokerIds.filter((bid) => bid !== primaryBrokerId),
            }
          : row,
      ),
    );
  }, []);

  const updateIpBrokerCount = useCallback(
    (id: number, nextCount: number) => {
      const clamped = Math.min(maxBrokers, Math.max(1, nextCount));
      const targetExtraCount = Math.max(0, clamped - 1);
      setIpRows((prev) =>
        prev.map((row) => {
          if (row.id !== id) return row;
          if (targetExtraCount <= row.extraBrokerIds.length) {
            return { ...row, extraBrokerIds: row.extraBrokerIds.slice(0, targetExtraCount) };
          }
          const nextExtra = [...row.extraBrokerIds];
          while (nextExtra.length < targetExtraCount) {
            nextExtra.push('');
          }
          return { ...row, extraBrokerIds: nextExtra };
        }),
      );
    },
    [maxBrokers],
  );

  const updateExtraBroker = useCallback((rowId: number, slotIndex: number, brokerId: string) => {
    setIpRows((prev) =>
      prev.map((row) => {
        if (row.id !== rowId) return row;
        const nextExtra = row.extraBrokerIds.map((existing, idx) =>
          idx === slotIndex ? brokerId : existing,
        );
        return { ...row, extraBrokerIds: nextExtra };
      }),
    );
  }, []);

  const removeExtraBrokerSlot = useCallback((rowId: number, slotIndex: number) => {
    setIpRows((prev) =>
      prev.map((row) => {
        if (row.id !== rowId) return row;
        return {
          ...row,
          extraBrokerIds: row.extraBrokerIds.filter((_, idx) => idx !== slotIndex),
        };
      }),
    );
  }, []);

  // Exact per-IP pricing summation through lib/pricing engine + 18% GST (counts only user-selected brokers)
  const orderSummary = useMemo(() => {
    let subtotalInr = 0;
    let monthlyTotalInr = 0;
    let totalBrokerSlots = 0;
    let totalExtraSlots = 0;
    let hasPendingBrokerSelection = false;

    const itemLines = ipRows.map((row, index) => {
      const selectedExtraIds = row.extraBrokerIds.filter(Boolean);
      if (selectedExtraIds.length < row.extraBrokerIds.length) {
        hasPendingBrokerSelection = true;
      }
      const extra = selectedExtraIds.length;
      const q = calculateQuote({ protocol, months, quantity: 1, extraBrokers: extra });
      subtotalInr += q.subtotalInr;
      monthlyTotalInr += q.monthlyPerIpWithBrokersInr;
      totalBrokerSlots += 1 + extra;
      totalExtraSlots += extra;

      const baseOnly = calculateQuote({ protocol, months, quantity: 1, extraBrokers: 0 });
      const extraSubtotal = Math.round((q.subtotalInr - baseOnly.subtotalInr) * 100) / 100;

      return {
        id: row.id,
        ipCode: `IP ${String(index + 1).padStart(2, '0')}`,
        primaryBrokerName: brokerNameById[row.primaryBrokerId] ?? row.primaryBrokerId,
        brokerCount: 1 + extra,
        extraCount: extra,
        pendingSlots: row.extraBrokerIds.length - extra,
        baseSubtotalInr: baseOnly.subtotalInr,
        extraSubtotalInr: extraSubtotal,
        subtotalInr: q.subtotalInr,
      };
    });

    const roundedSubtotal = Math.round(subtotalInr * 100) / 100;
    const gstInr = Math.round(((roundedSubtotal * pricingConfig.gstPercent) / 100) * 100) / 100;
    const totalInr = Math.round((roundedSubtotal + gstInr) * 100) / 100;

    const firstRowExtraIds = ipRows[0]?.extraBrokerIds.filter(Boolean) ?? [];
    const firstBrokerCount = 1 + firstRowExtraIds.length;
    const uniformBrokers = ipRows.every((r) => 1 + r.extraBrokerIds.filter(Boolean).length === firstBrokerCount);

    return {
      itemLines,
      monthlyTotalInr: Math.round(monthlyTotalInr * 100) / 100,
      subtotalInr: roundedSubtotal,
      gstInr,
      totalInr,
      totalBrokerSlots,
      totalExtraSlots,
      uniformBrokers,
      hasPendingBrokerSelection,
      firstRowExtraIds,
    };
  }, [ipRows, protocol, months]);

  const needsPan = orderSummary.totalInr > pricingConfig.panThresholdInr;
  const overStock = quantity > availableStock;

  const checkoutParams = new URLSearchParams({
    months: String(months),
    quantity: String(quantity),
    primaryBroker: ipRows[0]?.primaryBrokerId ?? brokers[0].id,
    from: 'estimator',
  });
  if (orderSummary.firstRowExtraIds.length > 0) {
    checkoutParams.set('extraBrokers', orderSummary.firstRowExtraIds.join(','));
  }
  if (business) {
    checkoutParams.set('business', '1');
    if (businessName.trim()) checkoutParams.set('businessName', businessName.trim());
    if (gstin.trim()) checkoutParams.set('gstin', gstin.trim());
  }
  const checkoutHref = `/get-ip/${protocol}?${checkoutParams.toString()}`;

  const quoteKey = `${protocol}-${months}-${quantity}-${orderSummary.totalBrokerSlots}`;

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.34fr)_minmax(0,0.66fr)] lg:gap-5">
      {/* Left: Single-viewport 3-step configurator */}
      <div className="min-w-0 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2 dark:border-white/10">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <p className="eyebrow text-slate-500 dark:text-slate-400">Order estimator</p>
            <h3 className="font-display text-[clamp(1.15rem,0.95rem+0.6vw,1.38rem)] font-bold tracking-[-0.025em] text-ink dark:text-slate-50">
              {pricingCopy.calculator.title}
            </h3>
          </div>
          <span className="rounded-lg border border-slate-200/85 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-[#171A2E] dark:text-slate-300 num">
            {quantity} / {maxQuantity} IPs · {orderSummary.totalBrokerSlots}{' '}
            {orderSummary.totalBrokerSlots === 1 ? 'broker' : 'brokers'}
          </span>
        </div>

        {/* Step 1 · Choose IP family */}
        <section aria-labelledby="estimator-step-1" className="rounded-2xl border border-slate-200/85 bg-white/95 p-2.5 dark:border-white/10 dark:bg-[#171A2E]/90 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 id="estimator-step-1" className="flex items-center gap-2 font-display text-[13px] font-bold text-ink dark:text-slate-50">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 font-mono text-[11px] font-bold text-white num">
                1
              </span>
              Choose your IP family
            </h4>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              1 broker included per IP
            </span>
          </div>

          <div role="radiogroup" aria-label={pricingCopy.calculator.protocolLabel} className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {plans.map((plan) => {
              const selected = protocol === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setProtocol(plan.id)}
                  className={cn(
                    'flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-[border-color,background-color,box-shadow] duration-150 ease-out',
                    selected
                      ? 'border-emerald-600 bg-emerald-50/75 ring-1 ring-emerald-600/35 dark:border-emerald-400 dark:bg-emerald-950/45 dark:ring-emerald-400/35'
                      : 'border-slate-200 bg-slate-50/60 hover:border-emerald-500/45 hover:bg-white dark:border-white/10 dark:bg-[#0D1324]/70 dark:hover:border-emerald-400/40 dark:hover:bg-[#12192E]',
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-[13px] font-bold text-ink dark:text-white">
                        {plan.name}
                      </span>
                      <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                        {plan.id === 'ipv4' ? 'Universal' : 'Low cost'}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-mono text-[12.5px] font-bold text-ink dark:text-emerald-300 num">
                        {formatInr(plan.monthlyInr)}
                        <span className="text-[10.5px] font-normal text-slate-500 dark:text-slate-400">/IP/mo</span>
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        · {plan.id === 'ipv4' ? 'All brokers' : 'Check IPv6 support'}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border',
                      selected
                        ? 'border-emerald-600 bg-emerald-600 dark:border-emerald-400 dark:bg-emerald-400'
                        : 'border-slate-300 bg-white dark:border-white/25 dark:bg-transparent',
                    )}
                  >
                    {selected ? <span className="h-1.5 w-1.5 rounded-full bg-white dark:bg-slate-950" /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2 · Configure each IP & broker slot */}
        <section aria-labelledby="estimator-step-2" className="rounded-2xl border border-slate-200/85 bg-white/95 p-2.5 dark:border-white/10 dark:bg-[#171A2E]/90 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h4 id="estimator-step-2" className="flex items-center gap-2 font-display text-[13px] font-bold text-ink dark:text-slate-50">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 font-mono text-[11px] font-bold text-white num">
                  2
                </span>
                Configure each IP &amp; broker slot
              </h4>
              <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                1 broker incl. · +{formatInr(pricingConfig.extraBrokerMonthlyInr)}/mo extra
              </span>
            </div>
            <button
              type="button"
              onClick={addIpRow}
              disabled={quantity >= maxQuantity}
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-lg border border-emerald-600/35 bg-emerald-50 px-2.5 py-1 font-display text-xs font-semibold text-emerald-800 transition-colors duration-150 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white disabled:opacity-40 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
            >
              + Add IP ({quantity}/{maxQuantity})
            </button>
          </div>

          <div className="mt-2 max-h-[156px] space-y-1.5 overflow-y-auto pr-1">
            {ipRows.map((row, idx) => {
              const confirmedExtraCount = row.extraBrokerIds.filter(Boolean).length;
              const slotCount = 1 + row.extraBrokerIds.length;
              const ipCode = `IP ${String(idx + 1).padStart(2, '0')}`;
              const line = orderSummary.itemLines[idx];

              return (
                <div
                  key={row.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/75 px-3 py-1.5 dark:border-white/10 dark:bg-[#0D1324]/75"
                >
                  <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[auto_minmax(0,188px)_minmax(0,1fr)_auto_auto]">
                    <span className="w-fit rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-bold text-ink dark:border-white/10 dark:bg-[#171A2E] dark:text-slate-100 num">
                      {ipCode}
                    </span>

                    <select
                      aria-label={`Primary broker for ${ipCode}`}
                      value={row.primaryBrokerId}
                      onChange={(e) => updateIpPrimaryBroker(row.id, e.target.value)}
                      style={SELECT_CHEVRON_STYLE}
                      className="min-h-[36px] w-full min-w-0 appearance-none rounded-lg border border-slate-300 bg-white bg-[length:11px] py-1 pl-2.5 pr-7 text-xs font-medium text-ink focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-100"
                    >
                      {brokers.map((broker) => (
                        <option key={broker.id} value={broker.id}>
                          {broker.name}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center justify-between gap-2 sm:justify-end">
                      <span className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                        {confirmedExtraCount > 0
                          ? `1+${confirmedExtraCount} brokers`
                          : row.extraBrokerIds.length > 0
                            ? 'Pick extra ↓'
                            : '1 incl.'}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Decrease brokers for ${ipCode}`}
                          onClick={() => updateIpBrokerCount(row.id, slotCount - 1)}
                          disabled={slotCount <= 1}
                          className="grid h-8 w-8 place-items-center rounded-md border border-slate-300 bg-white text-xs text-ink transition-colors hover:border-emerald-500/60 hover:bg-emerald-50/60 disabled:opacity-35 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-100"
                        >
                          −
                        </button>
                        <span className="min-w-[2ch] text-center font-mono text-xs font-semibold text-ink dark:text-white num">
                          {slotCount}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add extra broker slot for ${ipCode}`}
                          onClick={() => updateIpBrokerCount(row.id, slotCount + 1)}
                          disabled={slotCount >= maxBrokers}
                          className="grid h-8 w-8 place-items-center rounded-md border border-slate-300 bg-white text-xs text-ink transition-colors hover:border-emerald-500/60 hover:bg-emerald-50/60 disabled:opacity-35 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-100"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] font-semibold text-ink dark:text-emerald-300 num sm:text-right">
                      {formatInr(line?.subtotalInr ?? 0)}
                    </span>

                    {quantity > 1 ? (
                      <button
                        type="button"
                        aria-label={`Remove ${ipCode}`}
                        onClick={() => removeIpRow(row.id)}
                        className="justify-self-end rounded-md border border-transparent px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-400 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:border-rose-400/35 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                      >
                        ✕
                      </button>
                    ) : null}
                  </div>

                  {row.extraBrokerIds.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 border-t border-slate-200/75 pt-1.5 dark:border-white/10">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
                        Extra:
                      </span>
                      {row.extraBrokerIds.map((extraId, extraIdx) => {
                        const takenOtherIds = new Set([
                          row.primaryBrokerId,
                          ...row.extraBrokerIds.filter((id, i) => Boolean(id) && i !== extraIdx),
                        ]);
                        return (
                          <span key={`${row.id}-extra-${extraIdx}`} className="inline-flex items-center gap-0.5">
                            <select
                              aria-label={`Extra broker ${extraIdx + 2} for ${ipCode}`}
                              value={extraId}
                              onChange={(e) => updateExtraBroker(row.id, extraIdx, e.target.value)}
                              style={SELECT_CHEVRON_STYLE}
                              className={cn(
                                'appearance-none rounded-md border bg-white bg-[length:10px] py-0.5 pl-2 pr-6 text-[11px] font-medium focus:border-emerald-600 focus:outline-none dark:bg-[#171A2E]',
                                extraId
                                  ? 'border-slate-200 text-ink dark:border-white/15 dark:text-slate-100'
                                  : 'border-amber-300 text-amber-800 dark:border-amber-400/50 dark:text-amber-200',
                              )}
                            >
                              <option value="">Select broker…</option>
                              {brokers.map((broker) => (
                                <option
                                  key={broker.id}
                                  value={broker.id}
                                  disabled={takenOtherIds.has(broker.id)}
                                >
                                  #{extraIdx + 2} · {broker.name}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              aria-label={`Remove extra broker ${extraIdx + 2}`}
                              onClick={() => removeExtraBrokerSlot(row.id, extraIdx)}
                              className="rounded px-1 py-0.5 font-mono text-[10px] text-slate-400 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                            >
                              ✕
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {overStock ? (
            <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-xs text-amber-900 dark:border-amber-400/30 dark:bg-amber-950/50 dark:text-amber-200">
              {pricingCopy.calculator.lowStockMessage(availableStock, protocol)}
            </p>
          ) : null}
          {needsPan ? (
            <p className="mt-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs text-sky-900 dark:border-sky-400/30 dark:bg-sky-950/50 dark:text-sky-200">
              {pricingCopy.calculator.panRequiredMessage}
            </p>
          ) : null}
        </section>

        {/* Step 3 · Choose your duration + GSTIN */}
        <section aria-labelledby="estimator-step-3" className="rounded-2xl border border-slate-200/85 bg-white/95 p-2.5 dark:border-white/10 dark:bg-[#171A2E]/90 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 id="estimator-step-3" className="flex items-center gap-2 font-display text-[13px] font-bold text-ink dark:text-slate-50">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 font-mono text-[11px] font-bold text-white num">
                3
              </span>
              Choose your duration
            </h4>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 num">
              Prepaid · {months} {months === 1 ? 'month' : 'months'}
            </span>
          </div>

          <div role="radiogroup" aria-label="Estimator billing term" className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {terms.map((term) => {
              const selected = months === term.months;
              const termQuote = calculateQuote({
                protocol,
                months: term.months,
                quantity: 1,
                extraBrokers: 0,
              });
              return (
                <button
                  key={term.months}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onMonthsChange(term.months)}
                  className={cn(
                    'flex flex-col items-start rounded-xl border px-2.5 py-1.5 text-left transition-[border-color,background-color,box-shadow] duration-150 ease-out',
                    selected
                      ? 'border-emerald-600 bg-emerald-50/75 ring-1 ring-emerald-600/35 dark:border-emerald-400 dark:bg-emerald-950/45 dark:ring-emerald-400/35'
                      : 'border-slate-200 bg-slate-50/60 hover:border-emerald-500/45 hover:bg-white dark:border-white/10 dark:bg-[#0D1324]/70 dark:hover:border-emerald-400/40 dark:hover:bg-[#12192E]',
                  )}
                >
                  <div className="flex w-full items-baseline justify-between gap-1">
                    <span className="font-display text-xs font-bold text-ink dark:text-white">
                      {TERM_LABELS[term.months]}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 num">
                      {term.discountPercent > 0 ? `−${term.discountPercent}%` : term.label}
                    </span>
                  </div>
                  <span className="mt-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 num">
                    {formatInr(termQuote.subtotalInr)}
                    <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400"> /IP</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 dark:border-white/10">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200 sm:text-[13px]">
              <input
                type="checkbox"
                checked={business}
                onChange={(event) => setBusiness(event.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/25 dark:border-white/25 dark:bg-[#171A2E]"
              />
              <span>{pricingCopy.calculator.businessToggleLabel}</span>
            </label>

            <div data-open={business} aria-hidden={!business} className="morph-expand">
              <div>
                <div className="grid grid-cols-1 gap-2.5 pt-2.5 sm:grid-cols-2">
                  <Field
                    label={pricingCopy.calculator.businessNameLabel}
                    value={businessName}
                    onChange={(event) => setBusinessName(event.target.value)}
                    placeholder="Acme Trading LLP"
                    tabIndex={business ? 0 : -1}
                  />
                  <Field
                    label={pricingCopy.calculator.gstinLabel}
                    value={gstin}
                    onChange={(event) => setGstin(event.target.value.toUpperCase())}
                    placeholder="29ABCDE1234F1Z5"
                    maxLength={15}
                    tabIndex={business ? 0 : -1}
                  />
                </div>
              </div>
            </div>

            <p className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-ink dark:text-slate-100">{pricingCopy.exampleLabel}: </span>
              {pricingCopy.example} · {pricingCopy.calculator.panLabel}
            </p>
          </div>
        </section>
      </div>

      {/* Right: Sticky Dark Order Summary Receipt fitted cleanly inside same 1-view frame */}
      <div className="w-full min-w-0 lg:sticky lg:top-[calc(var(--navbar-height)+1rem)]">
        <div className="surface-dark relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-3.5 text-white transition-colors duration-150 hover:border-emerald-400/50 sm:p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
          />
          <div className="min-w-0">
            <div className="flex min-h-[20px] flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                Order summary
              </p>
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10.5px] text-slate-200 num">
                {protocol.toUpperCase()} · {quantity} {quantity === 1 ? 'IP' : 'IPs'} · {months} {months === 1 ? 'mo' : 'mos'}
              </span>
            </div>

            <div className="mt-2 flex min-h-[34px] flex-wrap items-baseline gap-2">
              <span
                key={`calc-total-${quoteKey}`}
                className="qb-digit-roll inline-block font-mono text-[clamp(1.65rem,1.35rem+1vw,2.15rem)] font-semibold leading-none tracking-[-0.03em] text-white num"
              >
                {formatInr(orderSummary.totalInr)}
              </span>
              <span className="text-xs font-medium text-slate-300">incl. GST</span>
            </div>
            <p className="mt-0.5 min-h-[16px] font-mono text-[11.5px] text-slate-300 num">
              <span key={`calc-monthly-${quoteKey}`} className="qb-digit-roll inline-block">
                {formatInr(orderSummary.monthlyTotalInr)}
              </span>{' '}
              {pricingCopy.calculator.perMonthLabel}
            </p>

            {/* Per-IP receipt breakdown */}
            <div className="mt-2.5 max-h-[96px] space-y-1 overflow-y-auto rounded-xl border border-white/10 bg-white/[0.04] p-2 text-xs">
              {orderSummary.itemLines.map((line) => (
                <div key={line.id} className="flex items-center justify-between gap-2 text-slate-200">
                  <span className="min-w-0 truncate">
                    <span className="font-mono font-semibold text-emerald-300 num">{line.ipCode}</span>{' '}
                    · {line.primaryBrokerName} ({line.brokerCount}{' '}
                    {line.brokerCount === 1 ? 'broker' : 'brokers'}
                    {line.pendingSlots > 0 ? `, ${line.pendingSlots} unpicked` : ''})
                  </span>
                  <span className="shrink-0 font-mono font-semibold text-white num">
                    {formatInr(line.subtotalInr)}
                  </span>
                </div>
              ))}
            </div>

            <dl className="mt-2.5 space-y-1 border-t border-white/10 pt-2 text-[12.5px]">
              <div className="flex min-h-[18px] items-baseline justify-between gap-3">
                <dt className="shrink-0 text-slate-300">Billing term</dt>
                <dd className="whitespace-nowrap text-right font-mono font-medium text-white num">
                  {TERM_LABELS[months]} ({months} {months === 1 ? 'mo' : 'mos'})
                </dd>
              </div>
              <div className="flex min-h-[18px] items-baseline justify-between gap-3">
                <dt className="shrink-0 text-slate-300">Extra broker slots</dt>
                <dd className="whitespace-nowrap text-right font-mono font-medium text-white num">
                  {orderSummary.totalExtraSlots}
                </dd>
              </div>
              <div className="flex min-h-[18px] items-baseline justify-between gap-3">
                <dt className="shrink-0 text-slate-300">{pricingCopy.calculator.subtotalLabel}</dt>
                <dd
                  key={`calc-sub-${quoteKey}`}
                  className="qb-digit-roll whitespace-nowrap text-right font-mono font-medium text-white num"
                >
                  {formatInr(orderSummary.subtotalInr)}
                </dd>
              </div>
              <div className="flex min-h-[18px] items-baseline justify-between gap-3">
                <dt className="shrink-0 text-slate-300">{pricingCopy.calculator.gstLabel}</dt>
                <dd
                  key={`calc-gst-${quoteKey}`}
                  className="qb-digit-roll whitespace-nowrap text-right font-mono font-medium text-emerald-400 num"
                >
                  + {formatInr(orderSummary.gstInr)}
                </dd>
              </div>
              <div className="flex min-h-[28px] items-baseline justify-between gap-3 border-t border-white/10 pt-1.5 font-semibold text-white">
                <dt className="shrink-0">Final payable</dt>
                <dd
                  key={`calc-final-${quoteKey}`}
                  className="qb-digit-roll whitespace-nowrap text-right font-mono text-lg num"
                >
                  {formatInr(orderSummary.totalInr)}
                </dd>
              </div>
            </dl>

            {orderSummary.hasPendingBrokerSelection ? (
              <p className="mt-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] leading-snug text-amber-200">
                Choose a broker for any empty Extra slot in Step 2 to include it in your estimate.
              </p>
            ) : !orderSummary.uniformBrokers ? (
              <p className="mt-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] leading-snug text-slate-300">
                Checkout starts with {quantity} IPs matching IP 01; adjust per-IP broker bindings anytime from your dashboard.
              </p>
            ) : null}
          </div>

          <div className="mt-3">
            <ButtonLink to={checkoutHref} variant="accent" full size="md" className="py-2">
              {pricingCopy.calculator.continueCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
});

/** Section 8: single-screen-fit pricing stage, 3-point billing summary, and Figma-aligned per-IP order estimator. */
export function PricingSection({
  showHeading = true,
  months: controlledMonths,
  onMonthsChange,
  renderBetweenPlansAndEstimator,
}: {
  showHeading?: boolean;
  /** Controlled by the /pricing/:term route so the term is shareable. */
  months?: TermMonths;
  onMonthsChange?: (months: TermMonths) => void;
  /** Optional band rendered cleanly between plan cards and the #estimator band (used on /pricing). */
  renderBetweenPlansAndEstimator?: ReactNode;
}) {
  const [internalMonths, setInternalMonths] = useState<TermMonths>(1);
  const [highlighted, setHighlighted] = useState(false);
  const timerRef = useRef<number | undefined>();
  const { hash } = useLocation();
  const months = controlledMonths ?? internalMonths;
  const setMonths = useCallback(
    (next: TermMonths) => {
      setInternalMonths(next);
      onMonthsChange?.(next);
    },
    [onMonthsChange],
  );

  const triggerHighlight = useCallback(() => {
    setHighlighted(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHighlighted(false), 1600);
  }, []);

  useEffect(() => {
    if (hash === '#pricing') triggerHighlight();
  }, [hash, triggerHighlight]);

  useEffect(() => {
    const onCustomHighlight = (event: Event) => {
      if ((event as CustomEvent<string>).detail === 'pricing') triggerHighlight();
    };

    const onHashChange = () => {
      if (window.location.hash === '#pricing') triggerHighlight();
    };

    window.addEventListener('quantbridge:highlight', onCustomHighlight);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timerRef.current);
      window.removeEventListener('quantbridge:highlight', onCustomHighlight);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [triggerHighlight]);

  return (
    <>
      <section
        id="pricing"
        className={cn(
          'bg-fintech-pricing bg-fintech-grid-light relative scroll-mt-[calc(var(--navbar-height)+0.5rem)] overflow-hidden border-b border-slate-200/80 dark:border-white/10',
          showHeading
            ? 'viewport-section'
            : 'flex flex-1 flex-col justify-center py-[clamp(0.35rem,0.8vh,0.75rem)]',
        )}
      >
        <div
          aria-hidden="true"
          className="ambient-glow -left-20 top-8 h-64 w-64 bg-emerald-400/14"
        />
        <div className="shell relative">
          <div className={cn('border-b border-slate-200/80 dark:border-white/10', showHeading ? 'space-y-1 pb-2' : 'pb-1.5')}>
            {showHeading ? (
              <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">{pricingCopy.eyebrow}</p>
                  <h2 className="mt-0.5 font-display text-[clamp(1.6rem,2.5vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink dark:text-slate-50">
                    {pricingCopy.h2}
                  </h2>
                  <p className="mt-0.5 text-[clamp(0.875rem,0.95vw,0.975rem)] leading-[1.45] text-slate-600 dark:text-slate-300">{pricingCopy.sub}</p>
                </div>
                <div id="pricing-term-selector" className="scroll-mt-[calc(var(--navbar-height)+0.5rem)]">
                  <TermSelector value={months} onChange={setMonths} align="end" />
                </div>
              </div>
            ) : (
              <div id="pricing-term-selector" className="scroll-mt-[calc(var(--navbar-height)+0.5rem)]">
                <TermSelector value={months} onChange={setMonths} align="start" />
              </div>
            )}
          </div>

          {/* Fast GPU-composited Flip Plan Stage — aligned flush with title & container */}
          <div className={cn('grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 lg:gap-4', showHeading ? 'mt-2.5' : 'mt-1.5')}>
            <PlanCard protocol="ipv4" months={months} highlighted={highlighted} compact={!showHeading} />
            <PlanCard protocol="ipv6" months={months} highlighted={highlighted} compact={!showHeading} />
          </div>

          {/* All 3 key rules visible side-by-side in the same view */}
          <PricingNotesStrip compact={!showHeading} />
        </div>
      </section>

      {renderBetweenPlansAndEstimator}

      {/* Soft Sky Atmospheric Studio Section for Per-IP Order Estimator */}
      <section
        id="estimator"
        className="bg-fintech-sky viewport-section scroll-mt-[calc(var(--navbar-height)+0.5rem)] border-b border-slate-200/80 dark:border-white/10"
      >
        <div className="shell">
          <Reveal>
            <OrderCalculator months={months} onMonthsChange={setMonths} />
          </Reveal>

          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-200/80 pt-2.5 text-[11px] leading-snug text-slate-500 dark:border-white/10 dark:text-slate-400 sm:grid-cols-2 sm:gap-6">
            <p>{pricingCopy.moreBrokers}</p>
            <p>{pricingCopy.smallPrint}</p>
          </div>
        </div>
      </section>
    </>
  );
}