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
    <section className="relative isolate flex flex-col justify-between overflow-hidden bg-[#05070d] text-white lg:h-[calc(100svh-var(--navbar-height))] lg:min-h-[540px]">
      {/* Subtle emerald ambient glow across upper canopy + protective contrast scrim behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[310px] bg-[radial-gradient(ellipse_62%_75%_at_50%_18%,rgba(5,7,13,0.92)_0%,rgba(5,7,13,0.58)_55%,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[280px] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(16,185,129,0.13),rgba(20,184,166,0.04)_55%,transparent_85%)]"
      />

      {/* Centered Upper Copy, CTAs, and Core Pillars */}
      <div className="relative z-20 mx-auto w-full max-w-4xl shrink-0 px-4 pb-2 pt-[clamp(0.65rem,1.9vh,1.65rem)] text-center sm:px-6">
        <Reveal className="flex flex-col items-center">
          <h1 className="font-display text-[clamp(1.72rem,min(2.8vw,4.3svh),2.95rem)] font-bold leading-[1.09] tracking-[-0.03em] text-white">
            <span className="block">{headline.line1}</span>
            <span className="mt-0.5 block sm:mt-1">
              {line2Parts.lead ? <span className="text-white">{line2Parts.lead} </span> : null}
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#84CC16] bg-clip-text text-transparent">
                {line2Parts.accent}
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-2 max-w-[56ch] text-center text-[clamp(0.84rem,0.78rem+0.22vw,1rem)] leading-[1.45] text-slate-200 sm:mt-2.5">
            {hero.sub}
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-3 flex w-full max-w-[300px] flex-col items-stretch justify-center gap-2.5 sm:mt-3.5 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to={hero.primaryCta.to}
              className="inline-flex min-h-[40px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-6 py-2 text-center text-[14px] font-semibold text-slate-950 shadow-[0_12px_28px_-10px_rgba(16,185,129,0.55)] transition-[background-color,transform] duration-200 ease-smooth hover:bg-emerald-400 active:translate-y-px sm:px-7 sm:text-[14.5px]"
            >
              {hero.primaryCta.label}
            </Link>
            <a
              href={hero.secondaryCta.to}
              onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
              className="inline-flex min-h-[40px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-[#05070d]/85 px-6 py-2 text-center text-[14px] font-medium text-slate-100 shadow-sm backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ease-smooth hover:border-emerald-400/55 hover:bg-white/[0.14] active:translate-y-px sm:px-7 sm:text-[14.5px]"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Core pillar eyebrow directly below CTA buttons */}
          <div
            aria-label="Core pillars"
            className="mt-2.5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-[#05070d]/85 px-4 py-1 backdrop-blur-sm sm:mt-3 sm:gap-x-4"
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

      {/* Full-bleed bottom-anchored architectural bridge: scales edge-to-edge on tall screens and caps bridge peak safely below the pillars on short Windows viewports */}
      <div aria-hidden="true" className="pointer-events-none relative z-10 w-full flex-1 min-h-0">
        <div
          className="relative aspect-[16/9] w-full lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[min(56.25vw,192%)] lg:w-auto lg:-translate-x-1/2"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 4%, rgba(0,0,0,1) 96%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 4%, rgba(0,0,0,1) 96%, rgba(0,0,0,0) 100%)',
          }}
        >
          <HeroAnimationSlot fit="contain" />
        </div>
      </div>
    </section>
  );
}
