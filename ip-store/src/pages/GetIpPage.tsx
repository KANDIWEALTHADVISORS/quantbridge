import { useEffect, useMemo, useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { checkoutCopy, postClickCopy, pricingCopy, routes, seo } from '@/config/siteConfig';
import { brokerName, brokers } from '@/config/brokers';
import { pricingConfig, plans, terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import { useAuth } from '@/context/AuthContext';
import { pricingService } from '@/services/api/pricingService';
import { orderService } from '@/services/api/orderService';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Field, SelectField } from '@/components/ui/Field';
import { CopyButton, copyText } from '@/components/ui/CopyButton';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';
import { ApiError, type IpProtocol, type Order, type PaymentMethod, type Quote, type TermMonths } from '@/types';

type Step = 1 | 2 | 3 | 4;
type FulfillmentMode = 'instant' | 'pending' | 'delayed';

const STEP_TITLES = checkoutCopy.steps;

function Stepper({ step }: { step: Step }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
      {STEP_TITLES.map((title, index) => {
        const number = (index + 1) as Step;
        const state = number === step ? 'current' : number < step ? 'done' : 'todo';
        return (
          <li key={title} className="flex items-center gap-2.5">
            <span
              className={cn(
                'flex items-center gap-2 text-[13px] font-medium transition-colors duration-200 ease-smooth',
                state === 'current' && 'text-slate-900 dark:text-slate-50',
                state === 'done' && 'text-green-700 dark:text-emerald-400',
                state === 'todo' && 'text-slate-600 dark:text-slate-400',
              )}
            >
              <span
                className={cn(
                  'grid h-6 w-6 place-items-center rounded-full border text-xs transition-colors duration-200 ease-smooth',
                  state === 'current' && 'border-ink bg-ink text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950',
                  state === 'done' && 'border-mint-300 bg-mint text-green-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300',
                  state === 'todo' && 'border-line bg-white text-slate-600 dark:border-slate-700 dark:bg-[#171A2E] dark:text-slate-400',
                )}
              >
                {state === 'done' ? '✓' : number}
              </span>
              {title}
            </span>
            {index < STEP_TITLES.length - 1 ? <span aria-hidden="true" className="h-px w-5 bg-line dark:bg-slate-700" /> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function GetIpPage() {
  useDocumentMeta({ title: seo.getIp.title, description: seo.home.description });

  const [params] = useSearchParams();
  const { protocol: protocolParam } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const helpBot = useHelpBot();
  const { status, user, signInWithGoogle, signInWithEmail, completeProfile } = useAuth();

  const referralCode = params.get('ref') ?? '';
  const inviterName = params.get('from') ?? 'A friend';

  const [step, setStep] = useState<Step>(1);
  const [authEmail, setAuthEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [authErrors, setAuthErrors] = useState<{
    email?: string;
    otp?: string;
    mobile?: string;
    terms?: string;
  }>({});
  const [authBusy, setAuthBusy] = useState(false);

  const [protocol, setProtocol] = useState<IpProtocol>(() =>
    protocolParam === 'ipv6' || protocolParam === 'ipv4'
      ? protocolParam
      : ((params.get('protocol') as IpProtocol) ?? 'ipv4'),
  );

  /** Syncs protocol if URL param changes while component stays mounted. */
  useEffect(() => {
    const paramValue = protocolParam === 'ipv6' || protocolParam === 'ipv4'
      ? protocolParam
      : (params.get('protocol') as IpProtocol | null);
    if (paramValue === 'ipv4' || paramValue === 'ipv6') {
      setProtocol(paramValue);
    }
  }, [protocolParam, params]);

  /** Keeps /get-ip/:protocol in step with the selection, without reloading. */
  const chooseProtocol = (next: IpProtocol) => {
    if (next === protocol) return;
    setProtocol(next);
    setConfigError(undefined);
    const query = new URLSearchParams(params);
    query.delete('protocol');
    const search = query.toString();
    navigate(`/get-ip/${next}${search ? `?${search}` : ''}`, { replace: true });
  };
  const fromEstimator = params.get('from') === 'estimator';
  const [editingConfig, setEditingConfig] = useState(!fromEstimator);
  const [months, setMonths] = useState<TermMonths>(() => {
    const parsed = Number(params.get('months'));
    return ([1, 3, 6, 12] as number[]).includes(parsed) ? (parsed as TermMonths) : 1;
  });
  const [quantity, setQuantity] = useState(() => Math.max(1, Number(params.get('quantity') ?? 1)));
  const [primaryBrokerId, setPrimaryBrokerId] = useState(() => {
    const paramBroker = params.get('primaryBroker');
    return paramBroker && brokers.some((b) => b.id === paramBroker) ? paramBroker : brokers[0].id;
  });
  const [extraBrokerIds, setExtraBrokerIds] = useState<string[]>(() => {
    const raw = params.get('extraBrokers');
    if (!raw) return [];
    const primaryParam = params.get('primaryBroker') ?? brokers[0].id;
    const validIds = new Set(brokers.map((b) => b.id));
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((item) => item.trim())
          .filter((id) => validIds.has(id) && id !== primaryParam),
      ),
    );
  });
  const [gstOptionalOpen, setGstOptionalOpen] = useState(
    params.get('business') === '1' || Boolean(params.get('gstin')) || Boolean(params.get('businessName')),
  );
  const [businessName, setBusinessName] = useState(params.get('businessName') ?? '');
  const [gstin, setGstin] = useState(params.get('gstin') ?? '');
  const [pan, setPan] = useState('');
  const [configError, setConfigError] = useState<string | undefined>();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>('instant');
  const [serverQuote, setServerQuote] = useState<Quote | null>(null);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | undefined>();
  const [order, setOrder] = useState<Order | null>(null);
  const [allCopied, setAllCopied] = useState(false);

  const availableStock = pricingConfig.availableStockIps[protocol];
  const needsProfileCompletion = status === 'authenticated' && user && !user.profileComplete;

  useEffect(() => {
    if (status === 'authenticated' && user?.profileComplete && step === 1) {
      setStep(2);
    }
  }, [status, user?.profileComplete, step]);

  const quote = useMemo(
    () =>
      pricingService.estimate({
        protocol,
        months,
        quantity,
        extraBrokers: extraBrokerIds.length,
      }),
    [protocol, months, quantity, extraBrokerIds],
  );

  useEffect(() => {
    if (step !== 3) return;
    let cancelled = false;
    pricingService
      .getQuote({ protocol, months, quantity, extraBrokers: extraBrokerIds.length })
      .then((next) => {
        if (!cancelled) setServerQuote(next);
      })
      .catch(() => {
        if (!cancelled) setServerQuote(null);
      });
    return () => {
      cancelled = true;
    };
  }, [step, protocol, months, quantity, extraBrokerIds]);

  const displayedQuote = serverQuote ?? quote;
  const requiresPan = displayedQuote.totalInr > pricingConfig.panThresholdInr;
  const overOrderCap = quantity > pricingConfig.perOrderMaxIps;
  const overStock = !overOrderCap && quantity > availableStock;

  const handleSendOtp = (event: React.FormEvent) => {
    event.preventDefault();
    const errors: { email?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim())) errors.email = checkoutCopy.auth.errors.email;
    setAuthErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setOtpSent(true);
  };

  const handleVerifyOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp.trim())) {
      setAuthErrors({ otp: checkoutCopy.auth.errors.otp });
      return;
    }
    setAuthErrors({});
    setAuthBusy(true);
    try {
      await signInWithEmail({
        email: authEmail.trim(),
        referralCode: referralCode || undefined,
      });
      setStep(2);
    } catch (error) {
      setAuthErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleAuth = async () => {
    setAuthBusy(true);
    try {
      await signInWithGoogle(referralCode || undefined);
    } catch (error) {
      setAuthErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCompleteProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: { mobile?: string; terms?: string } = {};
    if (!/^[+\d\s-]{10,15}$/.test(mobile.trim())) {
      errors.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!acceptedTerms) {
      errors.terms = 'Accept the Terms to continue.';
    }
    setAuthErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setAuthBusy(true);
    try {
      await completeProfile({
        mobile: mobile.trim(),
        gstin: gstin.trim() || undefined,
        termsAccepted: acceptedTerms,
      });
      setStep(2);
    } finally {
      setAuthBusy(false);
    }
  };

  const goToPayment = () => {
    if (!primaryBrokerId) {
      setConfigError(checkoutCopy.config.errors.broker);
      return;
    }
    if (quantity < 1) {
      setConfigError(checkoutCopy.config.errors.quantity);
      return;
    }
    if (overOrderCap) {
      setConfigError(checkoutCopy.config.errors.perOrderCap(pricingConfig.perOrderMaxIps));
      return;
    }
    if (overStock) {
      setConfigError(checkoutCopy.config.errors.lowStock(availableStock, protocol));
      return;
    }
    if (gstin && gstin.length !== 15) {
      setConfigError(checkoutCopy.config.errors.gstin);
      return;
    }
    if (requiresPan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.trim())) {
      setConfigError(checkoutCopy.config.errors.pan);
      return;
    }
    setConfigError(undefined);
    setStep(3);
  };

  const handlePay = async () => {
    setPaying(true);
    setPayError(undefined);
    try {
      const created = await orderService.createOrder({
        config: {
          protocol,
          months,
          quantity,
          primaryBrokerId,
          extraBrokerIds,
          businessName: businessName.trim() || undefined,
          gstin: gstin.trim() || undefined,
          pan: requiresPan ? pan.trim() : undefined,
        },
        quote: displayedQuote,
        paymentMethod,
      });
      setOrder(created);
      setStep(4);
      notify(
        fulfillmentMode === 'instant'
          ? 'Payment complete. Your IP is ready.'
          : fulfillmentMode === 'pending'
            ? 'Checking bank confirmation…'
            : 'Payment received. Allotment queued.',
        'success',
      );
    } catch (error) {
      setPayError(error instanceof ApiError ? error.message : checkoutCopy.payment.error);
    } finally {
      setPaying(false);
    }
  };

  const toggleExtraBroker = (id: string) => {
    setExtraBrokerIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const copyAllDetails = async () => {
    if (!order) return;
    const sub = order.subscriptions[0];
    const text = `IP: ${sub.ip}\nHOST: ${sub.credential.host}\nPORT: ${sub.credential.port}\nUSERNAME: ${sub.credential.username}\nPASSWORD: ${sub.credential.password}`;
    const ok = await copyText(text);
    if (ok) {
      setAllCopied(true);
      notify('All details copied. This reveal has been logged.', 'success');
      window.setTimeout(() => setAllCopied(false), 1800);
    }
  };

  const selectedBrokerName = brokerName(primaryBrokerId);

  return (
    <section className="bg-fintech-hero bg-fintech-grid-light relative flex min-h-[calc(100svh-var(--navbar-height))] flex-col justify-center overflow-hidden py-3 sm:py-4">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-24 -top-20 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-10 right-0 h-80 w-80 bg-sky-400/18"
        style={{ animationDelay: '-10s' }}
      />
      <div className="shell relative">
        <Reveal className={cn('mx-auto w-full transition-all duration-200', step === 2 ? 'max-w-[1120px]' : 'max-w-[920px]')}>
          <div className="flex flex-col justify-between gap-2.5 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <h1 className="font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-slate-50">
                {checkoutCopy.h1}
              </h1>
              <p className="mt-1 text-[13.5px] leading-snug text-slate-600 dark:text-slate-300">{checkoutCopy.intro}</p>
            </div>
            <div className="shrink-0">
              <Stepper step={step} />
            </div>
          </div>

          <div className="fx-card mt-3 p-3.5 sm:p-4 lg:px-5 lg:py-4">
            {step === 1 ? (
              <div className="fade-in">
                {referralCode ? (
                  <p className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                    {postClickCopy.referralArrival(inviterName)}
                  </p>
                ) : null}

                {needsProfileCompletion ? (
                  <>
                    <h2 className="h3">One more step</h2>
                    <p className="mt-1 small">{postClickCopy.googleProfileStep}</p>
                    <form onSubmit={handleCompleteProfile} className="mt-3.5 space-y-3">
                      <Field
                        label="Mobile number"
                        type="tel"
                        value={mobile}
                        onChange={(event) => setMobile(event.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        error={authErrors.mobile}
                        autoComplete="tel"
                      />
                      <Field
                        label={checkoutCopy.config.gstinLabel}
                        value={gstin}
                        onChange={(event) => setGstin(event.target.value.toUpperCase())}
                        placeholder="29ABCDE1234F1Z5"
                        maxLength={15}
                      />
                      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/25 dark:border-slate-600 dark:bg-[#111322]"
                        />
                        <span>
                          I accept the{' '}
                          <SmartLink to={routes.terms} className="link-underline text-sm">
                            Master IP Address Leasing Agreement (Terms)
                          </SmartLink>
                          .
                        </span>
                      </label>
                      {authErrors.terms ? <p className="text-xs text-red-700 dark:text-rose-400">{authErrors.terms}</p> : null}
                      <Button type="submit" full size="md" disabled={authBusy}>
                        Continue
                      </Button>
                    </form>
                  </>
                ) : (
                  <>
                    <h2 className="h3">{checkoutCopy.auth.title}</h2>
                    <p className="mt-1 small">{checkoutCopy.auth.body}</p>

                    {!referralCode ? (
                      <>
                        <Button variant="outline" full size="md" className="mt-3.5" onClick={handleGoogleAuth} disabled={authBusy}>
                          <GoogleMark />
                          {checkoutCopy.auth.googleCta}
                        </Button>

                        <div className="my-3.5 flex items-center gap-3">
                          <span className="h-px flex-1 bg-line dark:bg-slate-700" />
                          <span className="text-[12px] uppercase tracking-[0.08em] text-subtle dark:text-slate-400">or</span>
                          <span className="h-px flex-1 bg-line dark:bg-slate-700" />
                        </div>
                      </>
                    ) : null}

                    {!otpSent ? (
                      <form onSubmit={handleSendOtp} className={cn('space-y-3', referralCode && 'mt-3.5')}>
                        <Field
                          label={checkoutCopy.auth.emailLabel}
                          type="email"
                          value={authEmail}
                          onChange={(event) => setAuthEmail(event.target.value)}
                          error={authErrors.email}
                          autoComplete="email"
                        />
                        {referralCode ? (
                          <Field label="Referral code" value={referralCode} readOnly />
                        ) : null}
                        <Button type="submit" full size="md" disabled={authBusy}>
                          {checkoutCopy.auth.submitEmail}
                        </Button>
                      </form>
                    ) : (
                      <form onSubmit={handleVerifyOtp} className="space-y-3 fade-in">
                        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                          One-time code sent to <strong className="font-mono">{authEmail}</strong>. Enter any 6 digits in demo mode.
                        </p>
                        <Field
                          label={checkoutCopy.auth.otpLabel}
                          value={otp}
                          onChange={(event) => setOtp(event.target.value)}
                          placeholder="123456"
                          maxLength={6}
                          error={authErrors.otp}
                        />
                        <div className="flex items-center gap-3">
                          <Button type="button" variant="ghost" onClick={() => setOtpSent(false)}>
                            Edit email
                          </Button>
                          <Button type="submit" full size="md" disabled={authBusy}>
                            {checkoutCopy.auth.verifyOtpCta}
                          </Button>
                        </div>
                      </form>
                    )}
                  </>
                )}
              </div>
            ) : null}

            {step === 2 ? (
              <div className="fade-in grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,310px)] lg:items-start">
                <div className="min-w-0">
                  {fromEstimator && !editingConfig ? (
                    <div className="mb-4 rounded-2xl border border-emerald-200/90 bg-emerald-50/75 p-4 dark:border-emerald-400/30 dark:bg-emerald-500/10">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/80 pb-2.5 dark:border-emerald-400/20">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-300">
                            Ready from Order Estimator
                          </p>
                          <h2 className="h3 mt-0.5 text-ink dark:text-slate-100">Confirm your pre-configured order</h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingConfig(true)}
                          className="min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border border-slate-300/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/60 hover:text-ink dark:border-white/20 dark:bg-[#171A2E] dark:text-slate-200"
                        >
                          Edit configuration
                        </button>
                      </div>
                      <dl className="mt-3 grid grid-cols-2 gap-2.5 text-sm sm:grid-cols-4">
                        <div>
                          <dt className="text-xs text-slate-600 dark:text-slate-400">IP family</dt>
                          <dd className="mt-0.5 font-mono font-semibold text-ink dark:text-white">{protocol.toUpperCase()}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-600 dark:text-slate-400">Quantity</dt>
                          <dd className="mt-0.5 font-mono font-semibold text-ink dark:text-white num">
                            {quantity} IP{quantity > 1 ? 's' : ''}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-600 dark:text-slate-400">Duration</dt>
                          <dd className="mt-0.5 font-mono font-semibold text-ink dark:text-white num">
                            {months} {months === 1 ? 'month' : 'months'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-600 dark:text-slate-400">Brokers</dt>
                          <dd className="mt-0.5 font-medium text-ink dark:text-white">
                            {[primaryBrokerId, ...extraBrokerIds].map((id) => brokerName(id)).join(', ')}
                          </dd>
                        </div>
                      </dl>
                      {gstin || businessName ? (
                        <p className="mt-2.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                          GST Invoice: {[businessName, gstin].filter(Boolean).join(' · ')}
                        </p>
                      ) : null}
                      {requiresPan ? (
                        <div className="mt-3">
                          <Field
                            label={checkoutCopy.config.panLabel}
                            value={pan}
                            onChange={(event) => setPan(event.target.value.toUpperCase())}
                            placeholder="ABCDE1234F"
                            maxLength={10}
                          />
                        </div>
                      ) : null}
                      {configError ? (
                        <p className="mt-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200">
                          {configError}
                        </p>
                      ) : null}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/80 pt-3 dark:border-emerald-400/20">
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                          {availableStock} {protocol.toUpperCase()} available in stock
                        </span>
                        <Button type="button" size="md" onClick={goToPayment}>
                          Continue to payment →
                        </Button>
                      </div>
                    </div>
                  ) : null}

                  <div className={cn(fromEstimator && !editingConfig && 'hidden')}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="h3">{checkoutCopy.config.title}</h2>
                    <div className="flex items-center gap-3">
                      {fromEstimator ? (
                        <button
                          type="button"
                          onClick={() => setEditingConfig(false)}
                          className="text-xs font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300"
                        >
                          Done editing
                        </button>
                      ) : null}
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {availableStock} {protocol.toUpperCase()} available
                      </span>
                    </div>
                  </div>

                  <div className="mt-2">
                    <p className="mb-1 text-[12.5px] font-medium text-ink-700 dark:text-slate-200">
                      {checkoutCopy.config.protocolLabel}
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {plans.map((plan) => {
                        const isSelected = protocol === plan.id;
                        return (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => chooseProtocol(plan.id)}
                            aria-pressed={isSelected}
                            className={cn(
                              'group rounded-xl border p-2.5 text-left transition-all duration-200 ease-out active:scale-[0.99]',
                              isSelected
                                ? 'border-emerald-500/70 bg-mint/65 shadow-sm ring-1 ring-emerald-600/20 dark:border-emerald-400 dark:bg-emerald-500/15 dark:ring-emerald-400/30'
                                : 'border-line bg-white hover:border-emerald-500/40 dark:border-slate-700 dark:bg-[#111322] dark:hover:border-emerald-400/50',
                            )}
                          >
                            <span className="flex items-baseline justify-between gap-2">
                              <span className="flex items-center gap-2 text-[14px] font-semibold text-slate-900 dark:text-slate-100">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'grid h-4 w-4 place-items-center rounded-full border transition-colors',
                                    isSelected
                                      ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                                      : 'border-slate-300 dark:border-slate-600',
                                  )}
                                >
                                  {isSelected ? <span className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
                                </span>
                                {plan.name}
                              </span>
                              <span className="text-sm font-semibold text-slate-900 num dark:text-slate-100">
                                {formatInr(plan.monthlyInr)}/mo
                              </span>
                            </span>
                            <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-600 dark:text-slate-300">
                              {plan.tagline}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                              {plan.id === 'ipv4' ? '103.x.x.x · All listed brokers' : '2001:db8::x · IPv6-ready brokers'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <SelectField
                    label={checkoutCopy.config.brokerLabel}
                    value={primaryBrokerId}
                    onChange={(event) => {
                      const next = event.target.value;
                      setPrimaryBrokerId(next);
                      setExtraBrokerIds((ids) => ids.filter((id) => id !== next));
                    }}
                  >
                    {brokers.map((broker) => (
                      <option key={broker.id} value={broker.id}>
                        {broker.name}
                      </option>
                    ))}
                  </SelectField>

                  <SelectField
                    label={checkoutCopy.config.monthsLabel}
                    value={months}
                    onChange={(event) => setMonths(Number(event.target.value) as TermMonths)}
                  >
                    {terms.map((term) => (
                      <option key={term.months} value={term.months}>
                        {term.label}
                      </option>
                    ))}
                  </SelectField>
                </div>

                <div className="mt-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[12.5px] font-semibold text-slate-800 dark:text-slate-200">
                      {checkoutCopy.config.extraBrokersLabel}
                    </p>
                    <p className="text-[11.5px] text-slate-600 dark:text-slate-400">{checkoutCopy.config.extraBrokersHelp}</p>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {brokers
                      .filter((broker) => broker.id !== primaryBrokerId)
                      .map((broker) => {
                        const active = extraBrokerIds.includes(broker.id);
                        return (
                          <button
                            key={broker.id}
                            type="button"
                            onClick={() => toggleExtraBroker(broker.id)}
                            aria-pressed={active}
                            className={cn(
                              'rounded-lg border px-2.5 py-1 text-xs font-medium transition-all duration-200 ease-smooth active:scale-[0.98]',
                              active
                                ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-300 dark:hover:border-slate-500',
                            )}
                          >
                            {active ? '✓ ' : '+ '}
                            {broker.name}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Field
                    label={checkoutCopy.config.quantityLabel}
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(event) => {
                      const next = Math.max(1, Number(event.target.value));
                      setQuantity(next);
                      setConfigError(undefined);
                    }}
                    hint={checkoutCopy.config.businessHelp}
                  />
                  <label className="flex cursor-pointer items-center gap-2.5 pt-2 text-[12.5px] text-ink-700 dark:text-slate-200 sm:pt-5">
                    <input
                      type="checkbox"
                      checked={gstOptionalOpen}
                      onChange={(event) => setGstOptionalOpen(event.target.checked)}
                      className="h-4 w-4 rounded border-line text-green-700 focus:ring-green/20 dark:border-slate-600 dark:bg-[#111322]"
                    />
                    {checkoutCopy.config.businessTitle}
                  </label>
                </div>

                {gstOptionalOpen ? (
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2 fade-in">
                    <Field
                      label={checkoutCopy.config.businessNameLabel}
                      value={businessName}
                      onChange={(event) => setBusinessName(event.target.value)}
                      placeholder="Optional"
                    />
                    <Field
                      label={checkoutCopy.config.gstinLabel}
                      value={gstin}
                      onChange={(event) => setGstin(event.target.value.toUpperCase())}
                      placeholder="29ABCDE1234F1Z5"
                      maxLength={15}
                    />
                  </div>
                ) : null}

                {requiresPan ? (
                  <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/75 p-3 fade-in dark:border-sky-500/30 dark:bg-sky-500/15">
                    <p className="mb-2 text-xs font-medium text-sky-950 dark:text-sky-100">{checkoutCopy.config.panHelp}</p>
                    <Field
                      label={checkoutCopy.config.panLabel}
                      value={pan}
                      onChange={(event) => setPan(event.target.value.toUpperCase())}
                      placeholder="ABCDE1234F"
                      maxLength={10}
                    />
                  </div>
                ) : null}

                {overOrderCap ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
                    <span>{checkoutCopy.config.errors.perOrderCap(pricingConfig.perOrderMaxIps)}</span>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setQuantity(pricingConfig.perOrderMaxIps)}
                      >
                        {checkoutCopy.payment.backToCart}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => helpBot.open('Large bulk order')}
                      >
                        Contact support
                      </Button>
                    </div>
                  </div>
                ) : overStock ? (
                  <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
                    {checkoutCopy.config.errors.lowStock(availableStock, protocol)}
                  </div>
                ) : null}

                {configError ? (
                  <p className="mt-3 rounded-lg bg-red-50 px-3.5 py-2 text-xs text-red-700 dark:bg-rose-500/15 dark:text-rose-300">
                    {configError}
                  </p>
                ) : null}

                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200/75 pt-2.5 dark:border-white/10">
                    <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                      {checkoutCopy.config.back}
                    </Button>
                    <Button size="md" onClick={goToPayment}>
                      {checkoutCopy.config.next}
                    </Button>
                  </div>
                  </div>
                </div>

                {/* Live Obsidian Order Summary updating without page reload */}
                <aside className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white lg:sticky lg:top-[calc(var(--navbar-height)+1rem)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                  />
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                      Order summary
                    </span>
                    <span
                      key={protocol}
                      className="qb-digit-roll font-mono text-xs font-semibold text-white"
                    >
                      {protocol === 'ipv4' ? '103.x.x.x' : '2001:db8::x'}
                    </span>
                  </div>

                  <dl className="mt-2.5 space-y-2 text-[13px]">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-slate-300">Address family</dt>
                      <dd key={`plan-${protocol}`} className="qb-digit-roll text-right font-medium text-white">
                        {quote.planName}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-slate-300">Primary broker</dt>
                      <dd className="text-right font-medium text-white">{selectedBrokerName}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-slate-300">Brokers per IP</dt>
                      <dd className="text-right font-mono text-slate-200 num">
                        {1 + extraBrokerIds.length} ({extraBrokerIds.length} extra)
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-slate-300">Duration &amp; qty</dt>
                      <dd className="text-right font-mono text-slate-200 num">
                        {months} mo × {quantity} IP{quantity > 1 ? 's' : ''}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-2">
                      <dt className="shrink-0 text-slate-300">Subtotal</dt>
                      <dd key={`sub-${quote.subtotalInr}`} className="qb-digit-roll text-right font-mono text-white num">
                        {formatInr(quote.subtotalInr)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-slate-300">GST (18%)</dt>
                      <dd key={`gst-${quote.gstInr}`} className="qb-digit-roll text-right font-mono text-slate-200 num">
                        {formatInr(quote.gstInr)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-2.5">
                      <dt className="shrink-0 font-display font-semibold text-white">Total</dt>
                      <dd
                        key={`tot-${quote.totalInr}`}
                        className="qb-digit-roll text-right font-mono text-lg font-bold text-emerald-300 num"
                      >
                        {formatInr(quote.totalInr)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-xs leading-snug text-slate-300">
                    {protocol === 'ipv6' ? (
                      <>
                        Confirm <strong className="text-white">{selectedBrokerName}</strong> supports IPv6 whitelisting before paying (fees are non-refundable once allotted).
                      </>
                    ) : (
                      <>
                        {selectedBrokerName} supports IPv4. Single static IP used only by you, ready in minutes after payment.
                      </>
                    )}
                  </div>
                </aside>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.payment.title}</h2>

                <div className="mt-3 rounded-xl border border-line bg-paper/50 p-3.5 dark:border-slate-700 dark:bg-[#111322]/80">
                  <dl className="space-y-2 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-muted dark:text-slate-400">{checkoutCopy.payment.lines.plan}</dt>
                      <dd className="text-right font-medium text-ink dark:text-slate-100">
                        {displayedQuote.planName} · {displayedQuote.months} month
                        {displayedQuote.months > 1 ? 's' : ''}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-muted dark:text-slate-400">{checkoutCopy.payment.lines.brokers}</dt>
                      <dd className="text-right font-mono text-ink num dark:text-slate-100">
                        {extraBrokerIds.length === 0
                          ? '1'
                          : `${1 + extraBrokerIds.length} (${extraBrokerIds.length} extra)`}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-muted dark:text-slate-400">{checkoutCopy.payment.lines.quantity}</dt>
                      <dd className="text-right font-mono text-ink num dark:text-slate-100">{displayedQuote.quantity}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-line pt-2 dark:border-slate-700">
                      <dt className="shrink-0 text-muted dark:text-slate-400">{checkoutCopy.payment.lines.subtotal}</dt>
                      <dd className="text-right font-mono text-ink num dark:text-slate-100">{formatInr(displayedQuote.subtotalInr)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-muted dark:text-slate-400">{checkoutCopy.payment.lines.gst}</dt>
                      <dd className="text-right font-mono text-ink num dark:text-slate-100">{formatInr(displayedQuote.gstInr)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-line pt-2 h4 dark:border-slate-700">
                      <dt className="shrink-0">{checkoutCopy.payment.lines.total}</dt>
                      <dd className="text-right font-mono num">{formatInr(displayedQuote.totalInr)}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-3.5">
                  <p className="mb-1.5 text-[13px] font-medium text-ink-700 dark:text-slate-200">
                    {checkoutCopy.payment.methodLabel}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {checkoutCopy.payment.methods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        aria-pressed={paymentMethod === method.id}
                        className={cn(
                          'rounded-lg border px-3 py-2.5 text-center text-sm font-medium transition-all duration-200 ease-smooth',
                          paymentMethod === method.id
                            ? 'border-green-700/40 bg-mint/60 text-green-700 dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                            : 'border-line bg-white text-body hover:border-ink/25 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-200 dark:hover:border-slate-500',
                        )}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-[#111322]/70">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Demo checkout outcome preview
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['instant', 'Instant IP allotment'],
                        ['pending', 'Payment pending (30m)'],
                        ['delayed', 'Allotment delayed (48h SLA)'],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFulfillmentMode(mode)}
                        className={cn(
                          'rounded-lg border px-3 py-1 text-xs font-medium transition-colors',
                          fulfillmentMode === mode
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-200'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-[#171A2E] dark:text-slate-300 dark:hover:border-slate-500',
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {payError ? (
                  <p className="mt-3 rounded-lg bg-red-50 px-3.5 py-2 text-xs text-red-700 dark:bg-rose-500/15 dark:text-rose-300">{payError}</p>
                ) : null}

                <div className="mt-4 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(2)}>
                    {checkoutCopy.payment.back}
                  </Button>
                  <Button size="md" onClick={handlePay} disabled={paying}>
                    {paying ? checkoutCopy.payment.payingCta : checkoutCopy.payment.payCta}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 4 && order ? (
              <div className="fade-in">
                {fulfillmentMode === 'pending' ? (
                  <div className="space-y-3">
                    <h2 className="h3">Payment pending confirmation</h2>
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
                      {postClickCopy.paymentPending}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button type="button" onClick={() => setFulfillmentMode('instant')}>
                        Refresh status (show IP ready)
                      </Button>
                      <ButtonLink to={routes.dashboard} variant="outline">
                        {checkoutCopy.reveal.dashboardCta}
                      </ButtonLink>
                    </div>
                  </div>
                ) : fulfillmentMode === 'delayed' ? (
                  <div className="space-y-3">
                    <h2 className="h3">Allotment queued</h2>
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-950 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
                      {postClickCopy.allotmentDelayed}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button type="button" onClick={() => setFulfillmentMode('instant')}>
                        Preview IP ready state
                      </Button>
                      <ButtonLink to={routes.dashboard} variant="outline">
                        {checkoutCopy.reveal.dashboardCta}
                      </ButtonLink>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="h3">{checkoutCopy.reveal.title}</h2>
                    <p className="mt-1 small">
                      {postClickCopy.ipReadyTemplate(order.subscriptions[0].ip, selectedBrokerName)}
                    </p>

                    <div className="surface-dark mt-3 overflow-hidden rounded-xl p-4 text-white">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/75">
                            {checkoutCopy.reveal.labels.ip}
                          </p>
                          <p className="mt-0.5 font-mono text-lg num">{order.subscriptions[0].ip}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <CopyButton
                            value={order.subscriptions[0].ip}
                            label={checkoutCopy.reveal.copyCta}
                            copiedLabel={checkoutCopy.reveal.copiedCta}
                            className="border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => void copyAllDetails()}
                            className="rounded-md border border-emerald-400/40 bg-emerald-500/20 px-3 py-1.5 font-mono text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/30"
                          >
                            {allCopied ? checkoutCopy.reveal.copiedCta : checkoutCopy.reveal.copyAllCta}
                          </button>
                        </div>
                      </div>

                      <dl className="mt-3 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-3 sm:grid-cols-2">
                        {(
                          [
                            ['host', order.subscriptions[0].credential.host],
                            ['port', String(order.subscriptions[0].credential.port)],
                            ['username', order.subscriptions[0].credential.username],
                            ['password', order.subscriptions[0].credential.password],
                          ] as const
                        ).map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <dt className="text-[11px] uppercase tracking-[0.08em] text-white/75">
                                {checkoutCopy.reveal.labels[label]}
                              </dt>
                              <dd className="truncate font-mono text-[13px] text-white/95">{value}</dd>
                            </div>
                            <CopyButton
                              value={value}
                              label={checkoutCopy.reveal.copyCta}
                              copiedLabel={checkoutCopy.reveal.copiedCta}
                              className="border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white"
                            />
                          </div>
                        ))}
                      </dl>

                      <p className="mt-3 border-t border-white/15 pt-2.5 text-xs text-amber-200">
                        {checkoutCopy.reveal.revealWarning} · {checkoutCopy.reveal.emailedNote}
                      </p>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-3">
                      <ButtonLink to={`${routes.setupGuides}/${primaryBrokerId}`} size="md">
                        {checkoutCopy.reveal.guideCta(selectedBrokerName)} →
                      </ButtonLink>
                      <ButtonLink to={routes.dashboard} variant="outline" size="md">
                        {checkoutCopy.reveal.dashboardCta}
                      </ButtonLink>
                      <ButtonLink to={routes.getIp} variant="ghost" size="md">
                        {checkoutCopy.reveal.anotherCta}
                      </ButtonLink>
                    </div>
                  </>
                )}

                <p className="mt-3 footnote">
                  {user ? user.email : ''} · {order.reference}
                </p>
              </div>
            ) : null}
          </div>

          <p className="mt-2.5 text-center footnote">{pricingCopy.smallPrint}</p>
        </Reveal>
      </div>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z" />
    </svg>
  );
}
