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

      {/* Connected SVG optical fiber schematic */}
      <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#060B16] p-2.5 sm:p-3">
        <svg viewBox="0 0 760 108" className="mx-auto h-auto max-h-[96px] w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="qb-broker-fiber" x1="60" y1="59" x2="700" y2="59" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>
          </defs>

          {/* Base circuit rails symmetrically placed around centered Node 2 (206->277 and 483->554) */}
          <path
            d="M206 56 L277 56"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M206 56 L277 56"
            stroke="url(#qb-broker-fiber)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity={active >= 1 ? 0.92 : 0.4}
          />
          <circle cx="241.5" cy="56" r="4" fill="#34D399" opacity={active >= 1 ? 1 : 0.45}>
            <animate attributeName="cx" values="212;271" dur="1.6s" repeatCount="indefinite" />
          </circle>

          <path
            d="M483 56 L554 56"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M483 56 L554 56"
            stroke="url(#qb-broker-fiber)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity={active === 2 ? 0.95 : 0.45}
          />
          <circle cx="518.5" cy="56" r="4" fill="#A3E635" opacity={active === 2 ? 1 : 0.45}>
            <animate attributeName="cx" values="489;548" dur="1.6s" repeatCount="indefinite" />
          </circle>

          {/* Node 1: Broker Console */}
          <g>
            <rect
              x="16"
              y="20"
              width="190"
              height="72"
              rx="12"
              fill={active === 0 ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.04)'}
              stroke={active === 0 ? '#34D399' : 'rgba(148,163,184,0.28)'}
              strokeWidth={active === 0 ? '1.8' : '1.2'}
            />
            <text x="34" y="44" fill="#34D399" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              01 · ALLOWLIST
            </text>
            <text x="34" y="64" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Broker API Key
            </text>
            <text x="34" y="81" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              103.x.x.x saved once
            </text>
          </g>

          {/* Node 2: Mumbai Proxy (strictly centered at x=380 inside viewBox 760) */}
          <g>
            <rect
              x="277"
              y="14"
              width="206"
              height="84"
              rx="14"
              fill={active === 1 ? 'rgba(16,185,129,0.2)' : 'rgba(15,23,42,0.92)'}
              stroke={active === 1 ? '#34D399' : 'rgba(52,211,153,0.45)'}
              strokeWidth={active === 1 ? '2' : '1.3'}
            />
            <text x="380" y="38" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              02 · QUANTBRIDGE NODE
            </text>
            <text x="380" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Dedicated Static Exit
            </text>
            <text x="380" y="80" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              Mumbai · End-to-End TLS
            </text>
          </g>

          {/* Node 3: Exchange Gateway */}
          <g>
            <rect
              x="554"
              y="20"
              width="190"
              height="72"
              rx="12"
              fill={active === 2 ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.04)'}
              stroke={active === 2 ? '#84CC16' : 'rgba(148,163,184,0.28)'}
              strokeWidth={active === 2 ? '1.8' : '1.2'}
            />
            <text x="572" y="44" fill="#A3E635" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              03 · MATCH CHECK
            </text>
            <text x="572" y="64" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Broker Order Gate
            </text>
            <text x="572" y="81" fill="#6EE7B7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              Remote IP Verified ✓
            </text>
          </g>
        </svg>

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
        <span className="font-mono font-semibold text-emerald-300">{current.endpoint}</span>
        <span className="text-slate-300">{current.detail}</span>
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

      {/* Symmetrical Split-Plane Gateway Topology centered at x=410 in viewBox 820 */}
      <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#050811] p-2.5 sm:p-3">
        <svg viewBox="0 0 820 162" className="mx-auto h-auto max-h-[150px] w-full" fill="none">
          {/* Left Zone: Auth, Rate & Owner Controls (14..356) */}
          <rect x="14" y="8" width="342" height="146" rx="14" fill="rgba(255,255,255,0.025)" stroke="rgba(148,163,184,0.22)" />
          <text x="28" y="25" fill="#94A3B8" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            AUTH, ABUSE &amp; ISOLATION PLANE
          </text>

          {/* Isolation Barrier Wall symmetrically centered at x=410 (8px gaps: 356..364 and 456..464) */}
          <line x1="410" y1="14" x2="410" y2="148" stroke="rgba(52,211,153,0.45)" strokeWidth="2" strokeDasharray="5 5" />
          <rect x="364" y="65" width="92" height="30" rx="8" fill="#0B1B22" stroke="#34D399" />
          <text x="410" y="84" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            E2E TLS GATE
          </text>

          {/* Sync bus connecting left nodes cleanly through barrier to Mumbai Static Exit */}
          <path d="M344 47 H 364" stroke="rgba(52,211,153,0.38)" strokeWidth="1.4" />
          <path d="M344 78 H 364" stroke="rgba(52,211,153,0.38)" strokeWidth="1.4" />
          <path d="M344 109 H 364" stroke="rgba(52,211,153,0.38)" strokeWidth="1.4" />
          <path d="M456 80 H 464" stroke="#34D399" strokeWidth="2" />
          <circle cx="460" cy="80" r="3" fill="#34D399" className="packet-pulse-x" />

          {/* Interactive Left Control Rows */}
          {controls.slice(0, 3).map((gate, rowIdx) => {
            const y = 34 + rowIdx * 31;
            const isSelected = activeCode === gate.code;
            return (
              <g
                key={gate.code}
                role="button"
                tabIndex={0}
                aria-label={`${gate.code}: ${gate.label}`}
                onClick={() => setActiveCode(gate.code)}
                onPointerEnter={() => setActiveCode(gate.code)}
                onMouseEnter={() => setActiveCode(gate.code)}
                onFocus={() => setActiveCode(gate.code)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="26"
                  y={y}
                  width="318"
                  height="26"
                  rx="7"
                  fill={isSelected ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.04)'}
                  stroke={isSelected ? '#34D399' : 'rgba(148,163,184,0.25)'}
                  strokeWidth={isSelected ? '1.6' : '1'}
                />
                <text x="38" y={y + 16.5} fill="#34D399" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {gate.code}
                </text>
                <text x="84" y={y + 16.5} fill={isSelected ? '#FFFFFF' : '#CBD5E1'} fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  {gate.label}
                </text>
                <text x="332" y={y + 16.5} textAnchor="end" fill="#6EE7B7" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {gate.clause}
                </text>
              </g>
            );
          })}

          {/* 4th Interactive Row spanning bottom left */}
          {(() => {
            const gate = controls[3];
            const isSelected = activeCode === gate.code;
            return (
              <g
                role="button"
                tabIndex={0}
                aria-label={`${gate.code}: ${gate.label}`}
                onClick={() => setActiveCode(gate.code)}
                onPointerEnter={() => setActiveCode(gate.code)}
                onMouseEnter={() => setActiveCode(gate.code)}
                onFocus={() => setActiveCode(gate.code)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="26"
                  y="126"
                  width="318"
                  height="22"
                  rx="6"
                  fill={isSelected ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.04)'}
                  stroke={isSelected ? '#34D399' : 'rgba(148,163,184,0.25)'}
                  strokeWidth={isSelected ? '1.6' : '1'}
                />
                <text x="38" y="140.5" fill="#34D399" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {gate.code}
                </text>
                <text x="84" y="140.5" fill={isSelected ? '#FFFFFF' : '#CBD5E1'} fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  {gate.label}
                </text>
                <text x="332" y="140.5" textAnchor="end" fill="#6EE7B7" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {gate.clause}
                </text>
              </g>
            );
          })()}

          {/* Right Zone: Mumbai Static Exit & Broker Gate (464..806, exact mirror of 14..356) */}
          <rect
            x="464"
            y="8"
            width="342"
            height="146"
            rx="14"
            fill="rgba(16,185,129,0.09)"
            stroke="rgba(52,211,153,0.48)"
            strokeWidth="1.5"
          />
          <text x="484" y="30" fill="#34D399" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            MUMBAI STATIC EXIT · ISOLATED EGRESS
          </text>
          <text x="484" y="56" fill="#FFFFFF" fontSize="15.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            1-to-1 Broker TLS Tunnel
          </text>
          <text x="484" y="78" fill="#CBD5E1" fontSize="11.5" fontFamily="DM Sans, sans-serif">
            Static IPv4 / IPv6 bound only to your account
          </text>
          <text x="484" y="95" fill="#CBD5E1" fontSize="11.5" fontFamily="DM Sans, sans-serif">
            End-to-end encrypted straight to exchange APIs
          </text>
          <rect x="484" y="112" width="302" height="26" rx="6" fill="rgba(5,8,17,0.75)" stroke="rgba(52,211,153,0.38)" />
          <text x="635" y="129" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            E2E Encrypted · Broker Allowlisted ✓
          </text>
        </svg>
      </div>

      {/* Key-free Synchronized Readout */}
      <div className="mt-2 flex flex-col justify-between gap-2 rounded-xl border border-emerald-400/25 bg-white/[0.04] px-4 py-2 text-xs sm:flex-row sm:items-center">
        <div className="min-w-0">
          <span className="font-mono font-bold text-emerald-300">
            [{selected.code}] {selected.label}:
          </span>{' '}
          <span className="text-slate-200">{selected.detail}</span>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-400">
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

      {/* True Symmetrical Split-Plane SVG Architectural Topology (centered at x=410 in viewBox 820) */}
      <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#050811] p-2.5 sm:p-3">
        <svg viewBox="0 0 820 164" className="mx-auto h-auto max-h-[150px] w-full" fill="none">
          {/* Left Zone: Website & Billing Control Plane (14..356) */}
          <rect x="14" y="10" width="342" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke="rgba(148,163,184,0.22)" />
          <text x="30" y="29" fill="#94A3B8" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            WEBSITE &amp; BILLING PLANE
          </text>

          {/* Isolation Barrier Wall symmetrically centered at x=410 (8px gap each side) */}
          <line x1="410" y1="16" x2="410" y2="148" stroke="rgba(52,211,153,0.45)" strokeWidth="2" strokeDasharray="5 5" />
          <rect x="364" y="66" width="92" height="30" rx="8" fill="#0B1B22" stroke="#34D399" />
          <text x="410" y="85" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            6H ISOLATION
          </text>

          {/* Sync bus connecting left nodes cleanly through isolation wall to Data Plane */}
          <path d="M342 54 H 364" stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" />
          <path d="M342 92 H 364" stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" />
          <path d="M342 130 H 364" stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" />
          <path d="M456 81 H 464" stroke="#34D399" strokeWidth="2" />
          <circle cx="460" cy="81" r="3" fill="#34D399" className="packet-pulse-x" />

          {/* Interactive Left Plane Nodes */}
          {[0, 1, 3].map((nodeIdx, rowPos) => {
            const node = nodes[nodeIdx];
            const y = 39 + rowPos * 37;
            const active = selectedIdx === nodeIdx;
            return (
              <g
                key={node.name}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedIdx(nodeIdx)}
                onPointerEnter={() => setSelectedIdx(nodeIdx)}
                onMouseEnter={() => setSelectedIdx(nodeIdx)}
                onFocus={() => setSelectedIdx(nodeIdx)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="28"
                  y={y}
                  width="314"
                  height="30"
                  rx="8"
                  fill={active ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.04)'}
                  stroke={active ? '#34D399' : 'rgba(148,163,184,0.25)'}
                  strokeWidth={active ? '1.6' : '1'}
                />
                <text x="42" y={y + 19} fill={active ? '#FFFFFF' : '#CBD5E1'} fontSize="11.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  {node.name}
                </text>
                <text x="328" y={y + 19} textAnchor="end" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  OK ✓
                </text>
              </g>
            );
          })}

          {/* Right Zone: Decoupled Data Plane (464..806, exact mirror of 14..356) */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedIdx(2)}
            onPointerEnter={() => setSelectedIdx(2)}
            onMouseEnter={() => setSelectedIdx(2)}
            onFocus={() => setSelectedIdx(2)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="464"
              y="10"
              width="342"
              height="144"
              rx="14"
              fill={selectedIdx === 2 ? 'rgba(16,185,129,0.18)' : 'rgba(16,185,129,0.08)'}
              stroke={selectedIdx === 2 ? '#34D399' : 'rgba(52,211,153,0.45)'}
              strokeWidth={selectedIdx === 2 ? '2' : '1.4'}
            />
            <text x="484" y="33" fill="#34D399" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ISOLATED DATA PLANE · MUMBAI
            </text>
            <text x="484" y="61" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Proxy Forwarding Cluster
            </text>
            <text x="484" y="83" fill="#CBD5E1" fontSize="11.5" fontFamily="DM Sans, sans-serif">
              Routes active IPv4 &amp; IPv6 broker sessions
            </text>
            <text x="484" y="100" fill="#CBD5E1" fontSize="11.5" fontFamily="DM Sans, sans-serif">
              independently from website or billing state
            </text>
            <rect x="484" y="117" width="302" height="25" rx="6" fill="rgba(5,8,17,0.75)" stroke="rgba(52,211,153,0.35)" />
            <text x="635" y="133.5" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              Egress: 103.x.x.x · Active Routing ✓
            </text>
          </g>
        </svg>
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
        <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-400">{current.plane}</span>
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

      {/* Animated SVG Multi-Plane Flow */}
      <div className="mt-3 overflow-hidden rounded-xl border border-slate-800/70 bg-[#060B16] p-3 text-white sm:p-3.5">
        <svg viewBox="0 0 820 112" className="mx-auto h-auto max-h-[96px] w-full" fill="none" aria-hidden="true">
          <line x1="120" y1="56" x2="700" y2="56" stroke="rgba(148,163,184,0.25)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="56" x2="700" y2="56" stroke="#10B981" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="195" cy="56" r="3.6" fill="#34D399" className="packet-pulse-x" />
          <circle cx="485" cy="56" r="3.6" fill="#84CC16" className="packet-pulse-x packet-pulse-delay" />

          {planes.map((plane, idx) => {
            const boxX = idx === 0 ? 290 : idx === 1 ? 26 : 554;
            const active = activePlane === idx;
            return (
              <g key={plane.label}>
                <rect
                  x={boxX}
                  y="18"
                  width="240"
                  height="76"
                  rx="12"
                  fill={active ? 'rgba(16,185,129,0.2)' : '#0E1629'}
                  stroke={active ? '#34D399' : 'rgba(148,163,184,0.3)'}
                  strokeWidth={active ? '1.8' : '1.2'}
                />
                <text x={boxX + 18} y="42" fill="#34D399" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {plane.label.toUpperCase()}
                </text>
                <text x={boxX + 18} y="65" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  {plane.value}
                </text>
                <text x={boxX + 18} y="82" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {plane.badge}
                </text>
              </g>
            );
          })}
        </svg>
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

      {/* Multi-hop animated SVG network topology — strictly centered symmetrically around x=420 */}
      <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#050811] p-2">
        <svg viewBox="0 0 840 188" className="mx-auto h-auto max-h-[164px] w-full" fill="none">
          {/* Column headers aligned strictly over box centers (98, 420, 742) */}
          <text x="98" y="13" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            1. ORIGIN DEVICE
          </text>
          <text x="420" y="13" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            2. STATIC EGRESS HOP
          </text>
          <text x="742" y="13" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            3. BROKER ALLOWLIST
          </text>

          {/* Lane 1: QuantBridge Proxy */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPath('qb')}
            onPointerEnter={() => setSelectedPath('qb')}
            onMouseEnter={() => setSelectedPath('qb')}
            onFocus={() => setSelectedPath('qb')}
            className="cursor-pointer"
          >
            <rect
              x="4"
              y="22"
              width="832"
              height="48"
              rx="10"
              fill={selectedPath === 'qb' ? 'rgba(16,185,129,0.14)' : 'rgba(255,255,255,0.025)'}
              stroke={selectedPath === 'qb' ? '#34D399' : 'rgba(148,163,184,0.22)'}
              strokeWidth="1.5"
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            {/* Origin box (14..182, center 98) */}
            <rect x="14" y="29" width="168" height="34" rx="7" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.42)" />
            <text x="98" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Laptop / VPS Algo
            </text>
            <text x="98" y="56" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Wi-Fi ⇄ 5G Hotspot
            </text>

            {/* Connector 1 -> 2 (182..297, mid 239.5) */}
            <line x1="182" y1="46" x2="297" y2="46" stroke={selectedPath === 'qb' ? '#34D399' : 'rgba(148,163,184,0.3)'} strokeWidth="2" />
            {selectedPath === 'qb' ? (
              <line x1="182" y1="46" x2="297" y2="46" stroke="#6EE7B7" strokeWidth="2" className="signal-rail" />
            ) : null}
            <circle cx="196" cy="46" r="3" fill="#34D399" className="packet-pulse-x" />
            <rect x="202" y="31" width="75" height="12" rx="4" fill="#0B1B22" stroke="rgba(52,211,153,0.35)" />
            <text x="239.5" y="39.5" textAnchor="middle" fill="#6EE7B7" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              TLS 1.3 CONNECT
            </text>

            {/* Middle exit node (297..543, center 420) */}
            <rect x="297" y="28" width="246" height="36" rx="8" fill="#0B2223" stroke="#34D399" strokeOpacity={selectedPath === 'qb' ? '0.92' : '0.45'} />
            <text x="420" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              QuantBridge Mumbai Exit
            </text>
            <text x="420" y="57" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              SNAT 103.x.x.x · Same IP on any net
            </text>

            {/* Connector 2 -> 3 (543..658, mid 600.5) */}
            <line x1="543" y1="46" x2="658" y2="46" stroke={selectedPath === 'qb' ? '#34D399' : 'rgba(148,163,184,0.3)'} strokeWidth="2" />
            {selectedPath === 'qb' ? (
              <line x1="543" y1="46" x2="658" y2="46" stroke="#6EE7B7" strokeWidth="2" className="signal-rail" />
            ) : null}
            <circle cx="556" cy="46" r="3" fill="#34D399" className="packet-pulse-x packet-pulse-delay" />
            <rect x="570" y="31" width="61" height="12" rx="4" fill="#0B1B22" stroke="rgba(52,211,153,0.35)" />
            <text x="600.5" y="39.5" textAnchor="middle" fill="#6EE7B7" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              MATCH IP
            </text>

            {/* Broker target (658..826, center 742) */}
            <rect x="658" y="29" width="168" height="34" rx="7" fill="rgba(16,185,129,0.2)" stroke="#34D399" />
            <text x="742" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Broker API Whitelist
            </text>
            <text x="742" y="57" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ₹150–350/mo · Hotspot-safe ✓
            </text>
          </g>

          {/* Lane 2: Cloud VPS */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPath('cloud')}
            onPointerEnter={() => setSelectedPath('cloud')}
            onMouseEnter={() => setSelectedPath('cloud')}
            onFocus={() => setSelectedPath('cloud')}
            className="cursor-pointer"
          >
            <rect
              x="4"
              y="76"
              width="832"
              height="48"
              rx="10"
              fill={selectedPath === 'cloud' ? 'rgba(99,102,241,0.16)' : 'rgba(255,255,255,0.025)'}
              stroke={selectedPath === 'cloud' ? '#818CF8' : 'rgba(148,163,184,0.22)'}
              strokeWidth="1.5"
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            <rect x="14" y="83" width="168" height="34" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.28)" />
            <text x="98" y="98" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Remote SSH Code
            </text>
            <text x="98" y="110" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Must host on VM
            </text>

            <line x1="182" y1="100" x2="297" y2="100" stroke="rgba(129,140,248,0.45)" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="202" y="85" width="75" height="12" rx="4" fill="#131936" stroke="rgba(129,140,248,0.35)" />
            <text x="239.5" y="93.5" textAnchor="middle" fill="#A5B4FC" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              SSH / VM ONLY
            </text>

            <rect x="297" y="82" width="246" height="36" rx="8" fill="#131936" stroke="rgba(129,140,248,0.55)" />
            <text x="420" y="98" textAnchor="middle" fill="#E0E7FF" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              AWS / Cloud VM + Elastic IP
            </text>
            <text x="420" y="111" textAnchor="middle" fill="#A5B4FC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Linux, firewall &amp; OS patches
            </text>

            <line x1="543" y1="100" x2="658" y2="100" stroke="rgba(129,140,248,0.45)" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="658" y="83" width="168" height="34" rx="7" fill="rgba(99,102,241,0.12)" stroke="rgba(129,140,248,0.4)" />
            <text x="742" y="98" textAnchor="middle" fill="#E0E7FF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Broker API Whitelist
            </text>
            <text x="742" y="111" textAnchor="middle" fill="#A5B4FC" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              ₹700–1,000+/mo · DevOps
            </text>
          </g>

          {/* Lane 3: Home ISP Static IP */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPath('isp')}
            onPointerEnter={() => setSelectedPath('isp')}
            onMouseEnter={() => setSelectedPath('isp')}
            onFocus={() => setSelectedPath('isp')}
            className="cursor-pointer"
          >
            <rect
              x="4"
              y="130"
              width="832"
              height="48"
              rx="10"
              fill={selectedPath === 'isp' ? 'rgba(244,63,94,0.14)' : 'rgba(255,255,255,0.025)'}
              stroke={selectedPath === 'isp' ? '#FB7185' : 'rgba(148,163,184,0.22)'}
              strokeWidth="1.5"
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            <rect x="14" y="137" width="168" height="34" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.28)" />
            <text x="98" y="152" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Home PC Only
            </text>
            <text x="98" y="164" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              No hotspot failover
            </text>

            <line x1="182" y1="154" x2="297" y2="154" stroke="rgba(251,113,133,0.45)" strokeWidth="1.8" strokeDasharray="3 4" />
            <rect x="202" y="139" width="75" height="12" rx="4" fill="#23121B" stroke="rgba(251,113,133,0.4)" />
            <text x="239.5" y="147.5" textAnchor="middle" fill="#FDA4AF" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              FIBER LOCKED
            </text>

            <rect x="297" y="136" width="246" height="36" rx="8" fill="#23121B" stroke="rgba(251,113,133,0.45)" />
            <text x="420" y="152" textAnchor="middle" fill="#FECDD3" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Home Broadband Router IP
            </text>
            <text x="420" y="165" textAnchor="middle" fill="#FDA4AF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Single-line fiber locked
            </text>

            <line x1="543" y1="154" x2="658" y2="154" stroke="rgba(251,113,133,0.45)" strokeWidth="1.8" strokeDasharray="3 4" />
            <circle cx="600.5" cy="154" r="8" fill="#3B1220" stroke="#FB7185" />
            <text x="600.5" y="157.5" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
              !
            </text>

            <rect x="658" y="137" width="168" height="34" rx="7" fill="rgba(244,63,94,0.12)" stroke="rgba(251,113,133,0.45)" />
            <text x="742" y="152" textAnchor="middle" fill="#FECDD3" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Stops if Fiber Drops
            </text>
            <text x="742" y="165" textAnchor="middle" fill="#FDA4AF" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              ₹250–300 + plan · Halt
            </text>
          </g>
        </svg>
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
