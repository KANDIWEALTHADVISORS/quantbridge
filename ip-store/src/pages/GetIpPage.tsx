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
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {STEP_TITLES.map((title, index) => {
        const number = (index + 1) as Step;
        const state = number === step ? 'current' : number < step ? 'done' : 'todo';
        return (
          <li key={title} className="flex items-center gap-3">
            <span
              className={cn(
                'flex items-center gap-2 text-sm font-medium transition-colors duration-200 ease-smooth',
                state === 'current' && 'text-slate-900',
                state === 'done' && 'text-green-700',
                state === 'todo' && 'text-slate-600',
              )}
            >
              <span
                className={cn(
                  'grid h-7 w-7 place-items-center rounded-full border text-sm transition-colors duration-200 ease-smooth',
                  state === 'current' && 'border-ink bg-ink text-white',
                  state === 'done' && 'border-mint-300 bg-mint text-green-700',
                  state === 'todo' && 'border-line bg-white text-slate-600',
                )}
              >
                {state === 'done' ? '✓' : number}
              </span>
              {title}
            </span>
            {index < STEP_TITLES.length - 1 ? <span aria-hidden="true" className="h-px w-6 bg-line" /> : null}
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
  const inviterName = params.get('from') ?? '[Name]';

  const [step, setStep] = useState<Step>(1);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [authErrors, setAuthErrors] = useState<{
    name?: string;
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

  /** Keeps /get-ip/:protocol in step with the selection, so the URL is shareable. */
  const chooseProtocol = (next: IpProtocol) => {
    setProtocol(next);
    const query = new URLSearchParams(params);
    query.delete('protocol');
    const search = query.toString();
    navigate(`/get-ip/${next}${search ? `?${search}` : ''}`, { replace: true });
  };
  const [months, setMonths] = useState<TermMonths>(() => {
    const parsed = Number(params.get('months'));
    return ([1, 3, 6, 12] as number[]).includes(parsed) ? (parsed as TermMonths) : 1;
  });
  const [quantity, setQuantity] = useState(() => Math.max(1, Number(params.get('quantity') ?? 1)));
  const [primaryBrokerId, setPrimaryBrokerId] = useState(brokers[0].id);
  const [extraBrokerIds, setExtraBrokerIds] = useState<string[]>(() => {
    const requested = Math.max(1, Math.min(brokers.length, Math.trunc(Number(params.get('brokers') ?? 1)) || 1));
    return requested > 1 ? brokers.slice(1, requested).map((b) => b.id) : [];
  });
  const [gstOptionalOpen, setGstOptionalOpen] = useState(
    params.get('business') === '1' || Boolean(params.get('gstin')),
  );
  const [businessName, setBusinessName] = useState('');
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
    const errors: { name?: string; email?: string } = {};
    if (authName.trim().length < 2) errors.name = checkoutCopy.auth.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail)) errors.email = checkoutCopy.auth.errors.email;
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
        name: authName.trim(),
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
    <section className="bg-fintech-hero bg-fintech-grid-light relative overflow-hidden py-12 sm:py-16">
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
        <Reveal className="w-full max-w-[920px]">
          <h1 className="h1">{checkoutCopy.h1}</h1>
          <p className="mt-2.5 body">{checkoutCopy.intro}</p>

          <div className="mt-7">
            <Stepper step={step} />
          </div>

          <div className="fx-card mt-6 p-5 sm:p-7">
            {step === 1 ? (
              <div className="fade-in">
                {referralCode ? (
                  <p className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
                    {postClickCopy.referralArrival(inviterName)}
                  </p>
                ) : null}

                {needsProfileCompletion ? (
                  <>
                    <h2 className="h3">One more step</h2>
                    <p className="mt-1.5 small">{postClickCopy.googleProfileStep}</p>
                    <form onSubmit={handleCompleteProfile} className="mt-5 space-y-4">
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
                      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/25"
                        />
                        <span>
                          I accept the{' '}
                          <SmartLink to={routes.terms} className="link-underline text-sm">
                            Master IP Address Leasing Agreement (Terms)
                          </SmartLink>
                          .
                        </span>
                      </label>
                      {authErrors.terms ? <p className="text-xs text-red-700">{authErrors.terms}</p> : null}
                      <Button type="submit" full size="lg" disabled={authBusy}>
                        Continue
                      </Button>
                    </form>
                  </>
                ) : (
                  <>
                    <h2 className="h3">{checkoutCopy.auth.title}</h2>
                    <p className="mt-1.5 small">{checkoutCopy.auth.body}</p>

                    <Button variant="outline" full size="lg" className="mt-5" onClick={handleGoogleAuth} disabled={authBusy}>
                      <GoogleMark />
                      {checkoutCopy.auth.googleCta}
                    </Button>

                    <div className="my-5 flex items-center gap-3">
                      <span className="h-px flex-1 bg-line" />
                      <span className="text-[12px] uppercase tracking-[0.08em] text-subtle">or</span>
                      <span className="h-px flex-1 bg-line" />
                    </div>

                    {!otpSent ? (
                      <form onSubmit={handleSendOtp} className="space-y-4">
                        <Field
                          label={checkoutCopy.auth.nameLabel}
                          value={authName}
                          onChange={(event) => setAuthName(event.target.value)}
                          error={authErrors.name}
                          autoComplete="name"
                        />
                        <Field
                          label={checkoutCopy.auth.emailLabel}
                          type="email"
                          value={authEmail}
                          onChange={(event) => setAuthEmail(event.target.value)}
                          error={authErrors.email}
                          autoComplete="email"
                        />
                        <Button type="submit" full size="lg" disabled={authBusy}>
                          {checkoutCopy.auth.submitEmail}
                        </Button>
                      </form>
                    ) : (
                      <form onSubmit={handleVerifyOtp} className="space-y-4 fade-in">
                        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-950">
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
                          <Button type="submit" full size="lg" disabled={authBusy}>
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
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.config.title}</h2>

                <div className="mt-5">
                  <p className="mb-2 text-[14px] font-medium text-ink-700">
                    {checkoutCopy.config.protocolLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {plans.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => chooseProtocol(plan.id)}
                        aria-pressed={protocol === plan.id}
                        className={cn(
                          'rounded-xl border p-4 text-left transition-all duration-200 ease-out',
                          protocol === plan.id
                            ? 'border-emerald-500/60 bg-mint/60 ring-1 ring-emerald-600/20'
                            : 'border-line bg-white hover:border-emerald-500/40',
                        )}
                      >
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-[15px] font-semibold text-slate-900">{plan.name}</span>
                          <span className="text-sm font-medium text-slate-900 num">{formatInr(plan.monthlyInr)}/mo</span>
                        </span>
                        <span className="mt-1 block text-sm leading-snug text-slate-600">{plan.tagline}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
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

                <div className="mt-5">
                  <p className="mb-1.5 text-sm font-semibold text-slate-800">
                    {checkoutCopy.config.extraBrokersLabel}
                  </p>
                  <p className="mb-2.5 text-sm text-slate-600">{checkoutCopy.config.extraBrokersHelp}</p>
                  <div className="flex flex-wrap gap-2">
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
                              'rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ease-smooth active:scale-[0.98]',
                              active
                                ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300',
                            )}
                          >
                            {active ? '✓ ' : '+ '}
                            {broker.name}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
                  <label className="mt-6 flex cursor-pointer items-start gap-2.5 text-[14px] text-ink-700">
                    <input
                      type="checkbox"
                      checked={gstOptionalOpen}
                      onChange={(event) => setGstOptionalOpen(event.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
                    />
                    {checkoutCopy.config.businessTitle}
                  </label>
                </div>

                {gstOptionalOpen ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 fade-in">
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
                  <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/75 p-4 fade-in">
                    <p className="mb-3 text-sm font-medium text-sky-950">{checkoutCopy.config.panHelp}</p>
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
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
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
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
                    {checkoutCopy.config.errors.lowStock(availableStock, protocol)}
                  </div>
                ) : null}

                {configError ? (
                  <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">
                    {configError}
                  </p>
                ) : null}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    {checkoutCopy.config.back}
                  </Button>
                  <Button size="lg" onClick={goToPayment}>
                    {checkoutCopy.config.next}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.payment.title}</h2>

                <div className="mt-5 rounded-xl border border-line bg-paper/50 p-4">
                  <dl className="space-y-2.5 text-[14.5px]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.plan}</dt>
                      <dd className="text-right font-medium">
                        {displayedQuote.planName} · {displayedQuote.months} month
                        {displayedQuote.months > 1 ? 's' : ''}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.brokers}</dt>
                      <dd className="num">
                        {extraBrokerIds.length === 0
                          ? '1'
                          : `${1 + extraBrokerIds.length} (${extraBrokerIds.length} extra)`}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.quantity}</dt>
                      <dd className="num">{displayedQuote.quantity}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5">
                      <dt className="text-muted">{checkoutCopy.payment.lines.subtotal}</dt>
                      <dd className="num">{formatInr(displayedQuote.subtotalInr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.gst}</dt>
                      <dd className="num">{formatInr(displayedQuote.gstInr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5 h4">
                      <dt>{checkoutCopy.payment.lines.total}</dt>
                      <dd className="num">{formatInr(displayedQuote.totalInr)}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-[14px] font-medium text-ink-700">
                    {checkoutCopy.payment.methodLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {checkoutCopy.payment.methods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        aria-pressed={paymentMethod === method.id}
                        className={cn(
                          'rounded-lg border px-3 py-3 text-[14.5px] font-medium transition-all duration-200 ease-smooth',
                          paymentMethod === method.id
                            ? 'border-green-700/40 bg-mint/60 text-green-700'
                            : 'border-line bg-white text-body hover:border-ink/25',
                        )}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {payError ? (
                  <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">{payError}</p>
                ) : null}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(2)}>
                    {checkoutCopy.payment.back}
                  </Button>
                  <Button size="lg" onClick={handlePay} disabled={paying}>
                    {paying ? checkoutCopy.payment.payingCta : checkoutCopy.payment.payCta}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 4 && order ? (
              <div className="fade-in">
                {fulfillmentMode === 'pending' ? (
                  <div className="space-y-4">
                    <h2 className="h3">Payment pending confirmation</h2>
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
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
                  <div className="space-y-4">
                    <h2 className="h3">Allotment queued</h2>
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-5 text-sm leading-relaxed text-sky-950">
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
                    <p className="mt-1.5 small">
                      {postClickCopy.ipReadyTemplate(order.subscriptions[0].ip, selectedBrokerName)}
                    </p>

                    <div className="surface-dark mt-5 overflow-hidden rounded-xl p-5 text-white">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/75">
                            {checkoutCopy.reveal.labels.ip}
                          </p>
                          <p className="mt-1 font-mono text-[20px] num">{order.subscriptions[0].ip}</p>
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

                      <dl className="mt-5 grid gap-3 border-t border-white/15 pt-4 sm:grid-cols-2">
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
                              <dt className="text-[12px] uppercase tracking-[0.08em] text-white/75">
                                {checkoutCopy.reveal.labels[label]}
                              </dt>
                              <dd className="truncate font-mono text-[14px] text-white/95">{value}</dd>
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

                      <p className="mt-4 border-t border-white/15 pt-3 text-sm text-amber-200">
                        {checkoutCopy.reveal.revealWarning} · {checkoutCopy.reveal.emailedNote}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <ButtonLink to={`${routes.setupGuides}/${primaryBrokerId}`} size="lg">
                        {checkoutCopy.reveal.guideCta(selectedBrokerName)} →
                      </ButtonLink>
                      <ButtonLink to={routes.dashboard} variant="outline" size="lg">
                        {checkoutCopy.reveal.dashboardCta}
                      </ButtonLink>
                      <ButtonLink to={routes.getIp} variant="ghost" size="lg">
                        {checkoutCopy.reveal.anotherCta}
                      </ButtonLink>
                    </div>
                  </>
                )}

                <p className="mt-4 footnote">
                  {user ? user.email : ''} · {order.reference}
                </p>
              </div>
            ) : null}
          </div>

          <p className="mt-5 footnote">{pricingCopy.smallPrint}</p>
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
