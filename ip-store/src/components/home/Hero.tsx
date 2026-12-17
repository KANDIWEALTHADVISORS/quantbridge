import { Link } from 'react-router-dom';
import { hero } from '@/config/siteConfig';
import { Reveal } from '@/components/ui/Reveal';
import { HeroAnimationSlot } from '@/components/home/HeroAnimationSlot';

export function Hero() {
  const headline = hero.headline[hero.activeHeadline];

  const scrollToAndHighlight = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    cardId?: string,
  ) => {
    const target = document.getElementById(cardId ?? targetId) ?? document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${targetId}`);
    window.dispatchEvent(new CustomEvent('quantbridge:highlight', { detail: cardId ?? targetId }));
  };

  return (
    <section className="relative isolate flex flex-col justify-between overflow-hidden border-b border-slate-900/20 bg-[#080D1B] text-slate-50">
      {/* Subtle teal-green top atmospheric glow behind centered hero copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_62%_56%_at_50%_0%,rgba(16,185,129,0.16),rgba(20,184,166,0.08)_46%,transparent_76%)]"
      />

      {/* Top Zone — 2-Column Desktop Split (Left copy/CTAs, Right IP status card) */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pb-6 pt-12 sm:px-6 sm:pb-8 sm:pt-16 lg:pb-6 lg:pt-20">
        <Reveal className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12">
          {/* Left Column — Left-Aligned Copy & CTAs */}
          <div className="flex flex-col items-start text-left">
            {/* Eyebrow anchor links — each word links to its card inside #why-quantbridge */}
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1">
              {hero.eyebrow.map((word) => (
                <a
                  key={word.label}
                  href={word.anchor}
                  onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1), word.cardId)}
                  className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400 transition-colors duration-200 ease-smooth hover:text-emerald-300 sm:text-[12px]"
                >
                  {word.label}
                </a>
              ))}
            </div>

            {/* Bold Display Headline with Green Second Line */}
            <h1 className="h1 mt-4 max-w-[18ch] text-left text-white sm:mt-5">
              <span className="block text-white">{headline.line1}</span>
              <span className="mt-1.5 block text-emerald-400">
                {headline.line2}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-4 max-w-[54ch] text-left text-[15px] leading-[1.65] text-slate-300 sm:mt-5 sm:text-[17.5px]">
              {hero.sub}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                to={hero.primaryCta.to}
                className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl bg-emerald-500 px-6 py-3 text-center text-[15px] font-semibold text-slate-950 shadow-[0_12px_30px_-8px_rgba(16,185,129,0.5)] transition-all duration-200 ease-smooth hover:bg-emerald-400 hover:shadow-[0_16px_36px_-8px_rgba(16,185,129,0.62)] active:scale-[0.99] sm:whitespace-nowrap sm:px-7 sm:py-3.5"
              >
                {hero.primaryCta.label}
              </Link>
              <a
                href={hero.secondaryCta.to}
                onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
                className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl border border-white/15 bg-[#111322]/85 px-6 py-3 text-center text-[15px] font-medium text-slate-100 backdrop-blur-md transition-all duration-200 ease-smooth hover:border-emerald-400/50 hover:bg-white/[0.1] hover:text-white active:scale-[0.99] sm:whitespace-nowrap sm:px-7 sm:py-3.5"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            {/* Micro-copy Trust Strip */}
            <a
              href="#pricing"
              onClick={(event) => scrollToAndHighlight(event, 'pricing')}
              className="group mt-5 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 text-left text-xs font-medium text-slate-300 transition-colors duration-200 ease-smooth hover:text-white sm:mt-6 sm:gap-x-3 sm:text-[13.5px]"
            >
              {hero.trustStrip.map((item, index) => (
                <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                  ) : null}
                  <span className="num underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-400/60">
                    {item}
                  </span>
                </span>
              ))}
            </a>
          </div>

          {/* Right Column — Dashboard-Style Static IP Status Card */}
          <div className="w-full max-w-md lg:ml-auto lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#111322]/95 p-5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[border-color,box-shadow] duration-150 ease-out hover:border-emerald-400/50 hover:shadow-[0_0_0_1px_rgba(52,211,153,0.28),0_20px_48px_-14px_rgba(16,185,129,0.22)] sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
              />
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-xl font-semibold tracking-tight text-white num sm:text-2xl">
                    {hero.card.ip}
                  </span>
                </div>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  Active
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Allocation</dt>
                  <dd className="font-medium text-slate-100">{hero.card.lines[0]}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Broker whitelist</dt>
                  <dd className="font-semibold text-emerald-400">{hero.card.lines[1]}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <dt className="text-slate-400">Lease period</dt>
                  <dd className="font-mono text-xs font-medium text-slate-200 num">{hero.card.validTill}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom Zone — Full-Width Looping Isometric Bridge Animation Closely Framed Below Hero */}
      <div className="relative z-10 -mt-6 h-[215px] w-full overflow-hidden min-[440px]:h-[245px] sm:-mt-10 sm:h-[290px] md:-mt-14 md:h-[330px] lg:-mt-16 lg:h-[365px]">
        <HeroAnimationSlot />

        {/* Soft top feather so upper tower edges blend smoothly into the dark hero backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#080D1B] via-[#080D1B]/55 to-transparent sm:h-20"
        />
      </div>
    </section>
  );
}
