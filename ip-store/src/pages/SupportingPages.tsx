import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  brand,
  operationalCopy,
  postClickCopy,
  reliabilityPage,
  routes,
  seo,
  withPlaceholder,
} from '@/config/siteConfig';
import { terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import { pricingService } from '@/services/api/pricingService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { CopyButton } from '@/components/ui/CopyButton';
import { useHelpBot } from '@/components/ui/HelpBot';
import { Reveal } from '@/components/ui/Reveal';
import {
  ProductSnapshotDiagram,
  StatusTopologyDiagram,
} from '@/components/ui/ContextDiagrams';
import { LiveGeoMap } from '@/components/ui/LiveGeoMap';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/cn';
import type { IpProtocol, TermMonths } from '@/types';

/* ------------------------------------------------------------------ */
/* Check My IP                                                        */
/* ------------------------------------------------------------------ */

interface GeoLookupRecord {
  status: 'loading' | 'ready' | 'unavailable';
  checkedIp: string | null;
  protocolClass: 'IPv4' | 'IPv6' | null;
  asn: string | null;
  isp: string | null;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  latitude: number | null;
  longitude: number | null;
  errorMessage?: string;
}

interface LiveIpProbe {
  status: 'loading' | 'ready' | 'unavailable';
  ipv4: string | null;
  ipv6: string | null;
  geo: GeoLookupRecord;
}

const INITIAL_GEO: GeoLookupRecord = {
  status: 'loading',
  checkedIp: null,
  protocolClass: null,
  asn: null,
  isp: null,
  country: null,
  countryCode: null,
  region: null,
  city: null,
  timezone: null,
  latitude: null,
  longitude: null,
};

const INITIAL_PROBE: LiveIpProbe = {
  status: 'loading',
  ipv4: null,
  ipv6: null,
  geo: INITIAL_GEO,
};

function parseGeoPayload(data: Record<string, unknown> | null, fallbackIp?: string | null): GeoLookupRecord {
  if (!data || data.success === false) {
    return {
      ...INITIAL_GEO,
      status: 'unavailable',
      checkedIp: fallbackIp ?? null,
      errorMessage: typeof data?.message === 'string' ? data.message : 'Unable to resolve network metadata for that IP.',
    };
  }
  const ipStr = typeof data.ip === 'string' ? data.ip : fallbackIp ?? null;
  const conn = (data.connection ?? {}) as Record<string, unknown>;
  const tzObj = (data.timezone ?? {}) as Record<string, unknown>;

  const asnNum = conn.asn ? `AS${String(conn.asn)}` : null;
  const isp =
    typeof conn.isp === 'string' && conn.isp
      ? conn.isp
      : typeof conn.org === 'string' && conn.org
        ? conn.org
        : null;

  return {
    status: 'ready',
    checkedIp: ipStr,
    protocolClass: ipStr ? (ipStr.includes(':') ? 'IPv6' : 'IPv4') : null,
    asn: asnNum,
    isp,
    country: typeof data.country === 'string' ? data.country : null,
    countryCode: typeof data.country_code === 'string' ? data.country_code : null,
    region: typeof data.region === 'string' ? data.region : null,
    city: typeof data.city === 'string' ? data.city : null,
    timezone: typeof tzObj.id === 'string' ? tzObj.id : null,
    latitude: typeof data.latitude === 'number' ? data.latitude : null,
    longitude: typeof data.longitude === 'number' ? data.longitude : null,
  };
}

function isValidIpInput(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 45) return false;
  // IPv4 or IPv6 character check
  const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  const ipv6Regex = /^[0-9a-fA-F:]+$/i;
  return ipv4Regex.test(trimmed) || (trimmed.includes(':') && ipv6Regex.test(trimmed));
}

const CHECK_IP_INFO_CARDS = [
  {
    title: 'How Geolocation Works',
    body: 'IP geolocation maps your public address to network locations registered by ISPs and regional internet registries (APNIC/RIPE).',
  },
  {
    title: 'Accuracy Notice',
    body: 'Location accuracy varies by ISP routing gateway. Mobile carrier IPs often terminate in major metro PoPs rather than street addresses.',
  },
  {
    title: 'Privacy & Security',
    body: 'Every website and broker API sees your public IP and ISP ASN. A dedicated static IP keeps that identity consistent across switches.',
  },
  {
    title: 'Custom IP Lookup',
    body: 'Inspect any public IPv4 or IPv6 address—including your QuantBridge Mumbai static IP—to verify ASN, city, and routing coordinates.',
  },
] as const;

