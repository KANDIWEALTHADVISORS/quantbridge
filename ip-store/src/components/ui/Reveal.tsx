import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReveal } from '@/hooks/useReveal';

interface RevealProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}

/** Fades and lifts its children in as they enter the viewport. */
export function Reveal({ children, className, delay = 0, as: Tag = 'div', style, ...rest }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      className={cn(
        'reveal min-w-0',
        !className?.includes('shell') && !className?.includes('max-w-') && 'max-w-full',
        visible && 'is-visible',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
