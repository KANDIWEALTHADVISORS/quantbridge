import { useState } from 'react';
import { cn } from '@/lib/cn';
import { CopyButton } from '@/components/ui/CopyButton';

interface CodeBlockProps {
  code: string;
  label?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopied?: () => void;
  className?: string;
  preClassName?: string;
  tone?: 'dark' | 'light';
}

/** Code sample with copy-to-clipboard, used by the developer tab and guides. */
export function CodeBlock({
  code,
  label,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  onCopied,
  className,
  preClassName,
  tone = 'dark',
}: CodeBlockProps) {
  return (
    <div
      className={cn(
        'min-w-0 max-w-full overflow-hidden rounded-xl border',
        tone === 'dark'
          ? 'border-white/10 bg-[#090D16]'
          : 'border-slate-200 bg-slate-50/70 dark:border-white/12 dark:bg-[#0A1220]',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-3 border-b px-4 py-2.5',
          tone === 'dark'
            ? 'border-white/10 bg-white/[0.02]'
            : 'border-slate-200 bg-white dark:border-white/10 dark:bg-[#171A2E]',
        )}
      >
        <div className="flex items-center gap-2.5">
          {label ? (
            <span
              className={cn(
                'font-mono text-[11.5px] font-medium uppercase tracking-[0.08em]',
                tone === 'dark' ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400',
              )}
            >
              {label}
            </span>
          ) : null}
        </div>
        <CopyButton
          value={code}
          label={copyLabel}
          copiedLabel={copiedLabel}
          onCopied={onCopied}
          className={
            tone === 'dark'
              ? 'border-white/15 bg-white/5 text-white/90 hover:bg-white/10 hover:text-white'
              : undefined
          }
        />
      </div>
      <pre
        className={cn(
          'max-w-full overflow-x-auto px-4 py-4 text-[13.5px] leading-[1.7]',
          tone === 'dark' ? 'text-slate-100' : 'text-slate-900 dark:text-slate-100',
          preClassName,
        )}
      >
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

interface DeveloperTabProps {
  label: string;
  caption: string;
  code: string;
  copyLabel: string;
  copiedLabel: string;
}

/** Collapsible panel for the Python snippet — collapsed by default. */
export function DeveloperTab({ label, caption, code, copyLabel, copiedLabel }: DeveloperTabProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 ease-smooth hover:border-slate-300 dark:border-white/15 dark:bg-[#171A2E] dark:hover:border-white/25">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-3.5 py-2 text-left transition-colors duration-150 ease-smooth hover:bg-slate-50/70 dark:hover:bg-white/[0.04]"
      >
        <span className="flex flex-wrap items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m5.5 4.5-3 3.5 3 3.5M10.5 4.5l3 3.5-3 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-display text-[14.5px] font-semibold text-ink dark:text-slate-100">{label}</span>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <span className="text-xs text-slate-500 dark:text-slate-400 sm:text-[13px]">{caption}</span>
        </span>
        <span
          aria-hidden="true"
          className={cn('text-slate-500 transition-transform duration-200 ease-smooth dark:text-slate-400', open && 'rotate-180')}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      <div data-open={open} aria-hidden={!open} className="accordion-panel">
        <div>
          <div className={cn('border-t border-slate-200 p-3 dark:border-white/10', !open && 'invisible')}>
            <CodeBlock
              code={code}
              label="python"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              tone="dark"
              preClassName="py-2.5 text-[12.5px] leading-[1.5]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