export function CheckMyIpPage() {
  useDocumentMeta({ title: seo.checkMyIp.title, description: seo.home.description });
  const [probe, setProbe] = useState<LiveIpProbe>(INITIAL_PROBE);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [customGeo, setCustomGeo] = useState<GeoLookupRecord | null>(null);
  const lookupAbortRef = useRef<AbortController | null>(null);

  const safeJson = useCallback(async (url: string, signal?: AbortSignal) => {
    try {
      const res = await fetch(url, { signal, cache: 'no-store' });
      if (!res.ok) return null;
      return (await res.json()) as Record<string, unknown>;
    } catch {
      return null;
    }
  }, []);

  const runIpProbe = useCallback(
    async (signal?: AbortSignal) => {
      setProbe((prev) => ({ ...prev, status: 'loading', geo: { ...prev.geo, status: 'loading' } }));

      const [v4Res, v6Res, geoRes] = await Promise.all([
        safeJson('https://api.ipify.org?format=json', signal),
        safeJson('https://api64.ipify.org?format=json', signal),
        safeJson('https://ipwho.is/', signal),
      ]);

      if (signal?.aborted) return;

      const rawV4 = typeof v4Res?.ip === 'string' ? v4Res.ip : null;
      const rawAny = typeof v6Res?.ip === 'string' ? v6Res.ip : null;
      const geoIp = typeof geoRes?.ip === 'string' ? geoRes.ip : null;

      const ipv4 =
        rawV4 && !rawV4.includes(':')
          ? rawV4
          : rawAny && !rawAny.includes(':')
            ? rawAny
            : geoIp && !geoIp.includes(':')
              ? geoIp
              : null;

      const ipv6 =
        rawAny && rawAny.includes(':')
          ? rawAny
          : geoIp && geoIp.includes(':')
            ? geoIp
            : null;

      const parsedGeo = parseGeoPayload(geoRes, ipv4 ?? ipv6);
      if (!ipv4 && !ipv6 && parsedGeo.status !== 'ready') {
        setProbe({ ...INITIAL_PROBE, status: 'unavailable', geo: { ...INITIAL_GEO, status: 'unavailable' } });
        return;
      }

      setProbe({
        status: 'ready',
        ipv4,
        ipv6,
        geo: parsedGeo,
      });
    },
    [safeJson],
  );

  useEffect(() => {
    const controller = new AbortController();
    void runIpProbe(controller.signal);
    return () => {
      controller.abort();
      lookupAbortRef.current?.abort();
    };
  }, [runIpProbe]);

  const handleAnalyzeIp = async (targetIp: string) => {
    const trimmed = targetIp.trim();
    if (!isValidIpInput(trimmed)) {
      setLookupError('Enter a valid public IPv4 (e.g. 8.8.8.8) or IPv6 address.');
      return;
    }
    setLookupError(null);
    setLookupInput(trimmed);
    lookupAbortRef.current?.abort();
    const controller = new AbortController();
    lookupAbortRef.current = controller;

    setCustomGeo({ ...INITIAL_GEO, status: 'loading', checkedIp: trimmed });
    const geoRes = await safeJson(`https://ipwho.is/${encodeURIComponent(trimmed)}`, controller.signal);
    if (controller.signal.aborted) return;
    setCustomGeo(parseGeoPayload(geoRes, trimmed));
  };

  const resetToVisitorIp = () => {
    lookupAbortRef.current?.abort();
    setCustomGeo(null);
    setLookupInput('');
    setLookupError(null);
  };

  const displayedGeo = customGeo ?? probe.geo;
  const isCustomLookup = customGeo !== null;

  return (
    <>
      {/* Hero + Live Connection & Custom Geo Diagnostic */}
      <section className="bg-fintech-indigo bg-fintech-grid-light flex min-h-[calc(100svh-var(--navbar-height))] flex-col justify-center overflow-x-clip border-b border-slate-200/80 py-5 dark:border-white/10 sm:py-6">
        <div className="shell space-y-4 sm:space-y-5">
          {/* Header Bar */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-white/10 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow">Network diagnostics</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {probe.status === 'loading' ? 'Checking link' : 'Live IP & Geo'}
                </span>
              </div>
              <h1 className="mt-0.5 font-display text-[clamp(1.45rem,1.2rem+1vw,1.95rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink dark:text-white">
                IP Connection &amp; Geo Diagnostic
              </h1>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                Inspect your live IPv4/IPv6 identity, test any IP address with geo &amp; ASN lookup, and locate subnet coordinates on the map.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isCustomLookup ? (
                <button
                  type="button"
                  onClick={resetToVisitorIp}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/60 hover:text-ink dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-200"
                >
                  ↺ My connection
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => void runIpProbe()}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-display text-xs font-semibold text-ink shadow-2xs transition-colors duration-150 hover:border-emerald-500/65 hover:bg-emerald-50/70 hover:text-emerald-900 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-100 dark:hover:border-emerald-400/55 dark:hover:bg-[#1E2540]"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M13.5 8a5.5 5.5 0 1 1-1.4-3.65M13.5 2.5v2.4h-2.4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {probe.status === 'loading' ? 'Running check…' : 'Re-Run Connection Test'}
              </button>
            </div>
          </div>

          {/* Row 1: Dual Side-by-Side IPv4 & IPv6 Protocol Cards */}
          <div className="grid grid-cols-1 items-stretch gap-2.5 md:grid-cols-2">
            {/* IPv4 Card */}
            <article className="fx-card group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 transition-[border-color,background-color,box-shadow] duration-150 hover:border-emerald-500/65 hover:bg-emerald-50/40 hover:shadow-md dark:border-white/10 dark:bg-[#171A2E] dark:hover:border-emerald-400/60 dark:hover:bg-[#1D233D] sm:p-3.5">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    IPv4 routing protocol
                  </span>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200">
                    Standard
                  </span>
                </div>

                <p className="mt-1.5 break-all font-mono text-[clamp(1.15rem,0.98rem+0.7vw,1.45rem)] font-bold tracking-tight text-ink dark:text-white num">
                  {probe.ipv4 ?? (probe.status === 'loading' ? 'Detecting IPv4…' : 'No IPv4 detected')}
                </p>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-slate-600 dark:text-slate-300">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-2 w-2 rounded-full',
                      probe.ipv4 ? 'bg-emerald-500' : 'bg-slate-400',
                    )}
                  />
                  {probe.ipv4 ? 'Connected via IPv4' : 'IPv4 not reported'}
                </span>

                <div className="flex items-center gap-2">
                  {probe.ipv4 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void handleAnalyzeIp(probe.ipv4!)}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                      >
                        Inspect geo
                      </button>
                      <CopyButton
                        variant="quiet"
                        value={probe.ipv4}
                        label="Copy IPv4"
                        copiedLabel="Copied ✓"
                        className="shrink-0 px-2.5 py-0.5 text-xs"
                      />
                    </>
                  ) : null}
                </div>
              </div>
            </article>

            {/* IPv6 Card */}
            <article className="fx-card group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 transition-[border-color,background-color,box-shadow] duration-150 hover:border-emerald-500/65 hover:bg-emerald-50/40 hover:shadow-md dark:border-white/10 dark:bg-[#171A2E] dark:hover:border-emerald-400/60 dark:hover:bg-[#1D233D] sm:p-3.5">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    IPv6 routing protocol
                  </span>
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                    Next-Gen
                  </span>
                </div>

                <p
                  className={cn(
                    'mt-1.5 break-all font-mono font-bold tracking-tight num',
                    probe.ipv6
                      ? 'text-[clamp(1rem,0.9rem+0.5vw,1.25rem)] text-ink dark:text-white'
                      : 'text-[15px] text-slate-500 dark:text-slate-400',
                  )}
                >
                  {probe.ipv6 ?? (probe.status === 'loading' ? 'Detecting IPv6…' : 'IPv4-only connection')}
                </p>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-slate-600 dark:text-slate-300">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-2 w-2 rounded-full',
                      probe.ipv6 ? 'bg-emerald-500' : 'bg-amber-400',
                    )}
                  />
                  {probe.ipv6 ? 'Compatible with IPv6 broker APIs' : 'No IPv6 prefix on current ISP link'}
                </span>

                <div className="flex items-center gap-2">
                  {probe.ipv6 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void handleAnalyzeIp(probe.ipv6!)}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                      >
                        Inspect geo
                      </button>
                      <CopyButton
                        variant="quiet"
                        value={probe.ipv6}
                        label="Copy IPv6"
                        copiedLabel="Copied ✓"
                        className="shrink-0 px-2.5 py-0.5 text-xs"
                      />
                    </>
                  ) : null}
                </div>
              </div>
            </article>
          </div>

          {/* Row 2: Real OpenStreetMap Interactive Geographic Mapping (Left) + Custom IP Analyzer & Subnet Metadata (Right) */}
          <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <LiveGeoMap
              latitude={displayedGeo.latitude}
              longitude={displayedGeo.longitude}
              city={displayedGeo.city}
              region={displayedGeo.region}
              countryCode={displayedGeo.countryCode}
              country={displayedGeo.country}
              timezone={displayedGeo.timezone}
              isCustomLookup={isCustomLookup}
              isLoading={displayedGeo.status === 'loading'}
            />

            {/* Right Stack: Custom IP Lookup Input + Subnet & ISP Metadata Card */}
            <div className="flex h-full min-w-0 flex-col gap-2.5">
              {/* Custom IP Analyzer & Search */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleAnalyzeIp(lookupInput);
                }}
                className="fx-card min-w-0 rounded-2xl border border-slate-200/90 bg-white p-3 dark:border-white/10 dark:bg-[#171A2E]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="custom-ip-lookup"
                    className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400"
                  >
                    Custom IP lookup &amp; analyzer
                  </label>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px]">
                    <button
                      type="button"
                      onClick={() => void handleAnalyzeIp('8.8.8.8')}
                      className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-slate-600 transition-colors hover:border-emerald-500/60 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300"
                    >
                      8.8.8.8
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleAnalyzeIp('1.1.1.1')}
                      className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-slate-600 transition-colors hover:border-emerald-500/60 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300"
                    >
                      1.1.1.1
                    </button>
                  </div>
                </div>

                <div className="mt-1.5 flex flex-col gap-2 min-[400px]:flex-row">
                  <input
                    id="custom-ip-lookup"
                    type="text"
                    value={lookupInput}
                    onChange={(e) => {
                      setLookupInput(e.target.value);
                      if (lookupError) setLookupError(null);
                    }}
                    placeholder="Enter IPv4 or IPv6 (e.g. 8.8.8.8 or 2001:4860:4860::8888)"
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs text-ink placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15 dark:border-white/15 dark:bg-[#0D1324] dark:text-white dark:placeholder:text-slate-500"
                  />
                  <Button type="submit" size="sm" className="shrink-0 px-4">
                    {displayedGeo.status === 'loading' && isCustomLookup ? 'Scanning…' : 'Lookup'}
                  </Button>
                </div>
                {lookupError ? (
                  <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">{lookupError}</p>
                ) : null}
                {isCustomLookup && displayedGeo.status === 'unavailable' && displayedGeo.errorMessage ? (
                  <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                    {displayedGeo.errorMessage}
                  </p>
                ) : null}
              </form>

              {/* Subnet & ISP Metadata Card */}
              <article className="fx-card flex flex-1 min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-3 dark:border-white/10 dark:bg-[#171A2E]">
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-1.5 dark:border-white/10">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    Subnet &amp; ISP metadata
                  </span>
                  {displayedGeo.protocolClass ? (
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {displayedGeo.protocolClass}
                    </span>
                  ) : null}
                </div>

                <dl className="mt-1.5 divide-y divide-slate-200/75 text-xs dark:divide-white/10">
                  {[
                    ['Checked IP', displayedGeo.checkedIp ?? '—', true],
                    ['ISP Provider', displayedGeo.isp ?? '—', false],
                    ['Autonomous System (ASN)', displayedGeo.asn ?? '—', true],
                    [
                      'City / Region',
                      displayedGeo.city && displayedGeo.region
                        ? `${displayedGeo.city}, ${displayedGeo.region}`
                        : displayedGeo.city ?? displayedGeo.region ?? '—',
                      false,
                    ],
                    [
                      'Country / ISO',
                      displayedGeo.country
                        ? `${displayedGeo.country}${displayedGeo.countryCode ? ` (${displayedGeo.countryCode})` : ''}`
                        : '—',
                      false,
                    ],
                    ['Network Timezone', displayedGeo.timezone ?? '—', true],
                  ].map(([label, val, mono]) => (
                    <div key={String(label)} className="flex items-center justify-between gap-3 py-1 first:pt-0 last:pb-0">
                      <dt className="shrink-0 text-slate-500 dark:text-slate-400">{label}</dt>
                      <dd
                        className={cn(
                          'min-w-0 truncate text-right font-semibold text-ink dark:text-slate-100',
                          mono && 'font-mono',
                        )}
                        title={String(val)}
                      >
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </div>

        </div>
      </section>

      {/* Reference notes & action strip on their own clean band below the fold */}
      <section className="bg-fintech-mint border-b border-slate-200/80 py-6 dark:border-white/10 sm:py-8">
        <div className="shell space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CHECK_IP_INFO_CARDS.map((card) => (
              <div
                key={card.title}
                className="group rounded-xl border border-slate-200/85 bg-white/95 p-4 transition-colors duration-150 hover:border-emerald-500/60 hover:bg-emerald-50/40 dark:border-white/10 dark:bg-[#171A2E]/95 dark:hover:border-emerald-400/55 dark:hover:bg-[#1D233D]"
              >
                <h2 className="font-display text-xs font-semibold text-emerald-700 transition-colors group-hover:text-emerald-800 dark:text-emerald-400 dark:group-hover:text-emerald-300 sm:text-[13px]">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/95 px-5 py-4 dark:border-white/10 dark:bg-[#171A2E] sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h2 className="font-display text-base font-semibold text-ink dark:text-slate-100">
                Need a fixed SEBI-compliant static IP?
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                Switch to a dedicated QuantBridge Mumbai exit IP so your broker sees one fixed address across Wi-Fi, hotspot, or VPS changes.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <ButtonLink to={routes.setupGuides} variant="outline" size="md">
                Setup guides →
              </ButtonLink>
              <ButtonLink to={routes.getIp} variant="accent" size="md">
                Get your static IP
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* IPv6 Guide                                                         */
/* ------------------------------------------------------------------ */

export function Ipv6GuidePage() {
  useDocumentMeta({ title: seo.ipv6Guide.title, description: seo.home.description });
  const [monthsByProtocol, setMonthsByProtocol] = useState<{ ipv6: TermMonths; ipv4: TermMonths }>({
    ipv6: 1,
    ipv4: 1,
  });
  const [focusProtocol, setFocusProtocol] = useState<IpProtocol>('ipv6');

  const activeMonths = monthsByProtocol[focusProtocol];
  const ipv6Months = monthsByProtocol.ipv6;
  const ipv4Months = monthsByProtocol.ipv4;

  const setActiveProtocolMonths = (nextMonths: TermMonths) => {
    setMonthsByProtocol((prev) => ({
      ...prev,
      [focusProtocol]: nextMonths,
    }));
  };

  const ipv6Quote = useMemo(
    () => pricingService.estimate({ protocol: 'ipv6', months: ipv6Months, quantity: 1, extraBrokers: 0 }),
    [ipv6Months],
  );
  const ipv4Quote = useMemo(
    () => pricingService.estimate({ protocol: 'ipv4', months: ipv4Months, quantity: 1, extraBrokers: 0 }),
    [ipv4Months],
  );

  // Comparison savings for IPv6 over the selected IPv6 term vs equivalent IPv4 term
  const ipv4SameTermForV6 = pricingService.estimate({ protocol: 'ipv4', months: ipv6Months, quantity: 1, extraBrokers: 0 });
  const ipv6SavingsInr = ipv4SameTermForV6.subtotalInr - ipv6Quote.subtotalInr;
  const activeQuote = focusProtocol === 'ipv6' ? ipv6Quote : ipv4Quote;

  return (
    <div className="lg:fold-frame">
      <PageHeader
        compact
        eyebrow="IPv6 guide"
        title="IPv6 (₹150/month) vs IPv4 (₹350/month)"
        intro={
          <p>
            IPv6 costs ₹150/month + GST instead of ₹350/month + GST, but only use it if your broker explicitly supports
            whitelisting IPv6 addresses.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                  {focusProtocol === 'ipv6' ? 'Selected · IPv6 plan' : 'Selected · IPv4 plan'} ({activeMonths} mo)
                </p>
                <span
                  key={`sav-top-${focusProtocol}-${activeMonths}`}
                  className="qb-digit-roll shrink-0 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300 num"
                >
                  {focusProtocol === 'ipv6'
                    ? `Save ${formatInr(ipv6SavingsInr)} vs IPv4`
                    : `${formatInr(ipv4Quote.totalInr)} incl. GST`}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="shrink-0 text-slate-300">
                    {focusProtocol.toUpperCase()} ({activeMonths} mo)
                  </dt>
                  <dd className="text-right font-mono font-semibold text-emerald-300 num">
                    {formatInr(activeQuote.subtotalInr)} + GST ({formatInr(activeQuote.totalInr)} total)
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="shrink-0 text-slate-300">Rate</dt>
                  <dd className="text-right font-mono font-semibold text-white num">
                    {focusProtocol === 'ipv6' ? '₹150/mo + GST' : '₹350/mo + GST'}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-0.5">
                  <dt className="shrink-0 text-slate-300">Protocol fallback</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">Strict isolation (no fallback)</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-5">
        <div className="shell space-y-2.5">
          <Reveal className="flex flex-col justify-between gap-2 border-b border-emerald-900/12 pb-2 dark:border-white/10 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Cost comparison</p>
              <h2 className="mt-0.5 h3">
                Select {focusProtocol === 'ipv6' ? 'IPv6' : 'IPv4'} term before you choose
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SlidingTabs
                ariaLabel="Choose protocol to adjust"
                size="sm"
                tone="soft"
                value={focusProtocol}
                onChange={setFocusProtocol}
                options={[
                  { id: 'ipv6', label: 'IPv6 · ₹150/mo' },
                  { id: 'ipv4', label: 'IPv4 · ₹350/mo' },
                ]}
              />
              <SlidingTabs
                ariaLabel={`Billing duration for ${focusProtocol.toUpperCase()}`}
                size="sm"
                tone="light"
                value={activeMonths}
                onChange={setActiveProtocolMonths}
                options={terms.map((t) => ({ id: t.months, label: t.label }))}
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {/* IPv6 Card */}
            <Reveal className="h-full">
              <article
                onClick={() => setFocusProtocol('ipv6')}
                className={cn(
                  'fx-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden p-3 transition-all duration-200 ease-out sm:p-3.5',
                  focusProtocol === 'ipv6'
                    ? 'border-emerald-500/75 ring-1 ring-emerald-500/30 shadow-[0_14px_34px_-14px_rgba(16,185,129,0.28)] dark:border-emerald-400/70 dark:ring-emerald-400/30'
                    : 'hover:border-emerald-500/50 dark:hover:border-emerald-400/45',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 transition-transform duration-200 ease-out',
                    focusProtocol === 'ipv6' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">When to pick IPv6</span>
                    <span key={`v6-${ipv6Months}`} className="qb-digit-roll font-mono text-sm font-bold text-emerald-700 num dark:text-emerald-300">
                      {formatInr(ipv6Quote.subtotalInr)} + GST ({ipv6Months} mo)
                    </span>
                  </div>
                  <h3 className="mt-1 h3">Zerodha &amp; IPv6-ready brokers</h3>
                  <p className="mt-1 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
                    Zerodha accepts both IPv4 and IPv6 static IPs (2001:db8::x). If you trade on Zerodha and want the lowest
                    monthly rate, IPv6 works out of the box and saves{' '}
                    <span key={`sav-txt-${ipv6Months}`} className="qb-digit-roll inline-block font-semibold text-emerald-700 dark:text-emerald-300">
                      {formatInr(ipv6SavingsInr)} + GST
                    </span>{' '}
                    over {ipv6Months} month{ipv6Months > 1 ? 's' : ''}.
                  </p>

                  {/* Complete protocol architecture panel */}
                  <div
                    aria-hidden="true"
                    className="mt-2 rounded-xl border border-emerald-500/25 bg-slate-50/90 p-2 dark:border-emerald-400/25 dark:bg-[#0D1324]"
                  >
                    <svg viewBox="0 0 340 54" className="mx-auto h-auto max-h-[40px] w-full" fill="none">
                      <rect x="2" y="4" width="100" height="46" rx="7" fill="var(--diagram-card)" stroke="var(--diagram-mint-border)" />
                      <text x="52" y="21" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        128-BIT IPv6
                      </text>
                      <text x="52" y="38" textAnchor="middle" fill="var(--diagram-ink)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        2001:db8::x
                      </text>

                      <rect x="122" y="4" width="96" height="46" rx="7" fill="#111322" stroke="rgba(52,211,153,0.45)" />
                      <text x="170" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Mumbai Node
                      </text>
                      <text x="170" y="37" textAnchor="middle" fill="#34D399" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                        Strict v6 · TLS
                      </text>

                      <rect x="238" y="4" width="100" height="46" rx="7" fill="var(--diagram-mint)" stroke="var(--diagram-mint-border)" />
                      <text x="288" y="22" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        Zerodha
                      </text>
                      <text x="288" y="37" textAnchor="middle" fill="var(--diagram-emerald)" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        IPv6 Ready ✓
                      </text>
                    </svg>
                    <div className="mt-1.5 grid grid-cols-1 gap-2 border-t border-emerald-500/15 pt-1.5 font-mono text-[10.5px] min-[380px]:grid-cols-3">
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Fallback</span>
                        <span className="font-semibold text-ink dark:text-slate-200">None (Strict)</span>
                      </div>
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Rate</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">₹150/mo</span>
                      </div>
                      <div className="min-[380px]:text-right">
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Term savings</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">−{formatInr(ipv6SavingsInr)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-2 dark:border-white/10">
                  <ButtonLink to={`${routes.getIp}/ipv6?months=${ipv6Months}`} size="sm">
                    Get IPv6 ({ipv6Months} mo · {formatInr(ipv6Quote.subtotalInr)})
                  </ButtonLink>
                  <SmartLink to={routes.brokers} className="link-underline text-xs font-medium">
                    Check broker support →
                  </SmartLink>
                </div>
              </article>
            </Reveal>

            {/* IPv4 Card */}
            <Reveal delay={70} className="h-full">
              <article
                onClick={() => setFocusProtocol('ipv4')}
                className={cn(
                  'fx-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden p-3 transition-all duration-200 ease-out sm:p-3.5',
                  focusProtocol === 'ipv4'
                    ? 'border-sky-500/75 ring-1 ring-sky-500/30 shadow-[0_14px_34px_-14px_rgba(14,165,233,0.25)] dark:border-sky-400/70 dark:ring-sky-400/30'
                    : 'hover:border-sky-500/50 dark:hover:border-sky-400/45',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-sky-500 via-emerald-400 to-sky-500 transition-transform duration-200 ease-out',
                    focusProtocol === 'ipv4' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-slate-600 dark:text-slate-400">When to pick IPv4</span>
                    <span key={`v4-${ipv4Months}`} className="qb-digit-roll font-mono text-sm font-bold text-ink num dark:text-slate-100">
                      {formatInr(ipv4Quote.subtotalInr)} + GST ({ipv4Months} mo)
                    </span>
                  </div>
                  <h3 className="mt-1 h3">All listed brokers</h3>
                  <p className="mt-1 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
                    If your broker only accepts IPv4 whitelisting or you aren&apos;t sure yet, choose IPv4 (103.x.x.x). Note that
                    IPv4 traffic never falls back to IPv6, and under Clause 10.6 fees are non-refundable once allotted.
                  </p>

                  {/* Complete protocol architecture panel */}
                  <div
                    aria-hidden="true"
                    className="mt-2 rounded-xl border border-sky-500/25 bg-slate-50/90 p-2 dark:border-sky-400/25 dark:bg-[#0D1324]"
                  >
                    <svg viewBox="0 0 340 54" className="mx-auto h-auto max-h-[40px] w-full" fill="none">
                      <rect x="2" y="4" width="100" height="46" rx="7" fill="var(--diagram-card)" stroke="var(--diagram-indigo-border)" />
                      <text x="52" y="21" textAnchor="middle" fill="var(--diagram-indigo-text)" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        32-BIT IPv4
                      </text>
                      <text x="52" y="38" textAnchor="middle" fill="var(--diagram-ink)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        103.x.x.x
                      </text>

                      <rect x="122" y="4" width="96" height="46" rx="7" fill="#111322" stroke="rgba(56,189,248,0.45)" />
                      <text x="170" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Mumbai Node
                      </text>
                      <text x="170" y="37" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                        Universal · TLS
                      </text>

                      <rect x="238" y="4" width="100" height="46" rx="7" fill="var(--diagram-indigo)" stroke="var(--diagram-indigo-border)" />
                      <text x="288" y="22" textAnchor="middle" fill="var(--diagram-ink)" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        All listed
                      </text>
                      <text x="288" y="37" textAnchor="middle" fill="var(--diagram-indigo-text)" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        7+ Brokers ✓
                      </text>
                    </svg>
                    <div className="mt-1.5 grid grid-cols-1 gap-2 border-t border-sky-500/15 pt-1.5 font-mono text-[10.5px] min-[380px]:grid-cols-3">
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Fallback</span>
                        <span className="font-semibold text-ink dark:text-slate-200">None (Strict)</span>
                      </div>
                      <div>
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Rate</span>
                        <span className="font-semibold text-ink dark:text-slate-200">₹350/mo</span>
                      </div>
                      <div className="min-[380px]:text-right">
                        <span className="block text-[9.5px] text-slate-500 dark:text-slate-400">Refund rule</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Clause 10.6</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-2 dark:border-white/10">
                  <ButtonLink to={`${routes.getIp}/ipv4?months=${ipv4Months}`} variant="outline" size="sm">
                    Get IPv4 ({ipv4Months} mo · {formatInr(ipv4Quote.subtotalInr)})
                  </ButtonLink>
                  <SmartLink to={`${routes.terms}#clause-10`} className="link-underline text-xs font-medium">
                    Read Clause 10.6 →
                  </SmartLink>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Business Accounts Estimator moved into /pricing#estimator */

/* ------------------------------------------------------------------ */
/* Status                                                             */
/* ------------------------------------------------------------------ */

export function StatusPage() {
  useDocumentMeta({ title: seo.status.title, description: seo.home.description });

  return (
    <>
      <div className="lg:fold-frame">
        <PageHeader
          compact
          eyebrow="Status"
          title="Service health & operational transparency"
          intro={<p>{operationalCopy.statusNote}</p>}
          aside={
            <div className="surface-dark flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-white">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  Data plane · Mumbai
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Control &amp; data planes isolated (6h resilience)
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                Operational
              </span>
            </div>
          }
        />

        <section className="bg-fintech-mint overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-5">
          <div className="shell">
            <StatusTopologyDiagram />
          </div>
        </section>
      </div>

      <section className="bg-fintech-warm viewport-section overflow-x-clip border-b border-slate-200/80 dark:border-white/10">
        <div className="shell grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="surface-dark relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-white sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                  Data plane · Mumbai
                </p>
                <span className="rounded border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  Active
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">
                Current status &amp; resilience
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{operationalCopy.dataCentreAndCity}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{reliabilityPage.reliability.whereWeRun.uptimeNote}</p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3.5">
              <SmartLink to={`${routes.reliability}#reliable`} className="text-sm font-medium text-emerald-300 underline decoration-emerald-300/45 underline-offset-4 hover:text-emerald-200">
                See how we prevent the five IP failures →
              </SmartLink>
            </div>
          </div>

          <div className="fx-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/60 dark:hover:border-emerald-400/55 sm:p-6">
            <p className="eyebrow">Account notices</p>
            <h2 className="mt-1.5 h3">Renewal &amp; expiry email schedule</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {postClickCopy.expirySubjects.map((item) => (
                <li
                  key={item.when}
                  className="rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 transition-[border-color,background-color] duration-150 hover:border-emerald-500/60 hover:bg-emerald-50/50 dark:border-slate-700 dark:bg-[#111322] dark:hover:border-emerald-400/55 dark:hover:bg-emerald-500/10"
                >
                  <span className="block font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    {item.when}
                  </span>
                  <span className="font-mono text-xs">{item.subject}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">{postClickCopy.emailFooter}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* About (Enterprise Fintech SaaS + Real Product Showcase)            */
/* ------------------------------------------------------------------ */

type ProductPreviewTab = 'checkout' | 'dashboard' | 'routing';

const checkoutStages = [
  {
    step: '01 · Account',
    tag: 'Identity & Terms',
    title: 'Google sign-in or Email OTP with clickwrap acceptance',
    summary: 'Sign in with Google or email OTP and record acceptance of the Master IP Leasing Agreement, Privacy Policy, and Schedules.',
    panelLabel: 'Session & Clickwrap',
    status: 'Verified · Ready to configure',
    highlight: 'Account created in under 30s',
  },
  {
    step: '02 · Configuration',
    tag: 'Protocol & Broker',
    title: 'Instant IPv4 (₹350) or IPv6 (₹150) & broker selection',
    summary: 'Choose IPv4 (works with all listed brokers) or IPv6 (for IPv6-ready brokers), pick your primary broker, and optionally add extra brokers (₹50/mo).',
    panelLabel: 'Allotment Config',
    status: 'IPv4 ₹350/mo · 1 Broker included',
    highlight: 'Clear upfront monthly or multi-month math',
  },
  {
    step: '03 · Payment',
    tag: 'GST & PAN Compliance',
    title: '18% GST itemized upfront with optional GSTIN & PAN check',
    summary: 'Review base price plus 18% GST, enter a business GSTIN for input tax credit, and complete PAN verification automatically when an invoice exceeds ₹2,00,000.',
    panelLabel: 'Razorpay / UPI Checkout',
    status: '18% GST itemized · Auto-renew off',
    highlight: 'No recurring auto-debit surprises',
  },
  {
    step: '04 · Your IP',
    tag: 'Immediate Credentials',
    title: 'Dedicated IP, host, port, username & password displayed immediately',
    summary: 'Your static IP address and authenticated proxy login credentials appear on screen right after payment, along with your downloadable GST tax invoice.',
    panelLabel: 'Live Credential Output',
    status: 'Active · Ready to whitelist',
    highlight: 'Paste once in broker API settings',
  },
] as const;

function CheckoutPipelinePreview() {
  const [stageIdx, setStageIdx] = useState(0);
  const current = checkoutStages[stageIdx] ?? checkoutStages[0];

  return (
    <div key="checkout" className="fade-in fx-card overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3 dark:border-white/10">
        <div>
          <p className="eyebrow">Product screen · 4-step allotment</p>
          <h3 className="mt-0.5 h3">Sign up, pick protocol &amp; broker, pay via UPI/card, receive credentials</h3>
        </div>
        <ButtonLink to={routes.getIp} size="sm">
          Go to checkout →
        </ButtonLink>
      </div>

      {/* Continuous progression bar */}
      <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-[width] duration-300 ease-smooth"
          style={{ width: `${((stageIdx + 1) / checkoutStages.length) * 100}%` }}
        />
      </div>

      <div role="tablist" aria-label="4-step allotment pipeline" className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {checkoutStages.map((stage, idx) => {
          const active = idx === stageIdx;
          const completed = idx < stageIdx;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={active}
              onMouseEnter={() => setStageIdx(idx)}
              onFocus={() => setStageIdx(idx)}
              onClick={() => setStageIdx(idx)}
              className={cn(
                'flex flex-col justify-between rounded-xl border p-3 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-smooth',
                active
                  ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-emerald-500/15'
                  : completed
                    ? 'border-emerald-200/80 bg-white dark:border-emerald-400/25 dark:bg-[#111322]'
                    : 'border-slate-200/90 bg-slate-50/75 hover:border-emerald-400/60 dark:border-white/10 dark:bg-[#111322]',
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {active ? 'Active' : completed ? 'Done' : stage.tag}
                  </span>
                </div>
                <p className="mt-1 text-[13px] font-medium leading-snug text-ink dark:text-slate-100">{stage.title}</p>
              </div>
              <p className="mt-2 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">{stage.highlight}</p>
            </button>
          );
        })}
      </div>

      {/* Synchronized live stage detail console */}
      <div className="surface-dark relative mt-3 overflow-hidden rounded-xl p-3.5 text-white sm:p-4">
        <div
          aria-hidden="true"
          className="flow-beam pointer-events-none absolute -top-16 left-0 h-32 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/12 to-transparent blur-2xl"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            {current.panelLabel}
          </span>
          <span className="font-mono text-[11px] text-slate-300">{current.status}</span>
        </div>
        <div key={current.step} className="mt-2 flex flex-col justify-between gap-3 fade-in sm:flex-row sm:items-center">
          <p className="max-w-3xl text-[13px] leading-snug text-slate-200">{current.summary}</p>
          <span className="shrink-0 font-mono text-xs font-semibold text-emerald-400 num">
            Step {stageIdx + 1} / 4
          </span>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  useDocumentMeta({ title: seo.about.title, description: seo.home.description });
  const [previewTab, setPreviewTab] = useState<ProductPreviewTab>('dashboard');

  return (
    <>
      <div className="lg:fold-frame">
        <PageHeader
          compact
          eyebrow="Company"
          title="About QuantBridge"
          intro={<p>{brand.brandLine}</p>}
          aside={
            <TiltCard maxTilt={3.2} float tone="dark">
              <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                  Corporate &amp; platform profile
                </p>
                <dl className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-1.5">
                    <dt className="shrink-0 text-slate-300">Operated by</dt>
                    <dd className="text-right font-semibold text-white">K&amp;I Wealth Tech Pvt. Ltd.</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-1.5">
                    <dt className="shrink-0 text-slate-300">Data centre region</dt>
                    <dd className="text-right font-mono text-emerald-300">Mumbai, India</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-1.5">
                    <dt className="shrink-0 text-slate-300">Access model</dt>
                    <dd className="text-right font-mono text-xs text-slate-200">Dedicated IPv4 / IPv6 Proxy</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 pt-0.5">
                    <dt className="shrink-0 text-slate-300">Governing terms</dt>
                    <dd className="text-right font-mono text-xs text-slate-200">Clause-bound lease · Ver 1.0</dd>
                  </div>
                </dl>
              </div>
            </TiltCard>
          }
        />

        {/* Company Governance & Operational Architecture */}
        <section className="bg-fintech-indigo overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-5">
          <div className="shell grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Reveal className="fx-card flex flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="eyebrow">Legal entity &amp; mission</p>
                <h2 className="mt-1.5 h3">Operated by K&amp;I Wealth Tech Private Limited</h2>
                <p className="mt-2.5 body-sm">
                  QuantBridge provides dedicated static IPv4 and IPv6 HTTP/HTTPS proxy infrastructure hosted in Mumbai so retail
                  and desk algorithmic traders can meet broker IP whitelisting rules without running their own servers.
                </p>
                <p className="mt-2.5 body-sm">
                  We are not affiliated with SEBI, NSE, BSE, or any broker, and we do not provide trading advice or order
                  execution software.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
                <ButtonLink to={routes.sebiRule} variant="outline" size="sm">
                  Read SEBI rules summary →
                </ButtonLink>
                <ButtonLink to={routes.terms} variant="outline" size="sm">
                  Master IP Leasing Agreement →
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={80} className="fx-card flex flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="eyebrow">Architecture principles</p>
                <h2 className="mt-1.5 h3">Designed for trading continuity &amp; privacy</h2>
                <dl className="mt-3 divide-y divide-slate-200/80 text-sm dark:divide-white/10">
                  <div className="py-2.5 first:pt-0">
                    <dt className="font-semibold text-ink dark:text-slate-100">Isolated proxy data plane</dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                      The proxy data plane runs separately from our website and billing, keeping active IPs routing up to 6 hours during site faults.
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-semibold text-ink dark:text-slate-100">Zero payload inspection</dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                      Your broker API keys, access tokens, and orders travel inside end-to-end TLS encryption we cannot read.
                    </dd>
                  </div>
                  <div className="py-2.5 last:pb-0">
                    <dt className="font-semibold text-ink dark:text-slate-100">Compare before ordering</dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                      Honest cost breakdown against AWS cloud servers and ISP static IP add-ons.
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-200/80 pt-3.5 text-sm dark:border-white/10">
                <SmartLink to={routes.reliability} className="link-underline">
                  Reliability &amp; security →
                </SmartLink>
                <SmartLink to={routes.compare} className="link-underline">
                  Compare options →
                </SmartLink>
                <SmartLink to={routes.contact} className="link-underline">
                  Contact support →
                </SmartLink>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      {/* Interactive Real Product Showcase */}
      <section className="bg-fintech-mint viewport-section overflow-x-clip border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">How the product works</p>
              <h2 className="mt-1 h2">Built for broker API whitelisting, not DIY servers</h2>
              <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">
                Inspect each part of the QuantBridge workflow before creating an account — from protocol selection to
                dashboard credentials and encrypted broker routing.
              </p>
            </div>
            <SlidingTabs
              ariaLabel="Inspect real product workflows"
              size="sm"
              tone="light"
              value={previewTab}
              onChange={setPreviewTab}
              options={[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'checkout', label: 'Checkout' },
                { id: 'routing', label: 'Routing path' },
              ]}
            />
          </Reveal>

          <Reveal delay={70} className="mt-3.5">
            {previewTab === 'dashboard' ? (
              <div key="dashboard" className="fade-in fx-card overflow-hidden p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3 dark:border-white/10">
                  <div>
                    <p className="eyebrow">Product screen · Your dashboard</p>
                    <h3 className="mt-0.5 h3">Manage leased IPs, broker credentials, renewals &amp; GST invoices</h3>
                  </div>
                  <ButtonLink to={routes.dashboard} size="sm">
                    Open dashboard →
                  </ButtonLink>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
                  <div className="surface-dark min-w-0 rounded-xl p-4 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <span className="font-mono text-xs font-semibold text-emerald-300">Active lease · IPv4 static IP</span>
                      <span className="font-mono text-xs text-slate-300 num">Expires 31 Dec 2026</span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Assigned Static IP</p>
                        <p className="mt-0.5 font-mono text-lg font-semibold text-white num">103.x.x.x</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Designated Brokers</p>
                        <p className="mt-0.5 text-sm font-medium text-emerald-300">Zerodha, Upstox</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Proxy Username</p>
                        <p className="mt-0.5 font-mono text-xs text-slate-200">qb_algo_user_01</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Quick Actions</p>
                        <p className="mt-0.5 font-mono text-xs text-slate-300">
                          Reveal · Copy password · Renew · Add broker · GST PDF
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between space-y-2.5 rounded-xl border border-slate-200/90 bg-slate-50/75 p-4 dark:border-white/10 dark:bg-[#111322]">
                    {[
                      ['No auto-renewal surprises', 'Courtesy reminders at 7, 3 & 1 day before expiry; 3-day grace window preserves your IP.'],
                      ['Broker change in place', 'Add extra brokers (₹50/mo) or switch primary broker while keeping the exact same IP.'],
                      ['GST invoices archived', 'Download itemized GST tax invoices and review past lease records anytime.'],
                    ].map(([heading, desc]) => (
                      <div key={heading} className="border-b border-slate-200/70 pb-2 last:border-b-0 last:pb-0 dark:border-white/10">
                        <p className="font-display text-[13.5px] font-semibold text-ink dark:text-white">{heading}</p>
                        <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-400">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : previewTab === 'checkout' ? (
              <CheckoutPipelinePreview />
            ) : (
              <div key="routing" className="fade-in">
                <ProductSnapshotDiagram />
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                            */
/* ------------------------------------------------------------------ */

const QUICK_HELP_TOPICS = [
  {
    topic: 'Setup & proxy credentials',
    summary: 'Python, Node, desktop proxy configuration, and api.ipify.org verification.',
  },
  {
    topic: 'Broker IPv4 / IPv6 support',
    summary: 'Checking IPv6 acceptance, adding extra brokers (₹50/mo), or switching primary broker.',
  },
  {
    topic: 'GST invoice & PAN over ₹2,00,000',
    summary: 'Adding GSTIN at checkout, downloading tax invoices, and PAN rules under Clause 12.8.',
  },
  {
    topic: 'Renewals & 3-day Grace Period',
    summary: 'Early renewals, courtesy reminders, and retaining your IP inside the 3-day grace window.',
  },
] as const;

export function ContactPage() {
  useDocumentMeta({ title: seo.contact.title, description: seo.home.description });
  const helpBot = useHelpBot();

  return (
    <>
      <PageHeader
        compact
        eyebrow="Contact"
        title="Support & Help Bot"
        intro={<p>{withPlaceholder.supportHours()}</p>}
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Support desk
              </p>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
                  <dt className="shrink-0 text-slate-300">Email</dt>
                  <dd className="flex min-w-0 max-w-full flex-wrap items-center justify-end gap-2 text-right">
                    <span className="break-all text-right font-mono text-[12.5px] text-white sm:text-sm">{operationalCopy.supportEmail}</span>
                    <CopyButton
                      variant="dark"
                      value={operationalCopy.supportEmail}
                      label="Copy"
                      copiedLabel="Copied"
                      className="shrink-0 px-2.5 py-1 text-xs"
                    />
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
                  <dt className="shrink-0 text-slate-300">Support window</dt>
                  <dd className="text-right font-mono text-xs text-emerald-300">{operationalCopy.supportHoursWindow}</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pt-0.5">
                  <dt className="shrink-0 text-slate-300">Email escalation SLA</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">Within 24 hours</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-indigo overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-6">
        <div className="shell grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal className="fx-card flex flex-col justify-between p-4 sm:p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="eyebrow">Instant assistance</p>
                  <h2 className="mt-1 h3">QuantBridge Help Bot</h2>
                </div>
                <Button type="button" size="sm" onClick={() => helpBot.open()}>
                  Open Help Bot
                </Button>
              </div>
              <p className="mt-2.5 body-sm">
                Get immediate answers on setup, brokers, pricing, and renewals, or raise a support query directly. Choose a
                quick topic below to launch with context:
              </p>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {QUICK_HELP_TOPICS.map((item, idx) => {
                  const iconPath =
                    idx === 0
                      ? 'M6 7l4 4-4 4M11 15h5'
                      : idx === 1
                        ? 'M4 8.5h12M12 5l4 3.5-4 3.5M16 14.5H4m4-3.5-4 3.5L8 18'
                        : idx === 2
                          ? 'M6 3.5h8l3 3V17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 17V5A1.5 1.5 0 0 1 6.5 3.5ZM8 10h6M8 13.5h4'
                          : 'M6 3.5v2M14 3.5v2M4 8h12M5 5h10a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 16V6.5A1.5 1.5 0 0 1 5 5Z';
                  return (
                    <button
                      key={item.topic}
                      type="button"
                      onClick={() => helpBot.open(item.topic)}
                      className="group rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 text-left transition-colors duration-150 hover:border-emerald-500/60 hover:bg-white dark:border-white/10 dark:bg-[#111322] dark:hover:border-emerald-400/50 dark:hover:bg-[#171A2E]"
                    >
                      <span className="flex items-center justify-between gap-2 font-display text-sm font-semibold text-ink group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                        <span className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-emerald-700 dark:border-white/15 dark:bg-[#171A2E] dark:text-emerald-300"
                          >
                            <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
                              <path
                                d={iconPath}
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span>{item.topic}</span>
                        </span>
                        <span aria-hidden="true" className="text-xs transition-transform duration-150 group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                      <span className="mt-1.5 block text-xs leading-snug text-slate-600 dark:text-slate-400">
                        {item.summary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="fx-card flex flex-col justify-between p-4 sm:p-5">
            <div>
              <p className="eyebrow">Corporate &amp; statutory</p>
              <h2 className="mt-1 h3">Company &amp; billing details</h2>
              <dl className="mt-3 divide-y divide-slate-200/80 text-sm text-slate-700 dark:divide-white/10 dark:text-slate-300">
                <div className="py-2 first:pt-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Legal entity</dt>
                  <dd className="mt-0.5">K&amp;I Wealth Tech Private Limited</dd>
                </div>
                <div className="py-2">
                  <dt className="font-semibold text-ink dark:text-slate-100">Support email &amp; hours</dt>
                  <dd className="mt-0.5 font-mono text-xs sm:text-sm">
                    {operationalCopy.supportEmail} ({operationalCopy.supportHoursWindow})
                  </dd>
                </div>
                <div className="py-2">
                  <dt className="font-semibold text-ink dark:text-slate-100">Billing &amp; tax invoice</dt>
                  <dd className="mt-0.5">GST tax invoices generated per order (downloadable from your dashboard)</dd>
                </div>
                <div className="py-2 last:pb-0">
                  <dt className="font-semibold text-ink dark:text-slate-100">Jurisdiction</dt>
                  <dd className="mt-0.5">Mumbai, Maharashtra, India</dd>
                </div>
              </dl>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-200/80 pt-4 text-sm dark:border-white/10">
              <SmartLink to={routes.status} className="link-underline">
                Service status →
              </SmartLink>
              <SmartLink to={routes.terms} className="link-underline">
                Master Agreement →
              </SmartLink>
              <SmartLink to={routes.dashboard} className="link-underline">
                Download GST invoices →
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Referral                                                           */
/* ------------------------------------------------------------------ */

export function ReferralPage() {
  useDocumentMeta({ title: seo.referral.title, description: seo.home.description });
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (gridRef.current && !gridRef.current.contains(e.target as Node)) {
        setActiveCard(null);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, []);

  const referralSteps = [
    {
      step: '01',
      icon: 'M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.5 16.5a5.5 5.5 0 0 1 11 0',
      title: 'Eligible account sign-in',
      body: 'Referral links and program availability appear inside eligible customer accounts if active on the Platform.',
    },
    {
      step: '02',
      icon: 'M8.5 11.5 11.5 8.5M7 13a3 3 0 0 1 0-4.2l2-2a3 3 0 0 1 4.2 4.2M13 7a3 3 0 0 1 0 4.2l-2 2a3 3 0 0 1-4.2-4.2',
      title: 'Direct sign-up attribution',
      body: 'Referees must sign up directly from an active referral link; codes cannot be added retroactively after registration.',
    },
    {
      step: '03',
      icon: 'M10 2.5 16 5v4.5c0 3.7-2.6 6.3-6 7.5-3.4-1.2-6-3.8-6-7.5V5l6-2.5Zm-2.5 7 1.8 1.8 3.5-3.6',
      title: 'Order verification',
      body: 'Under Clause 22, qualifying activity applies only after an order is paid and active, and reverses on refunds or chargebacks.',
    },
  ];

  return (
    <>
      <PageHeader
        compact
        eyebrow="Referral"
        title="Share QuantBridge with friends who trade via broker APIs"
        intro={
          <p>
            If and when offered on the Platform, referral program eligibility and attribution rules are governed by
            Clause 22 of our Master IP Address Leasing Agreement.
          </p>
        }
        aside={
          <TiltCard maxTilt={3.2} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-4 text-white sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Clause 22 rules
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="shrink-0 text-slate-300">Attribution window</dt>
                  <dd className="text-right font-mono text-xs text-emerald-300">Sign-up link only</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                  <dt className="shrink-0 text-slate-300">Retroactive code edits</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">Not permitted</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-0.5">
                  <dt className="shrink-0 text-slate-300">Self-referrals</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">Excluded</dd>
                </div>
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint overflow-x-clip border-b border-slate-200/80 py-4 dark:border-white/10 sm:py-6">
        <div className="shell space-y-4">
          <Reveal>
            <div
              ref={gridRef}
              onPointerLeave={() => setActiveCard(null)}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {referralSteps.map((item, idx) => {
                const isActive = activeCard === idx;
                return (
                  <div
                    key={item.step}
                    tabIndex={0}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') setActiveCard(idx);
                    }}
                    onFocus={() => setActiveCard(idx)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setActiveCard((prev) => (prev === idx ? null : prev));
                      }
                    }}
                    onClick={() => setActiveCard((prev) => (prev === idx ? null : idx))}
                    className={cn(
                      'fx-card group relative flex cursor-pointer flex-col justify-between overflow-hidden p-4 outline-none transition-all duration-200 ease-out focus-visible:ring-2 focus-visible:ring-emerald-500/50',
                      isActive
                        ? '-translate-y-0.5 border-emerald-500/75 shadow-[0_14px_30px_-14px_rgba(16,185,129,0.22)] dark:border-emerald-400/70 dark:bg-[#1D233D] dark:shadow-[0_16px_34px_-14px_rgba(16,185,129,0.28)]'
                        : 'hover:-translate-y-0.5 hover:border-emerald-500/65 hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.18)] dark:hover:border-emerald-400/60 dark:hover:bg-[#1D233D]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-transform duration-200 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'rounded-md border px-2 py-0.5 font-mono text-xs font-semibold transition-colors duration-200',
                            isActive
                              ? 'border-emerald-500/40 bg-emerald-50 text-emerald-800 dark:border-emerald-400/45 dark:bg-emerald-500/20 dark:text-emerald-200'
                              : 'border-slate-200/80 bg-slate-50 text-emerald-700 group-hover:border-emerald-500/35 group-hover:bg-emerald-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-emerald-400 dark:group-hover:border-emerald-400/40 dark:group-hover:bg-emerald-500/15',
                          )}
                        >
                          {item.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid h-8 w-8 place-items-center rounded-lg border transition-colors duration-200',
                            isActive
                              ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-[#0B0D18]'
                              : 'border-emerald-500/25 bg-emerald-50 text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-[#0B0D18]',
                          )}
                        >
                          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                            <path
                              d={item.icon}
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                      <h2
                        className={cn(
                          'mt-2.5 font-display text-base font-semibold transition-colors duration-200',
                          isActive
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-ink group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300',
                        )}
                      >
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={70} className="fx-card p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Program status</p>
                <h2 className="mt-1 h3">No active referral rewards are live yet</h2>
                <p className="mt-1.5 body-sm">
                  This page outlines the governing rules under Clause 22. Sign in to your dashboard to manage static IP
                  orders, brokers, and GST invoices.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to={routes.dashboard} size="md">
                  Open dashboard
                </ButtonLink>
                <ButtonLink to={`${routes.terms}#clause-22`} variant="outline" size="md">
                  Read Clause 22
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}