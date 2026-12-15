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

      {/* Top Zone — All Hero Text & CTAs Centered and Completely Unobstructed */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-2 pt-14 sm:px-6 sm:pb-2 sm:pt-20 lg:pb-2 lg:pt-24">
        <Reveal className="flex flex-col items-center text-center">
          {/* Eyebrow anchor line */}
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {hero.eyebrow.map((word, index) => (
              <span key={word.label} className="inline-flex items-center gap-2">
                <a
                  href={word.anchor}
                  onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1), word.cardId)}
                  className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400 transition-colors duration-200 ease-smooth hover:text-emerald-300 sm:text-[11.5px]"
                >
                  {word.label}
                </a>
                {index < hero.eyebrow.length - 1 ? (
                  <span aria-hidden="true" className="text-[11px] text-slate-600">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          {/* Centered Bold Display Headline with Green Second Line */}
          <h1 className="h1 mt-4 max-w-[18ch] text-center text-white sm:mt-5">
            <span className="block text-white">{headline.line1}</span>
            <span className="mt-1 block text-emerald-400">
              {headline.line2}
            </span>
          </h1>

          {/* Centered Subheadline */}
          <p className="mt-4 max-w-[56ch] text-center text-[15px] leading-[1.65] text-slate-300 sm:mt-5 sm:text-[17.5px]">
            {hero.sub}
          </p>

          {/* Centered Primary & Secondary CTA Buttons */}
          <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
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

          {/* Centered Trust Strip */}
          <a
            href="#pricing"
            onClick={(event) => scrollToAndHighlight(event, 'pricing')}
            className="group mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400 transition-colors duration-200 ease-smooth hover:text-slate-200 sm:mt-6 sm:gap-x-3 sm:text-[13.5px]"
          >
            {hero.trustStrip.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-slate-600">
                    /
                  </span>
                ) : null}
                <span className="num underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-400/60">
                  {item}
                </span>
              </span>
            ))}
          </a>

          {/* Live masked static-IP status preview bar */}
          <div className="mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-xl border border-white/15 bg-[#111322]/90 px-4 py-2 text-xs text-slate-200 shadow-sm backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-white num">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {hero.card.ip}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{hero.card.lines[0]}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-medium text-emerald-400">{hero.card.lines[1]}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono text-slate-400 num">{hero.card.validTill}</span>
          </div>
        </Reveal>
      </div>

      {/* Bottom Zone — Full-Width Looping Isometric Bridge Animation Closely Framed Below Buttons */}
      <div className="relative z-10 -mt-10 h-[225px] w-full overflow-hidden min-[440px]:h-[255px] sm:-mt-16 sm:h-[305px] md:-mt-20 md:h-[345px] lg:-mt-24 lg:h-[385px]">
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
