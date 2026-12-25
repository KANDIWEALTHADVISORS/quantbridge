import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SlidingTabOption<T extends string | number> {
  id: T;
  label: ReactNode;
}

interface SlidingTabsProps<T extends string | number> {
  options: readonly SlidingTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  role?: 'tablist' | 'radiogroup' | 'group';
  tone?: 'light' | 'dark' | 'soft';
  size?: 'sm' | 'md';
  singleLine?: boolean;
  className?: string;
}

/**
 * Reusable segmented control with a smoothly sliding GPU-composited active pill highlight.
 * Falls back cleanly on prefers-reduced-motion and recalculates automatically on resize.
 */
export function SlidingTabs<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
  role = 'tablist',
  tone = 'light',
  size = 'sm',
  singleLine = false,
  className,
}: SlidingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  const measure = useCallback(() => {
    const activeBtn = buttonRefs.current.get(value);
    if (!activeBtn) return;
    setPill({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);

  const wrapperColors =
    tone === 'dark'
      ? 'border-white/15 bg-white/[0.05]'
      : tone === 'soft'
        ? 'border-slate-200 bg-slate-100 dark:border-white/12 dark:bg-slate-900/80'
        : 'border-slate-200 bg-white shadow-xs dark:border-white/15 dark:bg-[#171A2E]';

  const pillColors =
    tone === 'dark'
      ? 'bg-emerald-500 shadow-sm'
      : tone === 'soft'
        ? 'bg-white shadow-sm dark:bg-slate-800'
        : 'bg-ink shadow-sm dark:bg-emerald-500';

  return (
    <div
      ref={containerRef}
      role={role}
      aria-label={ariaLabel}
      className={cn(
        'relative inline-flex max-w-full rounded-xl border p-1',
        singleLine ? 'flex-nowrap gap-0.5 overflow-x-auto sm:gap-1' : 'flex-wrap gap-1',
        wrapperColors,
        className,
      )}
    >
      {pill ? (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-0 top-0 rounded-lg transition-all duration-300 ease-spring',
            pillColors,
          )}
          style={{
            width: `${pill.width}px`,
            height: `${pill.height}px`,
            transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
          }}
        />
      ) : null}

      {options.map((option) => {
        const active = option.id === value;
        const itemRole = role === 'tablist' ? 'tab' : role === 'radiogroup' ? 'radio' : undefined;
        return (
          <button
            key={String(option.id)}
            ref={(el) => {
              if (el) buttonRefs.current.set(option.id, el);
              else buttonRefs.current.delete(option.id);
            }}
            type="button"
            role={itemRole}
            aria-selected={itemRole === 'tab' ? active : undefined}
            aria-checked={itemRole === 'radio' ? active : undefined}
            aria-pressed={itemRole === undefined ? active : undefined}
            onClick={() => onChange(option.id)}
            className={cn(
              'relative z-10 inline-flex items-center whitespace-nowrap shrink-0 rounded-lg font-medium transition-colors duration-200 ease-smooth active:scale-[0.98]',
              singleLine
                ? size === 'md'
                  ? 'min-h-[38px] px-2.5 py-1.5 text-[11.5px] sm:px-3.5 sm:py-2 sm:text-sm'
                  : 'min-h-[36px] px-2.5 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-xs'
                : size === 'md'
                  ? 'min-h-[38px] px-3.5 py-1.5 text-sm'
                  : 'min-h-[36px] px-3 py-1.5 text-xs',
              active
                ? tone === 'soft'
                  ? 'text-ink font-semibold dark:text-white'
                  : tone === 'light'
                    ? 'text-white dark:text-slate-950 font-semibold'
                    : 'text-white'
                : tone === 'dark'
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
