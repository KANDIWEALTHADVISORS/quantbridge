import { brand, footer } from '@/config/siteConfig';
import { Logo } from '@/components/layout/Logo';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 13 of the copy deck. */
export function Footer() {
  return (
    <footer className="surface-dark bg-fintech-grid-dark relative overflow-hidden border-t border-white/10 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />
      {/* Centered whisper-soft Q-bridge emblem behind footer columns so every link remains completely legible */}
      <svg
        aria-hidden="true"
        viewBox="0 0 58 58"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-[44%] z-0 h-auto w-[300px] -translate-x-1/2 -translate-y-1/2 select-none sm:w-[350px] lg:w-[390px]"
      >
        <defs>
          <linearGradient
            id="footer-watermark-bridge-grad"
            x1="922.575"
            y1="406.782"
            x2="954.398"
            y2="399.011"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1D4ED8" />
            <stop offset="0.4" stopColor="#0D9488" />
            <stop offset="0.7" stopColor="#059669" />
            <stop offset="1" stopColor="#84CC16" />
          </linearGradient>
        </defs>
        <g transform="translate(-910, -376)">
          <path
            d="M936.583 383.25C923.236 383.25 912.416 394.07 912.416 407.417C912.416 420.764 923.236 431.583 936.583 431.583V418.292H920.874V403.792H929.937L936.583 397.146V383.25Z"
            fill="#F8FAFC"
            fillOpacity="0.025"
            stroke="#94A3B8"
            strokeOpacity="0.06"
            strokeWidth="0.35"
          />
          <path
            d="M941.418 426.75C954.765 426.75 965.585 415.931 965.585 402.584C965.585 389.237 954.765 378.417 941.418 378.417V391.709H957.126V406.209H948.064L941.418 412.855V426.75Z"
            fill="#F8FAFC"
            fillOpacity="0.025"
            stroke="#94A3B8"
            strokeOpacity="0.06"
            strokeWidth="0.35"
          />
          <path
            d="M924.5 407.416H931.46L943.543 395.333H953.5V402.583H946.54L934.457 414.666H924.5V407.416Z"
            fill="url(#footer-watermark-bridge-grad)"
            fillOpacity="0.045"
          />
        </g>
      </svg>

      <div className="shell relative z-10 pb-12 pt-14 sm:pb-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.45fr)_repeat(4,minmax(0,1fr))]">
          <div className="min-w-0 max-w-sm">
            <Logo tone="dark" showTagline className="!px-0 !py-0" />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{brand.brandLine}</p>
            <p className="mt-3 text-xs font-medium text-emerald-300/90">
              Dedicated Static IP Proxy Infrastructure · Mumbai, India
            </p>
          </div>

          {footer.groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-300">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <SmartLink
                      to={item.to}
                      pending={item.pending}
                      className="inline-block text-[14.5px] text-slate-200 transition-colors duration-200 ease-smooth hover:text-emerald-300"
                    >
                      {item.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="min-w-0 max-w-4xl">
            <p className="small break-anywhere text-slate-400">{footer.legalLine}</p>
            <p className="mt-2.5 footnote text-slate-400">{footer.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
