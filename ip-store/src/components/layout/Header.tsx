import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { header, routes } from '@/config/siteConfig';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Logo } from '@/components/layout/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

function ThemeToggleButton({ className }: { className?: string }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 ease-smooth hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300',
        className,
      )}
    >
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

/** Section 1 of the copy deck: clean 3-zone top navigation bar. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { status, user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = header.nav.filter((item) => item.label !== 'Log in');
  const isHome = location.pathname === routes.home;

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-all duration-300 ease-smooth',
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111322]/95 dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)]'
          : 'border-slate-200/70 bg-[#F8FAFC]/90 backdrop-blur-lg dark:border-white/10 dark:bg-[#111322]/90',
      )}
    >
      <div className="shell flex min-h-[63px] items-center justify-between gap-2 py-1 sm:min-h-[67px] sm:gap-3 xl:gap-4">
        <Logo showTagline className="!px-1 !py-0.5 sm:!px-1.5 sm:!py-0.5" />

        <nav aria-label="Primary" className="hidden shrink-0 items-center gap-0.5 min-[1180px]:flex xl:gap-1">
          {!isHome ? (
            <Link to={routes.home} onClick={scrollTop} className="nav-link whitespace-nowrap min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]">
              Home
            </Link>
          ) : null}
          {navItems.map((item) => {
            const to = item.to ?? '#';
            if (to.includes('#')) {
              return (
                <Link key={item.label} to={to} className="nav-link whitespace-nowrap min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]">
                  {item.label}
                </Link>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={to}
                end={to === routes.brokers || to === routes.help || to === routes.setupGuides || to === routes.checkMyIp}
                className={({ isActive }) =>
                  cn(
                    'nav-link whitespace-nowrap transition-colors duration-200 ease-smooth min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]',
                    isActive &&
                      'bg-emerald-50/90 font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300',
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 min-[1180px]:flex xl:gap-2">
          {status === 'authenticated' ? (
            <>
              <NavLink
                to={routes.dashboard}
                className={({ isActive }) =>
                  cn(
                    'nav-link whitespace-nowrap transition-colors duration-200 ease-smooth min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]',
                    isActive &&
                      'bg-emerald-50/90 font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300',
                  )
                }
              >
                Dashboard
              </NavLink>
              <button
                type="button"
                onClick={() => void signOut()}
                className="nav-link whitespace-nowrap min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]"
                title={user?.email}
              >
                Log out
              </button>
            </>
          ) : (
            <NavLink
              to={routes.login}
              className={({ isActive }) =>
                cn(
                  'nav-link whitespace-nowrap transition-colors duration-200 ease-smooth min-[1180px]:px-2 min-[1180px]:text-[13px] xl:px-2.5 xl:text-[14px]',
                  isActive &&
                    'bg-emerald-50/90 font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300',
                )
              }
            >
              Log in
            </NavLink>
          )}
          <ThemeToggleButton />
          <ButtonLink to={routes.getIp} size="sm" className="shrink-0 whitespace-nowrap min-[1180px]:px-3 min-[1180px]:text-[13px] xl:px-4 xl:text-[14px]">
            {header.cta.label}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 min-[1180px]:hidden">
          <ThemeToggleButton className="h-10 w-10" />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white transition-colors duration-150 ease-smooth hover:border-slate-300 dark:border-white/15 dark:bg-white/[0.06] dark:hover:border-white/30"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex flex-col gap-[3.5px]">
              <span
                className={cn(
                  'h-[1.5px] w-4 bg-ink transition-transform duration-200 dark:bg-slate-100',
                  open && 'translate-y-[5px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'h-[1.5px] w-4 bg-ink transition-opacity duration-200 dark:bg-slate-100',
                  open && 'opacity-0',
                )}
              />
              <span
                className={cn(
                  'h-[1.5px] w-4 bg-ink transition-transform duration-200 dark:bg-slate-100',
                  open && '-translate-y-[5px] -rotate-45',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="animate-slide-panel border-t border-slate-200 bg-[#F8FAFC] px-5 pb-5 pt-3 dark:border-white/10 dark:bg-[#111322] min-[1180px]:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {!isHome ? (
              <Link
                to={routes.home}
                onClick={scrollTop}
                className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700 dark:border-white/10 dark:text-slate-100 dark:hover:text-emerald-300"
              >
                Home
              </Link>
            ) : null}
            {(status === 'authenticated' ? navItems : header.nav).map((item) => (
              <Link
                key={item.label}
                to={item.to ?? '#'}
                className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700 dark:border-white/10 dark:text-slate-100 dark:hover:text-emerald-300"
              >
                {item.label}
              </Link>
            ))}
            {status === 'authenticated' ? (
              <>
                <Link
                  to={routes.dashboard}
                  className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700 dark:border-white/10 dark:text-slate-100 dark:hover:text-emerald-300"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="border-b border-slate-100 py-3 text-left text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700 dark:border-white/10 dark:text-slate-100 dark:hover:text-emerald-300"
                >
                  Log out
                </button>
              </>
            ) : null}
          </nav>
          <ButtonLink to={routes.getIp} full className="mt-4">
            {header.cta.label}
          </ButtonLink>
        </div>
      ) : null}
    </header>
  );
}
