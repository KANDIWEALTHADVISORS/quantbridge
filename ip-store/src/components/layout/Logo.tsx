import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { brand, routes } from '@/config/siteConfig';
import { useTheme } from '@/context/ThemeContext';

interface LogoProps {
  /**
   * Surface background where the logo is placed:
   * - 'auto': adapts to the current theme (light surface in light mode -> quantbridge-light.svg; dark surface in dark mode -> quantbridge-dark.svg)
   * - 'light': placed on light (#F8FAFC / white) surface -> uses quantbridge-light.svg / quantbridge-app-light.svg
   * - 'dark': placed on dark (#111322 / dark navy) surface -> uses quantbridge-dark.svg / quantbridge-app-dark.svg
   */
  tone?: 'auto' | 'light' | 'dark';
  variant?: 'primary' | 'app';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  decorative?: boolean;
  className?: string;
}

/**
 * Official QuantBridge SVG brand lockup (289 x 58 aspect ratio).
 * Follows exact surface mapping:
 * - `quantbridge-light.svg` on light (#F8FAFC) surfaces
 * - `quantbridge-dark.svg` on dark (#111322) surfaces
 * - `quantbridge-app-light.svg` on light (#F8FAFC) surfaces
 * - `quantbridge-app-dark.svg` on dark (#111322) surfaces
 */
export function Logo({
  tone = 'auto',
  variant = 'primary',
  size = 'md',
  showTagline = false,
  decorative = false,
  className,
}: LogoProps) {
  const { isDark } = useTheme();
  // 'dark' = placed on dark surface (uses dark-surface assets with light ink)
  // 'light' = placed on light surface (uses light-surface assets with dark ink)
  // 'auto' = adapts to dark mode state
  const isDarkSurface = tone === 'dark' || (tone === 'auto' && isDark);

  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const src =
    variant === 'app'
      ? isDarkSurface
        ? '/assets/logos/quantbridge-app-dark.svg'
        : '/assets/logos/quantbridge-app-light.svg'
      : isDarkSurface
        ? '/assets/logos/quantbridge-dark.svg'
        : '/assets/logos/quantbridge-light.svg';

  const widthClass =
    size === 'sm' ? 'w-[132px] sm:w-[144px]' : size === 'lg' ? 'w-[176px] sm:w-[196px]' : 'w-[142px] sm:w-[152px] xl:w-[164px]';

  return (
    <Link
      to={routes.home}
      onClick={handleClick}
      className={cn(
        'group inline-flex shrink-0 cursor-pointer flex-col rounded-lg px-4 py-3 sm:px-5 sm:py-3.5 leading-none focus-visible:outline-none',
        className,
      )}
      aria-label={`${brand.name} — ${brand.tagline}`}
    >
      <img
        src={src}
        alt={decorative ? '' : 'QuantBridge'}
        width={289}
        height={58}
        className={cn(widthClass, 'min-w-[120px] h-auto')}
      />
      {showTagline ? (
        <span
          className={cn(
            'mt-1 whitespace-nowrap font-display text-[8.5px] font-semibold uppercase tracking-[0.08em] leading-none sm:text-[9px]',
            isDarkSurface ? 'text-slate-400' : 'text-slate-600',
          )}
        >
          {brand.tagline}
        </span>
      ) : null}
    </Link>
  );
}
