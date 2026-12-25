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
    <section className="relative isolate flex flex-col items-center justify-between overflow-hidden bg-[#060913] text-white lg:min-h-[calc(100svh-var(--navbar-height))] lg:justify-start">
      {/* Subtle emerald ambient glow across upper canopy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_85%_60%_at_50%_0%,rgba(16,185,129,0.14),rgba(20,184,166,0.05)_55%,transparent_85%)]"
      />

      {/* Desktop full-bleed background GIF animation aligned cleanly beneath CTAs & pillars across 16:9 & 16:10 viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-4 z-0 hidden overflow-hidden lg:top-4 lg:block"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 96% 90% at 50% 66%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.92) 76%, rgba(0,0,0,0.22) 96%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(ellipse 96% 90% at 50% 66%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.92) 76%, rgba(0,0,0,0.22) 96%, rgba(0,0,0,0) 100%)',
        }}
      >
        <HeroAnimationSlot />
      </div>

      {/* Desktop wide smooth readability scrim protecting headline, CTAs, and pillar strip without dimming the lower fiber bridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden bg-[linear-gradient(180deg,rgba(6,9,19,0.9)_0%,rgba(6,9,19,0.72)_34%,rgba(6,9,19,0.34)_50%,rgba(6,9,19,0.06)_72%,rgba(6,9,19,0.24)_100%)] lg:block"
      />

      {/* Centered Upper-Aligned Copy, CTAs, and Core Pillars below buttons */}
      <div className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-2 pt-[clamp(0.75rem,2vh,1.75rem)] text-center sm:px-6 sm:pb-4 lg:pb-[clamp(6.5rem,17svh,12rem)] lg:pt-[clamp(0.75rem,2vh,1.75rem)]">
        <Reveal className="flex flex-col items-center">
          {/* Bold Display Headline with QuantBridge logo bridge-green gradient on accent phrase */}
          <h1 className="font-display text-[clamp(1.9rem,3.4vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
            <span className="block">{headline.line1}</span>
            <span className="mt-1 block sm:mt-1.5">
              {line2Parts.lead ? <span className="text-white">{line2Parts.lead} </span> : null}
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#84CC16] bg-clip-text text-transparent">
                {line2Parts.accent}
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-2 max-w-[54ch] text-center text-[clamp(0.875rem,0.8rem+0.24vw,1.03rem)] leading-[1.5] text-slate-200 sm:mt-3">
            {hero.sub}
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-3 flex w-full max-w-[300px] flex-col items-stretch justify-center gap-2.5 sm:mt-4 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to={hero.primaryCta.to}
              className="inline-flex min-h-[42px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-6 py-2.5 text-center text-[14px] font-semibold text-slate-950 shadow-[0_12px_28px_-10px_rgba(16,185,129,0.55)] transition-[background-color,transform] duration-200 ease-smooth hover:bg-emerald-400 active:translate-y-px sm:px-7 sm:text-[15px]"
            >
              {hero.primaryCta.label}
            </Link>
            <a
              href={hero.secondaryCta.to}
              onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
              className="inline-flex min-h-[42px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-[#0B1221]/90 px-6 py-2.5 text-center text-[14px] font-medium text-slate-100 shadow-sm backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ease-smooth hover:border-emerald-400/55 hover:bg-white/[0.14] active:translate-y-px sm:px-7 sm:text-[15px]"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Core pillar eyebrow placed cleanly below CTA buttons inside subtle dark pill backdrop so bridge beams never wash over FAST. */}
          <div
            aria-label="Core pillars"
            className="mt-3 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-[#060913]/75 px-4 py-1 backdrop-blur-sm sm:mt-3.5 sm:gap-x-4"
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

      {/* Mobile & tablet dedicated uncropped full-width animation stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-2 w-full overflow-hidden bg-[#060913] sm:mt-4 lg:hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,1) 92%, rgba(0,0,0,0.85) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,1) 92%, rgba(0,0,0,0.85) 100%)',
        }}
      >
        <div className="mx-auto w-full max-w-[920px] aspect-[16/9]">
          <HeroAnimationSlot fit="contain" />
        </div>
      </div>
    </section>
  );
}
