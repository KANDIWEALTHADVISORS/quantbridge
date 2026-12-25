import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * Interactive architectural visuals with GPU packet motion, interactive node inspection,
 * and zero layout shift (CLS = 0). No generic card-grid clones or ASCII arrows.
 */

export function BrokerVerifyDiagram({ className }: { className?: string }) {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);

  const stages = [
    {
      id: 'allowlist',
      step: '01',
      title: 'Broker portal allowlist',
      short: 'Allowlist IP',
      endpoint: 'Developer App Console · Static IP Field',
      detail: 'Register your allotted static IPv4 (103.x.x.x) or IPv6 (2001:db8::x) once inside your broker API settings.',
      result: 'Saved on API key',
    },
    {
      id: 'tunnel',
      step: '02',
      title: 'Mumbai single-user proxy hop',
      short: 'Proxy Gateway',
      endpoint: 'HTTPS Tunnel · Authenticated Static Exit',
      detail: 'Orders route from your laptop, home PC, or VPS through your dedicated exit port even when local Wi-Fi changes.',
      result: 'Fixed exit 103.x.x.x',
    },
    {
      id: 'verify',
      step: '03',
      title: 'Broker gateway IP match',
      short: 'Source Verified',
      endpoint: 'Broker Order API · Remote-Addr Checked',
      detail: 'Incoming order requests carry only your registered QuantBridge IP and pass SEBI para 5.I(d) traceability.',
      result: 'Order Accepted ✓',
    },
  ];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % stages.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, stages.length]);

  const current = stages[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setActive(2);
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn('surface-dark relative overflow-hidden rounded-2xl p-3.5 text-white sm:p-4', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
            How brokers verify orders
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            Hover or select any stage along the optical verification path
          </p>
        </div>
        <span className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          {current.result}
        </span>
      </div>

      {/* Full-width responsive optical verification schematic */}
      <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#060B16] p-3 sm:p-4">
        <div className="grid grid-cols-1 items-center gap-2.5 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1.15fr)_56px_minmax(0,1fr)] md:gap-0">
          {/* Node 01: Broker Console */}
          <button
            type="button"
            onMouseEnter={() => setActive(0)}
            onFocus={() => setActive(0)}
            onClick={() => setActive(0)}
            className={cn(
              'w-full rounded-xl border px-4 py-3 text-center transition-all duration-150',
              active === 0
                ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
                : 'border-white/15 bg-[#0D1426] hover:border-white/30',
            )}
          >
            <span className="block font-mono text-[10.5px] font-bold tracking-wider text-emerald-400">
              01 · ALLOWLIST
            </span>
            <span className="mt-1 block font-display text-sm font-semibold text-white">
              Broker API Key
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-slate-400">
              103.x.x.x saved once
            </span>
          </button>

          {/* Optical Connector 1 -> 2 */}
          <div aria-hidden="true" className="hidden items-center justify-center md:flex">
            <svg viewBox="0 0 64 16" className="h-4 w-full" fill="none">
              <defs>
                <linearGradient id="qb-fiber-1" x1="0" y1="8" x2="64" y2="8" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <line x1="2" y1="8" x2="62" y2="8" stroke="rgba(148,163,184,0.22)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="2" y1="8" x2="62" y2="8" stroke="url(#qb-fiber-1)" strokeWidth="2.5" strokeLinecap="round" opacity={active >= 1 ? 0.95 : 0.4} />
              <circle cx="32" cy="8" r="3.5" fill="#34D399" opacity={active >= 1 ? 1 : 0.45}>
                <animate attributeName="cx" values="8;56" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          {/* Node 02: QuantBridge Mumbai Proxy */}
          <button
            type="button"
            onMouseEnter={() => setActive(1)}
            onFocus={() => setActive(1)}
            onClick={() => setActive(1)}
            className={cn(
              'w-full rounded-xl border px-4 py-3.5 text-center transition-all duration-150',
              active === 1
                ? 'border-emerald-400 bg-emerald-500/20 shadow-[0_0_26px_-8px_rgba(16,185,129,0.5)]'
                : 'border-emerald-400/45 bg-[#0B172A] hover:border-emerald-400/75',
            )}
          >
            <span className="block font-mono text-[10.5px] font-bold tracking-wider text-emerald-300">
              02 · QUANTBRIDGE NODE
            </span>
            <span className="mt-1 block font-display text-[15px] font-bold text-white">
              Dedicated Static Exit
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-slate-300">
              Mumbai · End-to-End TLS
            </span>
          </button>

          {/* Optical Connector 2 -> 3 */}
          <div aria-hidden="true" className="hidden items-center justify-center md:flex">
            <svg viewBox="0 0 64 16" className="h-4 w-full" fill="none">
              <defs>
                <linearGradient id="qb-fiber-2" x1="0" y1="8" x2="64" y2="8" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#84CC16" />
                </linearGradient>
              </defs>
              <line x1="2" y1="8" x2="62" y2="8" stroke="rgba(148,163,184,0.22)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="2" y1="8" x2="62" y2="8" stroke="url(#qb-fiber-2)" strokeWidth="2.5" strokeLinecap="round" opacity={active === 2 ? 0.95 : 0.45} />
              <circle cx="32" cy="8" r="3.5" fill="#A3E635" opacity={active === 2 ? 1 : 0.45}>
                <animate attributeName="cx" values="8;56" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          {/* Node 03: Broker Order Gate */}
          <button
            type="button"
            onMouseEnter={() => setActive(2)}
            onFocus={() => setActive(2)}
            onClick={() => setActive(2)}
            className={cn(
              'w-full rounded-xl border px-4 py-3 text-center transition-all duration-150',
              active === 2
                ? 'border-lime-400 bg-emerald-500/20 shadow-[0_0_24px_-8px_rgba(132,204,22,0.45)]'
                : 'border-white/15 bg-[#0D1426] hover:border-white/30',
            )}
          >
            <span className="block font-mono text-[10.5px] font-bold tracking-wider text-lime-300">
              03 · MATCH CHECK
            </span>
            <span className="mt-1 block font-display text-sm font-semibold text-white">
              Broker Order Gate
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-emerald-300">
              Remote IP Verified ✓
            </span>
          </button>
        </div>

        {/* Interactive stage selector tabs right under schematic */}
        <div role="tablist" aria-label="Broker verification stages" className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {stages.map((item, idx) => {
            const isSelected = active === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-left transition-colors duration-150',
                  isSelected
                    ? 'border-emerald-400/70 bg-emerald-500/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]',
                )}
              >
                <span className="font-mono text-[10.5px] font-semibold text-emerald-400">
                  {item.step} · {item.short}
                </span>
                <p className="mt-0.5 text-xs font-medium text-slate-200">{item.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live readout strip */}
      <div key={current.id} className="fade-in mt-2 flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs sm:flex-row sm:items-center">
        <span className="shrink-0 font-mono font-semibold text-emerald-300">{current.endpoint}</span>
        <span className="text-slate-300 sm:text-right">{current.detail}</span>
      </div>
    </div>
  );
}

export function ComplianceFlowDiagram({ className }: { className?: string }) {
  const [focusedLayer, setFocusedLayer] = useState<number | null>(null);
  const layers = [
    { label: 'SEBI Circular (4 Feb 2025)', note: 'Unique static IP per API key — para 5.I(d)' },
    { label: 'NSE Operating Modalities (22 Jul 2025)', note: 'Up to 1 static IP change per 7-day window' },
    { label: 'QuantBridge Allocation Record', note: 'Dedicated address tied solely to your account & Lease Order' },
  ];

  return (
    <div
      onMouseLeave={() => setFocusedLayer(null)}
      className={cn('doc-sheet p-5 sm:p-6', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow">Regulatory Traceability Stack</p>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">SEBI &amp; Exchange alignment</span>
      </div>
      <div className="mt-4 divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-white/10 dark:border-white/10">
        {layers.map((layer, idx) => {
          const active = focusedLayer === idx;
          return (
            <div
              key={layer.label}
              onMouseEnter={() => setFocusedLayer(idx)}
              className={cn(
                'flex flex-col justify-between gap-1 px-2 py-3.5 transition-colors duration-150 sm:flex-row sm:items-center sm:gap-4',
                active && 'bg-emerald-50/50 dark:bg-emerald-500/10',
              )}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-emerald-50 font-mono text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  L{idx + 1}
                </span>
                <span className="font-display text-[15px] font-semibold text-ink dark:text-white">
                  {layer.label}
                </span>
              </div>
              <span className="text-[13px] text-slate-600 dark:text-slate-300">{layer.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SafeguardPipelineDiagram({ className }: { className?: string }) {
  const [activeCode, setActiveCode] = useState<'AUTH' | 'RATE' | 'BIND' | 'AUDIT'>('AUTH');
  const [paused, setPaused] = useState(false);

  const controls: {
    code: 'AUTH' | 'RATE' | 'BIND' | 'AUDIT';
    label: string;
    detail: string;
    clause: string;
  }[] = [
    {
      code: 'AUTH',
      label: 'Unique Credentials',
      detail: 'Dedicated proxy username & password isolated per allocated static IP — zero credential sharing.',
      clause: 'Clause 6.2',
    },
    {
      code: 'RATE',
      label: 'Flood & Abuse Shield',
      detail: 'Automated edge throttling protects upstream ASN reputation and ensures clean broker order reachability.',
      clause: 'Schedule I · §3',
    },
    {
      code: 'BIND',
      label: 'Single-Owner Bind',
      detail: 'One-to-one customer attribution preserves SEBI Para 5.I(d) traceability across broker API logs.',
      clause: 'SEBI 5.I(d)',
    },
    {
      code: 'AUDIT',
      label: 'Encrypted TLS Bypass',
      detail: 'Timestamps and byte counters retained per Schedule I without ever inspecting your API keys or order payloads.',
      clause: 'Schedule I · §5',
    },
  ];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const order: ('AUTH' | 'RATE' | 'BIND' | 'AUDIT')[] = ['AUTH', 'RATE', 'BIND', 'AUDIT'];
    const timer = window.setInterval(() => {
      setActiveCode((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const selected = controls.find((c) => c.code === activeCode) ?? controls[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn('surface-dark relative w-full overflow-hidden rounded-2xl p-3.5 text-white sm:p-4', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
            Security &amp; Control Gateway Architecture
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            Hover or click any safeguard layer to inspect the isolated E2E TLS gateway
          </p>
        </div>
        <span className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Zero TLS Inspection
        </span>
      </div>

      {/* Full-width Split-Plane Gateway Topology aligned flush with card container */}
      <div className="mt-2.5 rounded-xl border border-white/10 bg-[#050811] p-3 sm:p-4">
        <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_110px_minmax(0,1fr)] lg:gap-0">
          {/* Left Zone: Auth, Abuse & Isolation Controls */}
          <div className="rounded-xl border border-white/15 bg-white/[0.025] p-3 sm:p-3.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Auth, abuse &amp; isolation plane
            </p>
            <div className="mt-2.5 space-y-2">
              {controls.map((gate) => {
                const isSelected = activeCode === gate.code;
                return (
                  <button
                    key={gate.code}
                    type="button"
                    aria-label={`${gate.code}: ${gate.label}`}
                    onClick={() => setActiveCode(gate.code)}
                    onPointerEnter={() => setActiveCode(gate.code)}
                    onMouseEnter={() => setActiveCode(gate.code)}
                    onFocus={() => setActiveCode(gate.code)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors duration-150',
                      isSelected
                        ? 'border-emerald-400 bg-emerald-500/20 text-white'
                        : 'border-white/12 bg-white/[0.035] text-slate-200 hover:border-white/30 hover:bg-white/[0.06]',
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-400">
                        {gate.code}
                      </span>
                      <span className="truncate font-display text-[13px] font-semibold">
                        {gate.label}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] font-semibold text-emerald-300">
                      {gate.clause}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Isolation Barrier */}
          <div className="relative flex flex-row items-center justify-center gap-2 lg:flex-col">
            <div
              aria-hidden="true"
              className="hidden h-full border-l-2 border-dashed border-emerald-400/40 lg:block"
            />
            <div className="relative z-10 flex items-center gap-2 lg:absolute lg:flex-col lg:gap-1.5">
              <span className="whitespace-nowrap rounded-lg border border-emerald-400/75 bg-[#0B1B22] px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider text-emerald-300 shadow-[0_0_18px_-4px_rgba(52,211,153,0.45)]">
                E2E TLS GATE
              </span>
              <span className="hidden h-2 w-2 rounded-full bg-emerald-400 packet-pulse-x lg:block" />
            </div>
          </div>

          {/* Right Zone: Mumbai Static Exit & Broker Gate */}
          <div className="flex flex-col justify-between rounded-xl border border-emerald-400/45 bg-emerald-500/[0.08] p-3.5 sm:p-4">
            <div>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-400">
                Mumbai static exit · isolated egress
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                1-to-1 Broker TLS Tunnel
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] leading-snug text-slate-200">
                <li>· Static IPv4 / IPv6 bound solely to your account</li>
                <li>· End-to-end encrypted straight to exchange APIs</li>
                <li>· Zero API key, token, or order payload inspection</li>
              </ul>
            </div>
            <div className="mt-3 rounded-lg border border-emerald-400/40 bg-[#050811]/85 px-3 py-2 text-center font-mono text-[11px] font-semibold text-emerald-300">
              E2E Encrypted · Broker Allowlisted ✓
            </div>
          </div>
        </div>
      </div>

      {/* Key-free Synchronized Readout */}
      <div className="mt-2 flex flex-col justify-between gap-2 rounded-xl border border-emerald-400/25 bg-white/[0.04] px-4 py-2 text-xs sm:flex-row sm:items-center">
        <div className="min-w-0">
          <span className="font-mono font-bold text-emerald-300">
            [{selected.code}] {selected.label}:
          </span>{' '}
          <span className="text-slate-200">{selected.detail}</span>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-400 sm:text-right">
          {selected.clause}
        </span>
      </div>
    </div>
  );
}

export function CheckIpTraceDiagram({ className }: { className?: string }) {
  const [selectedHop, setSelectedHop] = useState(1);
  const [paused, setPaused] = useState(false);

  const hops = [
    {
      k: 'Browser / Local App',
      v: 'Reads your live ISP or VPS network socket.',
      ip: 'Dynamic local IP',
    },
    {
      k: 'QuantBridge Proxy Node',
      v: 'Rewrites egress source exclusively to your leased static address.',
      ip: '103.x.x.x / 2001:db8::x',
    },
    {
      k: 'Broker API Allowlist',
      v: 'Matches incoming order IP against your developer console record.',
      ip: 'Whitelisted · Match ✓',
    },
  ];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setSelectedHop((prev) => (prev + 1) % hops.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, hops.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setSelectedHop(1);
      }}
      className={cn('doc-sheet overflow-hidden p-5 sm:p-6', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow">How this check works</p>
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-300">
          Live egress verification trace
        </span>
      </div>

      {/* Animated fiber signal beam traveling horizontally across the 3 hops */}
      <div
        aria-hidden="true"
        className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 via-emerald-500 to-lime-400 transition-transform duration-500 ease-out"
          style={{
            width: '33.333%',
            transform: `translate3d(${selectedHop * 100}%, 0, 0)`,
          }}
        />
      </div>

      <div className="mt-3 divide-y divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/65 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03] md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
        {hops.map((item, idx) => {
          const active = selectedHop === idx;
          return (
            <button
              key={item.k}
              type="button"
              onMouseEnter={() => setSelectedHop(idx)}
              onFocus={() => setSelectedHop(idx)}
              onClick={() => setSelectedHop(idx)}
              className={cn(
                'relative flex flex-col justify-between p-4 text-left transition-colors duration-200 ease-out',
                active
                  ? 'bg-emerald-50/90 dark:bg-emerald-500/15'
                  : 'hover:bg-slate-100/80 dark:hover:bg-[#1B223D]',
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    0{idx + 1} · {item.k}
                  </p>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'font-mono text-[10px] font-semibold uppercase tracking-wider transition-opacity duration-200',
                      active ? 'text-emerald-700 opacity-100 dark:text-emerald-300' : 'opacity-0',
                    )}
                  >
                    Active
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.v}
                </p>
              </div>
              <p className="mt-3 border-t border-slate-200/70 pt-2 font-mono text-[11px] font-semibold text-ink dark:border-white/10 dark:text-slate-200">
                {item.ip}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StatusTopologyDiagram({ className }: { className?: string }) {
  const [selectedIdx, setSelectedIdx] = useState(2);

  const nodes = [
    {
      name: 'Checkout & Payments',
      state: 'Operational',
      scope: 'Razorpay UPI / Card checkout flow & automated 18% GST tax invoice creation.',
      plane: 'Control Plane',
    },
    {
      name: 'IP Allocation Engine',
      state: 'Operational',
      scope: 'Immediate pool provisioning across IPv4 (103.x.x.x) and IPv6 (2001:db8::x) addresses.',
      plane: 'Control Plane',
    },
    {
      name: 'Proxy Gateways (Mumbai)',
      state: 'Operational',
      scope: 'Isolated data-plane cluster keeping existing active IPs routing up to 6 hours during site faults.',
      plane: 'Data Plane · Isolated',
    },
    {
      name: 'Renewal & Notice Jobs',
      state: 'Operational',
      scope: '7 / 3 / 1-day courtesy notices and 3-day IP retention window on expiry.',
      plane: 'Lifecycle Plane',
    },
  ];
  const current = nodes[selectedIdx];

  return (
    <div className={cn('surface-dark relative w-full overflow-hidden rounded-2xl p-3.5 text-white sm:p-4', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
            Control Plane vs Data Plane Topology
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            Click or hover any subsystem inside the isolation diagram to inspect boundary behavior
          </p>
        </div>
        <span className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          All Systems Nominal
        </span>
      </div>

      {/* Full-width Split-Plane Architectural Topology aligned edge-to-edge */}
      <div className="mt-2.5 rounded-xl border border-white/10 bg-[#050811] p-3 sm:p-4">
        <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_110px_minmax(0,1fr)] lg:gap-0">
          {/* Left Zone: Website & Billing Control Plane */}
          <div className="rounded-xl border border-white/15 bg-white/[0.025] p-3 sm:p-3.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Website &amp; billing plane
            </p>
            <div className="mt-2.5 space-y-2">
              {[0, 1, 3].map((nodeIdx) => {
                const node = nodes[nodeIdx];
                const active = selectedIdx === nodeIdx;
                return (
                  <button
                    key={node.name}
                    type="button"
                    onClick={() => setSelectedIdx(nodeIdx)}
                    onPointerEnter={() => setSelectedIdx(nodeIdx)}
                    onMouseEnter={() => setSelectedIdx(nodeIdx)}
                    onFocus={() => setSelectedIdx(nodeIdx)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors duration-150',
                      active
                        ? 'border-emerald-400 bg-emerald-500/20 text-white'
                        : 'border-white/12 bg-white/[0.035] text-slate-200 hover:border-white/30 hover:bg-white/[0.06]',
                    )}
                  >
                    <span className="truncate font-display text-[13px] font-semibold">
                      {node.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] font-semibold text-emerald-300">
                      OK ✓
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center 6h Isolation Barrier */}
          <div className="relative flex flex-row items-center justify-center gap-2 lg:flex-col">
            <div
              aria-hidden="true"
              className="hidden h-full border-l-2 border-dashed border-emerald-400/40 lg:block"
            />
            <div className="relative z-10 flex items-center gap-2 lg:absolute lg:flex-col lg:gap-1.5">
              <span className="whitespace-nowrap rounded-lg border border-emerald-400/75 bg-[#0B1B22] px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider text-emerald-300 shadow-[0_0_18px_-4px_rgba(52,211,153,0.45)]">
                6H ISOLATION
              </span>
              <span className="hidden h-2 w-2 rounded-full bg-emerald-400 packet-pulse-x lg:block" />
            </div>
          </div>

          {/* Right Zone: Decoupled Data Plane */}
          <button
            type="button"
            onClick={() => setSelectedIdx(2)}
            onPointerEnter={() => setSelectedIdx(2)}
            onMouseEnter={() => setSelectedIdx(2)}
            onFocus={() => setSelectedIdx(2)}
            className={cn(
              'flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 sm:p-4',
              selectedIdx === 2
                ? 'border-emerald-400 bg-emerald-500/[0.16] shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
                : 'border-emerald-400/45 bg-emerald-500/[0.08] hover:border-emerald-400/75',
            )}
          >
            <div>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-400">
                Isolated data plane · Mumbai
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                Proxy Forwarding Cluster
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-200">
                Routes active IPv4 &amp; IPv6 broker sessions independently from website or billing state.
              </p>
            </div>
            <div className="mt-3 rounded-lg border border-emerald-400/35 bg-[#050811]/85 px-3 py-2 text-center font-mono text-[11px] font-semibold text-emerald-300">
              Egress: 103.x.x.x · Active Routing ✓
            </div>
          </button>
        </div>
      </div>

      {/* Synchronized Boundary Inspection Strip */}
      <div
        key={current.name}
        className="fade-in mt-2 flex flex-col justify-between gap-2 rounded-xl border border-emerald-400/25 bg-white/[0.04] px-4 py-2 text-xs sm:flex-row sm:items-center"
      >
        <div className="min-w-0">
          <span className="font-mono font-bold text-emerald-300">{current.name}:</span>{' '}
          <span className="text-slate-200">{current.scope}</span>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-400 sm:text-right">{current.plane}</span>
      </div>
    </div>
  );
}

export function ProductSnapshotDiagram({ className }: { className?: string }) {
  const [activePlane, setActivePlane] = useState(0);
  const [paused, setPaused] = useState(false);

  const planes = [
    {
      label: 'Data Plane · Mumbai',
      value: 'IPv4 & IPv6 Proxy',
      note: 'Dedicated per-order exit IP · Zero TLS payload inspection across broker calls',
      badge: '6h Isolated',
      x: 410,
    },
    {
      label: 'Billing Plane · GST',
      value: '18% Tax Invoice',
      note: 'Upfront GST tax breakdown with optional 15-digit GSTIN & PAN check > ₹2L',
      badge: 'Clause 11',
      x: 155,
    },
    {
      label: 'Control Plane · Portal',
      value: 'Self-Serve Dashboard',
      note: 'Reveal password, switch brokers once a day, renew early & download PDFs anytime',
      badge: 'Real-Time',
      x: 665,
    },
  ];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActivePlane((prev) => (prev + 1) % planes.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused, planes.length]);

  const current = planes[activePlane];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn('fx-card overflow-hidden p-4 sm:p-5', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 dark:border-white/10">
        <div>
          <p className="eyebrow">Live Architecture Routing Path</p>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Watch encrypted order packets traverse the Mumbai Data Plane independently from billing
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          {current.badge}
        </span>
      </div>

      {/* Full-width Multi-Plane Flow with fiber tracks ONLY between opaque cards (zero line behind text) */}
      <div className="mt-3 rounded-xl border border-slate-800/70 bg-[#060B16] p-3 text-white sm:p-4">
        <div className="grid grid-cols-1 items-center gap-2.5 md:grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)_52px_minmax(0,1fr)] md:gap-0">
          {/* Card 1: Billing Plane (index 1) */}
          <button
            type="button"
            onMouseEnter={() => setActivePlane(1)}
            onFocus={() => setActivePlane(1)}
            onClick={() => setActivePlane(1)}
            className={cn(
              'w-full rounded-xl border px-4 py-3 text-left transition-colors duration-150',
              activePlane === 1
                ? 'border-emerald-400 bg-[#0E2A26] shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
                : 'border-slate-700/80 bg-[#0E1629] hover:border-emerald-400/50',
            )}
          >
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              {planes[1].label}
            </span>
            <span className="mt-1 block font-display text-[15px] font-bold text-white">
              {planes[1].value}
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-slate-400">
              {planes[1].badge}
            </span>
          </button>

          {/* Optical Fiber Connector 1 -> 2 */}
          <div aria-hidden="true" className="hidden items-center justify-center md:flex">
            <svg viewBox="0 0 60 14" className="h-3.5 w-full" fill="none">
              <line x1="2" y1="7" x2="58" y2="7" stroke="rgba(16,185,129,0.65)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="14" cy="7" r="3.5" fill="#34D399" className="packet-pulse-x" />
            </svg>
          </div>

          {/* Card 2: Data Plane · Mumbai (index 0) */}
          <button
            type="button"
            onMouseEnter={() => setActivePlane(0)}
            onFocus={() => setActivePlane(0)}
            onClick={() => setActivePlane(0)}
            className={cn(
              'w-full rounded-xl border px-4 py-3 text-left transition-colors duration-150',
              activePlane === 0
                ? 'border-emerald-400 bg-[#0E2A26] shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
                : 'border-slate-700/80 bg-[#0E1629] hover:border-emerald-400/50',
            )}
          >
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              {planes[0].label}
            </span>
            <span className="mt-1 block font-display text-[15px] font-bold text-white">
              {planes[0].value}
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-slate-400">
              {planes[0].badge}
            </span>
          </button>

          {/* Optical Fiber Connector 2 -> 3 */}
          <div aria-hidden="true" className="hidden items-center justify-center md:flex">
            <svg viewBox="0 0 60 14" className="h-3.5 w-full" fill="none">
              <line x1="2" y1="7" x2="58" y2="7" stroke="rgba(16,185,129,0.65)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="14" cy="7" r="3.5" fill="#84CC16" className="packet-pulse-x packet-pulse-delay" />
            </svg>
          </div>

          {/* Card 3: Control Plane · Portal (index 2) */}
          <button
            type="button"
            onMouseEnter={() => setActivePlane(2)}
            onFocus={() => setActivePlane(2)}
            onClick={() => setActivePlane(2)}
            className={cn(
              'w-full rounded-xl border px-4 py-3 text-left transition-colors duration-150',
              activePlane === 2
                ? 'border-emerald-400 bg-[#0E2A26] shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
                : 'border-slate-700/80 bg-[#0E1629] hover:border-emerald-400/50',
            )}
          >
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              {planes[2].label}
            </span>
            <span className="mt-1 block font-display text-[15px] font-bold text-white">
              {planes[2].value}
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-slate-400">
              {planes[2].badge}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive selector + detail bar */}
      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {planes.map((plane, idx) => {
          const active = activePlane === idx;
          return (
            <button
              key={plane.label}
              type="button"
              onMouseEnter={() => setActivePlane(idx)}
              onFocus={() => setActivePlane(idx)}
              onClick={() => setActivePlane(idx)}
              className={cn(
                'rounded-xl border px-3 py-2 text-left transition-colors duration-150',
                active
                  ? 'border-emerald-500/70 bg-emerald-50/80 dark:border-emerald-400/60 dark:bg-emerald-500/15'
                  : 'border-slate-200/85 bg-slate-50/70 hover:border-slate-300 dark:border-white/10 dark:bg-[#111322]',
              )}
            >
              <p className="font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">{plane.label}</p>
              <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-300">{plane.note}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CompareArchitectureVisual({ className }: { className?: string }) {
  const [selectedPath, setSelectedPath] = useState<'qb' | 'cloud' | 'isp'>('qb');

  const paths = {
    qb: {
      title: 'QuantBridge Static Proxy',
      badge: 'From ₹150/mo + GST · Ready in min',
      summary: 'Your laptop, desktop, or VPS dials out through a Mumbai exit — switch Wi-Fi or 5G and your broker sees the same static IP.',
      effort: 'Paste 4 credentials · Zero OS maintenance',
      failover: 'Hotspot / fiber seamless',
    },
    cloud: {
      title: 'AWS / Cloud Server (VPS)',
      badge: '₹700–1,000+/mo · Self-managed',
      summary: 'Rent a VM, configure firewall & SSH, migrate your algo scripts, and patch OS updates yourself on a remote machine.',
      effort: 'Full cloud setup & daemon monitoring',
      failover: 'Remote VM only (no local)',
    },
    isp: {
      title: 'Home Broadband Static IP',
      badge: '₹250–300 + plan · Fiber locked',
      summary: 'Tied to one physical fiber router. Switching to a 5G hotspot during an outage changes your IP and breaks the allowlist.',
      effort: 'Customer care request & router dependency',
      failover: 'Breaks on hotspot switch',
    },
  } as const;

  const current = paths[selectedPath];

  return (
    <div className={cn('surface-dark relative w-full overflow-hidden rounded-2xl p-3.5 text-white sm:p-4', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-2 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
            Routing Architecture Comparison
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            Hover or click any network route below to trace how orders reach your broker
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-md border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-center font-mono text-[11px] font-semibold text-emerald-300 sm:min-w-[238px]">
          {current.badge}
        </span>
      </div>

      {/* Full-width edge-to-edge Multi-Hop Network Topology */}
      <div className="mt-2.5 rounded-xl border border-white/10 bg-[#050811] p-2.5 sm:p-3">
        {/* Desktop aligned column headers */}
        <div className="mb-2 hidden grid-cols-[minmax(0,1fr)_96px_minmax(0,1.28fr)_84px_minmax(0,1fr)] items-center px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 md:grid">
          <span className="text-center">1. Origin device</span>
          <span />
          <span className="text-center">2. Static egress hop</span>
          <span />
          <span className="text-center">3. Broker allowlist</span>
        </div>

        <div className="space-y-2">
          {/* Lane 1: QuantBridge Static Proxy */}
          <button
            type="button"
            onClick={() => setSelectedPath('qb')}
            onPointerEnter={() => setSelectedPath('qb')}
            onMouseEnter={() => setSelectedPath('qb')}
            onFocus={() => setSelectedPath('qb')}
            className={cn(
              'grid w-full grid-cols-1 items-center gap-2 rounded-xl border p-2 text-left transition-colors duration-150 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1.28fr)_84px_minmax(0,1fr)] md:gap-0',
              selectedPath === 'qb'
                ? 'border-emerald-400 bg-emerald-500/[0.14]'
                : 'border-white/12 bg-white/[0.025] hover:border-emerald-400/50',
            )}
          >
            <div className="rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-bold text-white">Laptop / VPS Algo</span>
              <span className="block font-mono text-[10.5px] text-sky-300">Wi-Fi ⇄ 5G Hotspot</span>
            </div>

            <div aria-hidden="true" className="hidden flex-col items-center justify-center px-1.5 md:flex">
              <span className="mb-1 rounded border border-emerald-400/35 bg-[#0B1B22] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-emerald-300">
                TLS 1.3 CONNECT
              </span>
              <div className="relative h-0.5 w-full bg-emerald-400/45">
                <span className="packet-pulse-x absolute -top-[3px] left-1 h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div
              className={cn(
                'rounded-lg border bg-[#0B2223] px-3 py-1.5 text-center',
                selectedPath === 'qb' ? 'border-emerald-400' : 'border-emerald-400/45',
              )}
            >
              <span className="block font-display text-[13px] font-bold text-white">QuantBridge Mumbai Exit</span>
              <span className="block font-mono text-[10.5px] text-emerald-300">SNAT 103.x.x.x · Same IP on any net</span>
            </div>

            <div aria-hidden="true" className="hidden flex-col items-center justify-center px-1.5 md:flex">
              <span className="mb-1 rounded border border-emerald-400/35 bg-[#0B1B22] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-emerald-300">
                MATCH IP
              </span>
              <div className="relative h-0.5 w-full bg-emerald-400/45">
                <span className="packet-pulse-x packet-pulse-delay absolute -top-[3px] left-1 h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className="rounded-lg border border-emerald-400 bg-emerald-500/20 px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-bold text-white">Broker API Whitelist</span>
              <span className="block font-mono text-[10.5px] font-bold text-emerald-300">₹150–350/mo · Hotspot-safe ✓</span>
            </div>
          </button>

          {/* Lane 2: AWS / Cloud VM */}
          <button
            type="button"
            onClick={() => setSelectedPath('cloud')}
            onPointerEnter={() => setSelectedPath('cloud')}
            onMouseEnter={() => setSelectedPath('cloud')}
            onFocus={() => setSelectedPath('cloud')}
            className={cn(
              'grid w-full grid-cols-1 items-center gap-2 rounded-xl border p-2 text-left transition-colors duration-150 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1.28fr)_84px_minmax(0,1fr)] md:gap-0',
              selectedPath === 'cloud'
                ? 'border-indigo-400 bg-indigo-500/[0.16]'
                : 'border-white/12 bg-white/[0.025] hover:border-indigo-400/50',
            )}
          >
            <div className="rounded-lg border border-slate-400/30 bg-white/[0.04] px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-semibold text-slate-100">Remote SSH Code</span>
              <span className="block font-mono text-[10.5px] text-slate-400">Must host on VM</span>
            </div>

            <div aria-hidden="true" className="hidden flex-col items-center justify-center px-1.5 md:flex">
              <span className="mb-1 rounded border border-indigo-400/35 bg-[#131936] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-indigo-300">
                SSH / VM ONLY
              </span>
              <div className="w-full border-t-2 border-dashed border-indigo-400/45" />
            </div>

            <div className="rounded-lg border border-indigo-400/55 bg-[#131936] px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-bold text-indigo-100">AWS / Cloud VM + Elastic IP</span>
              <span className="block font-mono text-[10.5px] text-indigo-300">Linux, firewall &amp; OS patches</span>
            </div>

            <div aria-hidden="true" className="hidden items-center justify-center px-1.5 md:flex">
              <div className="w-full border-t-2 border-dashed border-indigo-400/45" />
            </div>

            <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/12 px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-semibold text-indigo-100">Broker API Whitelist</span>
              <span className="block font-mono text-[10.5px] font-semibold text-indigo-300">₹700–1,000+/mo · DevOps</span>
            </div>
          </button>

          {/* Lane 3: Home ISP Static IP */}
          <button
            type="button"
            onClick={() => setSelectedPath('isp')}
            onPointerEnter={() => setSelectedPath('isp')}
            onMouseEnter={() => setSelectedPath('isp')}
            onFocus={() => setSelectedPath('isp')}
            className={cn(
              'grid w-full grid-cols-1 items-center gap-2 rounded-xl border p-2 text-left transition-colors duration-150 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1.28fr)_84px_minmax(0,1fr)] md:gap-0',
              selectedPath === 'isp'
                ? 'border-rose-400 bg-rose-500/[0.14]'
                : 'border-white/12 bg-white/[0.025] hover:border-rose-400/50',
            )}
          >
            <div className="rounded-lg border border-slate-400/30 bg-white/[0.04] px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-semibold text-slate-100">Home PC Only</span>
              <span className="block font-mono text-[10.5px] text-slate-400">No hotspot failover</span>
            </div>

            <div aria-hidden="true" className="hidden flex-col items-center justify-center px-1.5 md:flex">
              <span className="mb-1 rounded border border-rose-400/40 bg-[#23121B] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-rose-300">
                FIBER LOCKED
              </span>
              <div className="w-full border-t-2 border-dotted border-rose-400/50" />
            </div>

            <div className="rounded-lg border border-rose-400/45 bg-[#23121B] px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-bold text-rose-100">Home Broadband Router IP</span>
              <span className="block font-mono text-[10.5px] text-rose-300">Single-line fiber locked</span>
            </div>

            <div aria-hidden="true" className="hidden flex-col items-center justify-center px-1.5 md:flex">
              <div className="relative flex w-full items-center justify-center">
                <div className="w-full border-t-2 border-dotted border-rose-400/50" />
                <span className="absolute grid h-4 w-4 place-items-center rounded-full border border-rose-400 bg-[#3B1220] text-[10px] font-bold text-rose-300">
                  !
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-rose-400/45 bg-rose-500/12 px-3 py-1.5 text-center">
              <span className="block font-display text-[13px] font-semibold text-rose-100">Stops if Fiber Drops</span>
              <span className="block font-mono text-[10.5px] font-semibold text-rose-300">₹250–300 + plan · Halt</span>
            </div>
          </button>
        </div>
      </div>

      {/* Interactive readout strip — locked min-height for zero layout jump on hover */}
      <div className="mt-2 flex min-h-[44px] flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs sm:flex-row sm:items-center">
        <div className="min-w-0 leading-snug">
          <span className="font-mono font-bold text-emerald-300">{current.title}:</span>{' '}
          <span className="text-slate-200">{current.summary}</span>
        </div>
        <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold text-slate-300 sm:min-w-[168px] sm:text-right">
          {current.failover}
        </span>
      </div>
    </div>
  );
}
