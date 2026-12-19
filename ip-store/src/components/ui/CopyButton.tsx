import { useCallback, useState } from 'react';
import { cn } from '@/lib/cn';

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  onCopied?: () => void;
  className?: string;
  variant?: 'quiet' | 'solid' | 'dark';
}

export async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }

  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  onCopied,
  className,
  variant = 'quiet',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(true);
    onCopied?.();
    window.setTimeout(() => setCopied(false), 1800);
  }, [value, onCopied]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.97]',
        variant === 'dark'
          ? 'border border-white/25 bg-white/15 text-white hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white'
          : variant === 'quiet'
            ? 'border border-line bg-white/85 text-slate-700 hover:border-ink/30 hover:bg-white hover:text-slate-900 hover:shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white'
            : 'bg-ink text-white hover:bg-ink-700 hover:shadow-sm dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400',
        copied && variant === 'dark' && 'border-emerald-400/60 bg-emerald-500/25 text-emerald-200',
        copied && variant === 'quiet' && 'border-emerald-500/50 bg-mint text-green-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-300',
        className,
      )}
    >
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        {copied ? (
          <path d="M2.5 8.5 6 12l7.5-8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
            <path d="M10.5 3.5v-1a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1" stroke="currentColor" strokeWidth="1.4" />
          </>
        )}
      </svg>
      {copied ? copiedLabel : label}
    </button>
  );
}
