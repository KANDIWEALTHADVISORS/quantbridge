import { useState } from 'react';
import { TiltCard } from '@/components/ui/Card3D';
import { cn } from '@/lib/cn';

/**
 * Asymmetric live packet-trace & header inspection card showing how orders
 * travel from any dynamic connection through QuantBridge's dedicated static IP
 * to the broker's allowlist without repeating a 3-box horizontal row.
 */
const LOCAL_SOURCES = [
  {
    id: 'wifi',
    label: 'Home Wi-Fi',
    localIp: '49.36.88.14 (dynamic)',
    tunnelStatus: 'Encrypted CONNECT tunnel',
    brokerSaw: '103.x.x.x (Whitelisted)',
    note: 'Router reboots change your ISP address, while your broker sees only your fixed QuantBridge exit.',
  },
  {
    id: '5g',
    label: 'Mobile 5G Hotspot',
    localIp: '106.78.19.204 (dynamic)',
    tunnelStatus: 'Encrypted CONNECT tunnel',
    brokerSaw: '103.x.x.x (Whitelisted)',
    note: 'Switch seamlessly to your phone hotspot during a power cut without updating broker settings.',
  },
  {
    id: 'vps',
    label: 'Cloud VPS',
    localIp: '13.234.x.x',
    tunnelStatus: 'Encrypted CONNECT tunnel',
    brokerSaw: '103.x.x.x (Whitelisted)',
    note: 'Run multiple scripts across machines and unify their outbound order source behind one registered IP.',
  },
] as const;

export function RoutingDiagram({
  className,
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'tinted' | 'dark';
}) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const isDark = variant === 'dark';
  const source = LOCAL_SOURCES[sourceIndex];

  return (
    <TiltCard maxTilt={2.5} tone={isDark ? 'dark' : 'light'} className={className}>
      <div
        onMouseLeave={() => setSourceIndex(0)}
        className={cn(
          'relative w-full min-w-0 overflow-hidden rounded-2xl p-3 sm:p-3.5',
          isDark
            ? 'surface-dark bg-fintech-grid-dark text-white'
            : 'fx-card bg-white dark:bg-[#171A2E]',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/55 to-transparent"
        />

        {/* Header + interactive local source switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div>
            <span
              className={cn(
                'eyebrow',
                isDark ? 'text-emerald-400' : 'text-emerald-700 dark:text-emerald-400',
              )}
            >
              How orders reach your broker
            </span>
            <p
              className={cn(
                'mt-0.5 text-xs sm:text-[13px]',
                isDark ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300',
              )}
            >
              Test switching where your code runs — the exit IP your broker sees never moves.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Test local internet connection source"
            className={cn(
              'inline-flex flex-wrap items-center gap-1 rounded-xl border p-1',
              isDark
                ? 'border-white/12 bg-white/[0.04]'
                : 'border-slate-200 bg-slate-50 dark:border-white/12 dark:bg-white/[0.04]',
            )}
          >
            {LOCAL_SOURCES.map((item, idx) => {
              const active = sourceIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSourceIndex(idx)}
                  onMouseEnter={() => setSourceIndex(idx)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors duration-150',
                    active
                      ? isDark
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-ink text-white dark:bg-emerald-500 dark:text-slate-950'
                      : isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-column trace visualization + live header readout */}
        <div className="mt-2.5 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Left: Vertical layered network trace rail */}
          <div className="relative flex flex-col justify-between space-y-1.5 pl-5">
            <span
              aria-hidden="true"
              className="absolute bottom-3.5 left-[9px] top-3.5 w-px bg-gradient-to-b from-slate-400/50 via-emerald-400 to-emerald-400/70"
            />

            {/* Layer 1: Origin */}
            <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
              <span
                aria-hidden="true"
                className="absolute -left-[16px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-slate-400 bg-[#0B111E]"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400">
                  Origin · {source.label}
                </p>
                <p className="mt-0.5 truncate font-mono text-xs font-medium text-slate-200">
                  POST api.broker.in/orders
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-300 num">
                {source.localIp}
              </span>
            </div>

            {/* Layer 2: Dedicated QuantBridge Gateway */}
            <div className="relative flex items-center justify-between gap-3 rounded-xl border border-emerald-400/45 bg-emerald-500/12 px-3 py-1.5">
              <span
                aria-hidden="true"
                className="absolute -left-[16px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
                  QuantBridge Mumbai Node
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-200">
                  {source.tunnelStatus} · Encrypted end-to-end
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-200 num">
                103.x.x.x
              </span>
            </div>

            {/* Layer 3: Broker API Allowlist */}
            <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
              <span
                aria-hidden="true"
                className="absolute -left-[16px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-emerald-400 bg-emerald-500"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400">
                  Broker API Gateway
                </p>
                <p className="mt-0.5 text-xs font-medium text-white">
                  Registered static IP matched
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                200 Accepted ✓
              </span>
            </div>
          </div>

          {/* Right: Live Request Inspection Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#050811]/90 p-3 font-mono text-xs">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  What your broker verifies
                </span>
                <span className="text-[10.5px] text-slate-400">SEBI 5.I(d)</span>
              </div>

              <dl className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Your local IP</dt>
                  <dd className="text-slate-300 num">{source.localIp}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Payload contents</dt>
                  <dd className="text-slate-200">TLS Encrypted (unread)</dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-1.5">
                  <dt className="text-emerald-300">Source IP seen</dt>
                  <dd className="font-semibold text-white num">{source.brokerSaw}</dd>
                </div>
              </dl>
            </div>

            <p className="mt-2 flex min-h-[38px] items-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 font-sans text-xs leading-snug text-slate-200">
              {source.note}
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
