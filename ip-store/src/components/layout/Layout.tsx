import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingHomeButton } from '@/components/layout/FloatingHomeButton';
import { HelpBotProvider } from '@/components/ui/HelpBot';

/** Groups parameterised sub-routes that share a single mounted interactive page. */
function getRouteGroupKey(pathname: string): string {
  if (pathname === '/get-ip' || pathname.startsWith('/get-ip/')) return '/get-ip';
  if (pathname === '/pricing' || pathname.startsWith('/pricing/')) return '/pricing';
  if (pathname === '/setup-guides' || pathname.startsWith('/setup-guides/')) return '/setup-guides';
  return pathname;
}

/** Scrolls to top on page change, or to the anchor when the URL carries one. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const groupKey = getRouteGroupKey(pathname);
  const prevGroupRef = useRef(groupKey);
  const prevHashRef = useRef(hash);

  useEffect(() => {
    const groupChanged = prevGroupRef.current !== groupKey;
    const hashChanged = prevHashRef.current !== hash;
    prevGroupRef.current = groupKey;
    prevHashRef.current = hash;

    if (hash && (groupChanged || hashChanged)) {
      const scrollToHash = () => {
        const target = document.querySelector(hash);
        if (!target) return false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return true;
      };
      if (!scrollToHash()) {
        window.requestAnimationFrame(() => {
          scrollToHash();
        });
      }
      return;
    }

    if (groupChanged) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [groupKey, hash, key]);

  return null;
}

export function Layout() {
  const location = useLocation();
  const routeKey = getRouteGroupKey(location.pathname);

  return (
    <HelpBotProvider>
      <div className="flex min-h-[100dvh] flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-w-0 w-full flex-1 overflow-x-clip">
          {/* Keyed by route group: sub-state transitions (e.g. IPv4/IPv6) update in-place cleanly. */}
          <div key={routeKey} className="route-enter min-w-0 w-full">
            <Outlet />
          </div>
        </main>
        <FloatingHomeButton />
        <Footer />
        <ScrollManager />
      </div>
    </HelpBotProvider>
  );
}
