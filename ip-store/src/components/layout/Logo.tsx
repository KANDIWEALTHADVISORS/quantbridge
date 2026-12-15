import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { brand, routes } from '@/config/siteConfig';
import { useTheme } from '@/context/ThemeContext';

interface LogoProps {
  /** 'auto' matches the active theme; 'dark' means dark artwork for light surfaces; 'light' means white artwork for dark surfaces. */
  tone?: 'auto' | 'dark' | 'light';
  variant?: 'primary' | 'app';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  decorative?: boolean;
  className?: string;
}

/**
 * Official QuantBridge SVG brand lockup (289 x 58 aspect ratio).
 * Uses `quantbridge-light` on light (#F8FAFC / white) surfaces and `quantbridge-dark` on dark (#0A0F1E) surfaces.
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
  const resolvedTone: 'dark' | 'light' =
    tone === 'auto' ? (isDark ? 'light' : 'dark') : tone;

  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const src =
    variant === 'app'
      ? resolvedTone === 'dark'
        ? '/assets/logos/quantbridge-app-light.svg'
        : '/assets/logos/quantbridge-app-dark.svg'
      : resolvedTone === 'dark'
        ? '/assets/logos/quantbridge-light.svg'
        : '/assets/logos/quantbridge-dark.svg';

  const widthClass =
    size === 'sm' ? 'w-[132px] sm:w-[144px]' : size === 'lg' ? 'w-[176px] sm:w-[196px]' : 'w-[144px] sm:w-[164px]';

  return (
    <Link
      to={routes.home}
      onClick={handleClick}
      className={cn(
        'group inline-flex shrink-0 cursor-pointer flex-col rounded-lg px-1 py-1 leading-none focus-visible:outline-none',
        className,
      )}
      aria-label={`${brand.name} — ${brand.tagline}`}
    >
      <img
        src={src}
        alt={decorative ? '' : brand.name}
        width={289}
        height={58}
        className={cn(widthClass, 'min-w-[120px] h-auto transition-transform duration-200 ease-smooth group-hover:scale-[1.01]')}
      />
      {showTagline ? (
        <span
          className={cn(
            'mt-1.5 whitespace-nowrap font-display text-[8.5px] font-semibold uppercase tracking-[0.08em] leading-none sm:text-[9px]',
            resolvedTone === 'dark' ? 'text-slate-600' : 'text-slate-400',
          )}
        >
          {brand.tagline}
        </span>
      ) : null}
    </Link>
  );
}
