import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { cn } from '@/lib/cn';

interface LiveGeoMapProps {
  latitude: number | null;
  longitude: number | null;
  city: string | null;
  region: string | null;
  countryCode: string | null;
  country: string | null;
  timezone: string | null;
  isCustomLookup?: boolean;
  isLoading?: boolean;
  className?: string;
}

const DEFAULT_LAT = 19.076;
const DEFAULT_LON = 72.8777;

function createPinIcon() {
  return L.divIcon({
    className: 'qb-leaflet-pin',
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    html: `
      <div style="position:relative;width:34px;height:42px;display:flex;align-items:center;justify-content:center;">
        <span style="position:absolute;bottom:2px;width:20px;height:20px;border-radius:9999px;background:rgba(16,185,129,0.28);"></span>
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none" style="position:relative;filter:drop-shadow(0 4px 8px rgba(15,23,42,0.35));">
          <path d="M14 1.5C7.1 1.5 1.5 7.1 1.5 14c0 9.6 12.5 20.5 12.5 20.5S26.5 23.6 26.5 14C26.5 7.1 20.9 1.5 14 1.5Z" fill="#10B981" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="14" cy="13.5" r="4.5" fill="#FFFFFF"/>
        </svg>
      </div>
    `,
  });
}

export function LiveGeoMap({
  latitude,
  longitude,
  city,
  region,
  countryCode,
  country,
  timezone,
  isCustomLookup = false,
  isLoading = false,
  className,
}: LiveGeoMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const circleRef = useRef<L.Circle | null>(null);

  const lat = latitude !== null && Number.isFinite(latitude) ? latitude : DEFAULT_LAT;
  const lon = longitude !== null && Number.isFinite(longitude) ? longitude : DEFAULT_LON;
  const hasRealCoords = latitude !== null && longitude !== null && Number.isFinite(latitude) && Number.isFinite(longitude);

  const [zoom, setZoom] = useState<number>(hasRealCoords ? 11 : 10);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [lat, lon],
      zoom: hasRealCoords ? 11 : 10,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
      minZoom: 2,
    }).addTo(map);

    const marker = L.marker([lat, lon], { icon: createPinIcon() }).addTo(map);
    const circle = L.circle([lat, lon], {
      radius: 4500,
      color: '#10B981',
      weight: 1.5,
      opacity: 0.55,
      fillColor: '#10B981',
      fillOpacity: 0.14,
    }).addTo(map);

    map.on('zoomend', () => {
      setZoom(map.getZoom());
    });

    mapRef.current = map;
    markerRef.current = marker;
    circleRef.current = circle;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ pan: false });
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      circleRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    const circle = circleRef.current;
    if (!map || !marker || !circle) return;

    const targetZoom = isCustomLookup ? 11 : 10;
    marker.setLatLng([lat, lon]);
    circle.setLatLng([lat, lon]);
    map.setView([lat, lon], targetZoom, { animate: true });
    setZoom(targetZoom);
  }, [lat, lon, isCustomLookup]);

  const locationHeadline =
    city && region
      ? `${city}, ${region}`
      : city
        ? city
        : region
          ? region
          : country ?? (isLoading ? 'Resolving coordinates…' : 'Mumbai Gateway');

  const locationSub =
    countryCode || country
      ? `${city ? `${city}, ` : ''}${countryCode ?? country}`
      : 'Mumbai Gateway, IN';

  return (
    <article
      className={cn(
        'fx-card flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 transition-[border-color,box-shadow] duration-150 hover:border-emerald-500/65 dark:border-white/10 dark:bg-[#171A2E] dark:hover:border-emerald-400/60 sm:p-3.5',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 19l-6 2V5l6-2m0 16 6 2m-6-2V3m6 18 6-2V3l-6 2m0 16V5m0 0-6-2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-700 dark:text-slate-200">
            Interactive geographic mapping
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          OSM Live Radar
        </span>
      </div>

      {/* Real OpenStreetMap Leaflet Viewport */}
      <div className="relative mt-2 h-[186px] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 dark:border-white/15 dark:bg-[#0B111E] sm:h-[202px]">
        <div ref={containerRef} className="h-full w-full z-0" aria-label="Interactive OpenStreetMap geolocation map" />

        {/* Top-right Leaflet style zoom & recenter controls */}
        <div className="absolute right-3 top-3 z-[400] flex flex-col overflow-hidden rounded-lg border border-slate-300/90 bg-white/95 shadow-md backdrop-blur-sm dark:border-white/20 dark:bg-[#111827]/95">
          <button
            type="button"
            aria-label="Zoom in map"
            onClick={() => mapRef.current?.zoomIn()}
            disabled={zoom >= 18}
            className="grid h-7 w-7 place-items-center border-b border-slate-200 text-sm font-bold text-slate-800 transition-colors hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-35 dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Zoom out map"
            onClick={() => mapRef.current?.zoomOut()}
            disabled={zoom <= 2}
            className="grid h-7 w-7 place-items-center border-b border-slate-200 text-sm font-bold text-slate-800 transition-colors hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-35 dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10"
          >
            −
          </button>
          <button
            type="button"
            aria-label="Recenter on detected location"
            title="Recenter map"
            onClick={() => {
              const targetZoom = isCustomLookup ? 11 : 10;
              mapRef.current?.setView([lat, lon], targetZoom, { animate: true });
            }}
            className="grid h-7 w-7 place-items-center font-mono text-xs font-semibold text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-white/10"
          >
            ⌖
          </button>
        </div>

        {/* Bottom-left GPS Coordinates Pill Overlay (matches OSM Radar reference) */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-[400] max-w-[225px] rounded-xl border border-slate-200/95 bg-white/95 px-2.5 py-1.5 shadow-lg backdrop-blur-sm dark:border-white/15 dark:bg-[#0D1324]/95">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            <p className="truncate font-mono text-[10.5px] font-semibold text-ink dark:text-white num">
              GPS: {lat.toFixed(4)}, {lon.toFixed(4)}
            </p>
          </div>
          <p className="mt-0.5 truncate pl-3.5 font-sans text-[10.5px] text-slate-600 dark:text-slate-300">
            {isCustomLookup ? locationHeadline : locationSub}
          </p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-1.5 font-mono text-[10.5px] text-slate-600 dark:border-white/10 dark:text-slate-300">
        <span>{isCustomLookup ? `Inspected target: ${locationHeadline}` : 'QuantBridge Exit Node: Mumbai (IN)'}</span>
        <span className="font-semibold text-emerald-700 dark:text-emerald-300">{timezone ?? 'Asia/Kolkata'}</span>
      </div>
    </article>
  );
}
