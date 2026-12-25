import { useEffect, useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { checkoutCopy, postClickCopy, routes, seo } from '@/config/siteConfig';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Logo';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { ApiError } from '@/types';

/** /login — Google or one-time-code email sign-in, plus Google profile completion & referral arrival. */
export function LoginPage() {
  useDocumentMeta({ title: seo.login.title, description: seo.home.description });

  const { status, user, signInWithEmail, signInWithGoogle, completeProfile } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') ?? routes.dashboard;
  const referralCode = params.get('ref') ?? '';
  const inviterName = params.get('from') ?? 'A friend';

  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');
  const [gstin, setGstin] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; otp?: string; mobile?: string; terms?: string }>({});
  const [busy, setBusy] = useState(false);

  const needsProfileCompletion = status === 'authenticated' && user && !user.profileComplete;

  useEffect(() => {
    if (status === 'authenticated' && user?.profileComplete) {
      navigate(redirect, { replace: true });
    }
  }, [status, user?.profileComplete, navigate, redirect]);

  const handleSendOtp = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { email?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = checkoutCopy.auth.errors.email;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setOtpSent(true);
  };

  const handleVerifyOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp.trim())) {
      setErrors({ otp: checkoutCopy.auth.errors.otp });
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await signInWithEmail({ email: email.trim(), referralCode: referralCode || undefined });
    } catch (error) {
      setErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setBusy(false);
    }
  };

  const handleCompleteProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { mobile?: string; terms?: string } = {};
    if (!/^[+\d\s-]{10,15}$/.test(mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'Accept the Terms to continue.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    try {
      await completeProfile({
        mobile: mobile.trim(),
        gstin: gstin.trim() || undefined,
        termsAccepted: acceptedTerms,
      });
      navigate(redirect, { replace: true });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-fintech-hero bg-fintech-grid-light relative flex min-h-[calc(100svh-var(--navbar-height))] items-center justify-center overflow-hidden py-4 sm:py-6">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-24 -top-16 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-0 right-10 h-72 w-72 bg-sky-400/18"
        style={{ animationDelay: '-10s' }}
      />
      <div className="shell relative">
        <Reveal className="flex w-full justify-center">
          <div className="mx-auto w-full max-w-[400px]">
            <div className="text-center">
              <div className="mb-3 flex justify-center">
                <Logo variant="app" size="md" />
              </div>

              {referralCode ? (
                <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-left text-xs text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                  {postClickCopy.referralArrival(inviterName)}
                </div>
              ) : null}

              <h1 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink dark:text-white sm:text-[26px]">
                {needsProfileCompletion ? 'One more step' : 'Log in'}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {needsProfileCompletion ? postClickCopy.googleProfileStep : postClickCopy.signIn}
              </p>
            </div>

            <div className="mt-4">
              <div className="fx-card p-4 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.16)] sm:p-5">
                {needsProfileCompletion ? (
                  <form onSubmit={handleCompleteProfile} className="space-y-3">
                    <Field
                      label="Mobile number"
                      type="tel"
                      value={mobile}
                      onChange={(event) => setMobile(event.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      error={errors.mobile}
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
                    {errors.terms ? <p className="text-xs text-red-700 dark:text-rose-400">{errors.terms}</p> : null}
                    <Button type="submit" full size="md" disabled={busy}>
                      Continue
                    </Button>
                  </form>
                ) : (
                  <>
                    {!referralCode ? (
                      <>
                        <Button
                          variant="outline"
                          full
                          size="md"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await signInWithGoogle();
                            } finally {
                              setBusy(false);
                            }
                          }}
                        >
                          <GoogleMark />
                          {checkoutCopy.auth.googleCta}
                        </Button>

                        <div className="my-3.5 flex items-center gap-3">
                          <span className="h-px flex-1 bg-line dark:bg-slate-700" />
                          <span className="text-xs font-medium uppercase tracking-[0.08em] text-slate-600 dark:text-slate-400">or</span>
                          <span className="h-px flex-1 bg-line dark:bg-slate-700" />
                        </div>
                      </>
                    ) : null}

                    {!otpSent ? (
                      <form onSubmit={handleSendOtp} className="space-y-3">
                        <Field
                          label={checkoutCopy.auth.emailLabel}
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          error={errors.email}
                          autoComplete="email"
                        />
                        {referralCode ? (
                          <Field label="Referral code" value={referralCode} readOnly />
                        ) : null}
                        <Button type="submit" full size="md" disabled={busy}>
                          {checkoutCopy.auth.submitEmail}
                        </Button>
                      </form>
                    ) : (
                      <form onSubmit={handleVerifyOtp} className="space-y-3 fade-in">
                        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                          One-time code sent to <strong className="font-mono">{email}</strong>. Enter any 6 digits in demo mode.
                        </p>
                        <Field
                          label={checkoutCopy.auth.otpLabel}
                          value={otp}
                          onChange={(event) => setOtp(event.target.value)}
                          placeholder="123456"
                          maxLength={6}
                          error={errors.otp}
                        />
                        <div className="flex items-center gap-3">
                          <Button type="button" variant="ghost" onClick={() => setOtpSent(false)}>
                            Edit email
                          </Button>
                          <Button type="submit" full size="md" disabled={busy}>
                            {checkoutCopy.auth.verifyOtpCta}
                          </Button>
                        </div>
                      </form>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-0.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-mono">K&amp;I Wealth Tech Private Limited</span>
              <span className="font-display font-semibold uppercase tracking-[0.09em]">COMPLIANT. RELIABLE. SECURE. FAST.</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z" />
    </svg>
  );
}
