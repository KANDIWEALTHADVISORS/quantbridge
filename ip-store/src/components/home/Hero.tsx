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

  const line2Parts = headline.line2.includes('Ready in minutes.')
    ? {
        lead: headline.line2.replace('Ready in minutes.', '').trim(),
        accent: 'Ready in minutes.',
      }
    : { lead: '', accent: headline.line2 };

  return (
    <section className="relative isolate flex flex-col items-center justify-between overflow-hidden bg-[#05070d] text-white lg:h-[calc(100svh-var(--navbar-height))] lg:min-h-[540px]">
      {/* Subtle emerald ambient glow across upper canopy matching GIF tone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(16,185,129,0.13),rgba(20,184,166,0.04)_55%,transparent_85%)]"
      />

      {/* Centered Upper Copy, CTAs, and Core Pillars kept compact so the animation fills the remaining viewport height cleanly on Windows 125%/150% and macOS */}
      <div className="relative z-20 mx-auto w-full max-w-5xl shrink-0 px-4 pb-1 pt-[clamp(0.55rem,1.4vh,1.15rem)] text-center sm:px-6">
        <Reveal className="flex flex-col items-center">
          {/* Crisp 2-line Display Headline on desktop */}
          <h1 className="font-display text-[clamp(1.65rem,2.45vw,2.7rem)] font-bold leading-[1.09] tracking-[-0.03em] text-white">
            <span className="block">{headline.line1}</span>
            <span className="mt-0.5 block sm:mt-1">
              {line2Parts.lead ? <span className="text-white">{line2Parts.lead} </span> : null}
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#84CC16] bg-clip-text text-transparent">
                {line2Parts.accent}
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-1.5 max-w-[58ch] text-center text-[clamp(0.84rem,0.78rem+0.2vw,0.98rem)] leading-[1.45] text-slate-200 sm:mt-2">
            {hero.sub}
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-2.5 flex w-full max-w-[300px] flex-col items-stretch justify-center gap-2 sm:mt-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link
              to={hero.primaryCta.to}
              className="inline-flex min-h-[40px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-5 py-2 text-center text-[14px] font-semibold text-slate-950 shadow-[0_12px_28px_-10px_rgba(16,185,129,0.55)] transition-[background-color,transform] duration-200 ease-smooth hover:bg-emerald-400 active:translate-y-px sm:px-6 sm:text-[14.5px]"
            >
              {hero.primaryCta.label}
            </Link>
            <a
              href={hero.secondaryCta.to}
              onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
              className="inline-flex min-h-[40px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-[#0B1221]/90 px-5 py-2 text-center text-[14px] font-medium text-slate-100 shadow-sm backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ease-smooth hover:border-emerald-400/55 hover:bg-white/[0.14] active:translate-y-px sm:px-6 sm:text-[14.5px]"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Core pillar eyebrow directly below CTA buttons */}
          <div
            aria-label="Core pillars"
            className="mt-2 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-[#05070d]/85 px-4 py-1 backdrop-blur-sm sm:mt-2.5 sm:gap-x-4"
          >
            {hero.eyebrow.map((word) => (
              <a
                key={word.label}
                href={word.anchor}
                onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1), word.cardId)}
                className="font-display text-[11px] font-bold uppercase tracking-[0.16em] bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#84CC16] bg-clip-text text-transparent transition-opacity duration-150 ease-smooth hover:opacity-80 sm:text-[11.5px]"
              >
                {word.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Responsive uncropped 16:9 animation stage auto-fitting exact remaining height across Windows laptops, tablets, and macOS */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-1 flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-[#05070d] px-2 pb-2 sm:px-4 lg:mt-0 lg:pb-3"
      >
        <div
          className="relative flex aspect-[16/9] w-full max-w-[920px] items-center justify-center lg:aspect-auto lg:h-full lg:max-w-[1160px]"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 96% 94% at 50% 50%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.85) 90%, rgba(0,0,0,0) 100%)',
            maskImage:
              'radial-gradient(ellipse 96% 94% at 50% 50%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.85) 90%, rgba(0,0,0,0) 100%)',
          }}
        >
          <HeroAnimationSlot fit="contain" />
        </div>
      </div>
    </section>
  );
}
