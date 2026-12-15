import { useEffect, useRef, useState } from 'react';

/**
 * Adds the `is-visible` class once an element scrolls into view.
 * Uses compositor-only CSS transitions and triggers immediately if already
 * visible in the viewport on route mount.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: { threshold?: number }) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const checkVisible = () => {
      const r = node.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.98 && r.bottom >= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: options?.threshold ?? 0.05, rootMargin: '0px 0px -16px 0px' },
    );

    observer.observe(node);
    const onScrollOrHash = () => {
      if (checkVisible()) observer.disconnect();
    };
    window.addEventListener('hashchange', onScrollOrHash);
    window.addEventListener('scroll', onScrollOrHash, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onScrollOrHash);
      window.removeEventListener('scroll', onScrollOrHash);
    };
  }, [options?.threshold]);

  return { ref, visible };
}
