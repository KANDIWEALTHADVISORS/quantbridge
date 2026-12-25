import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sebiPage, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { ComplianceFlowDiagram } from '@/components/ui/ContextDiagrams';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { StackedCardDeck, type DeckTone, type StackedCardItem } from '@/components/ui/StackedCardDeck';
import { SebiRuleGraphic } from '@/components/sebi/SebiRuleGraphics';
import { cn } from '@/lib/cn';

type ChecklistFilter = 'all' | 'yes' | 'no';
type ClauseGroup = 'all' | 'access' | 'safety' | 'limits';
const deckTones: DeckTone[] = ['mint', 'indigo', 'sky', 'teal'];

function toBullets(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

const whyItMattersCards = [
  {
    id: 'home-ip',
    tag: 'Why static',
    title: 'Home IP changes → Order blocked',
    body: 'Router restarts or mobile hotspots rotate your IP. A data-centre static IP stays fixed so your broker API accepts every order.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 9.5a11 11 0 0 1 15 0M7.5 13a6.8 6.8 0 0 1 9 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="12" cy="17" r="1.5" fill="currentColor" />
        <path d="m17.5 4.5-3 3m0-3 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'match-you',
    tag: 'Traceability',
    title: 'Must match you → No shared or VPN IP',
    body: 'Your static IP cannot come from a shared pool or public VPN. Use is restricted to you or your family (self, spouse, dependent children, dependent parents).',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 11V8a3.5 3.5 0 1 1 7 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'weekly-limit',
    tag: 'Stability',
    title: 'Max 1 change/week → Keep a steady IP',
    body: 'NSE/INVG/67858 caps changes to once a week and lets you register 1 backup static IP. Keep your IP steady across devices.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 3.5V6.5M16 3.5V6.5M4 9.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m10 14.5 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'effective-date',
    tag: 'Deadline',
    title: 'From 1 April 2026 → Mandatory rule',
    body: 'SEBI circular SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132 (30 Sep 2025) makes registered static IPs required for retail API orders.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="m9.5 12 1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const groupByIndex: Record<number, Exclude<ClauseGroup, 'all'>> = {
  0: 'access',
  1: 'access',
  2: 'access',
  3: 'safety',
  4: 'safety',
  5: 'limits',
  6: 'limits',
  7: 'safety',
  8: 'limits',
  9: 'limits',
};

type RuleMotionKind = 'pulse' | 'slide' | 'lock' | 'float';

const ruleMotionMeta: Array<{
  motion: RuleMotionKind;
  badgeShape: string;
  cue: string;
}> = [
  { motion: 'pulse', badgeShape: 'rounded-full', cue: 'Identity gate' },
  { motion: 'slide', badgeShape: 'rounded-lg rotate-45', cue: 'Key + IP pair' },
  { motion: 'pulse', badgeShape: 'rounded-xl', cue: '1-to-1 trace' },
  { motion: 'lock', badgeShape: 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm', cue: 'OAuth + 2FA' },
  { motion: 'slide', badgeShape: 'rounded-r-xl rounded-l-sm', cue: 'Exchange tag' },
  { motion: 'float', badgeShape: 'rounded-t-full rounded-b-lg', cue: '10 orders/s cap' },
  { motion: 'float', badgeShape: 'rounded-full', cue: 'Family only' },
  { motion: 'lock', badgeShape: 'rounded-xl', cue: '1 backup IP' },
  { motion: 'float', badgeShape: 'rounded-lg', cue: '1 change/week' },
  { motion: 'slide', badgeShape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md', cue: '1 April 2026' },
];

function RuleGlyph({ index }: { index: number }) {
  const unrotate = index === 1 ? '-rotate-45' : '';
  switch (index) {
    case 0:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="m6 14 8-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="7" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 10h6m-2 0v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="5" cy="10" r="2.2" fill="currentColor" />
          <circle cx="15" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 10h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4.5" y="9" width="11" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 9V7a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M4 5.5h7.5l4.5 4.5-4.5 4.5H4V5.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7.5" cy="10" r="1.2" fill="currentColor" />
        </svg>
      );
    case 5:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M4 13.5a6.5 6.5 0 0 1 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="m10 13.5 3-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="2.3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13" cy="8.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 15c.6-2 2.2-3 3.5-3s2.9 1 3.5 3M11.2 15c.4-1.4 1.5-2.2 2.6-2.2s2 .8 2.4 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 7:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4" y="4.5" width="12" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="11" width="12" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2" />
        </svg>
      );
    case 8:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4" y="5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 3.5V6M12.5 3.5V6M4 8.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M10 3.5 16 6v4.2c0 3.4-2.3 5.9-6 7.3-3.7-1.4-6-3.9-6-7.3V6l6-2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m7.8 10.3 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/** /sebi-static-ip-rule — architectural visual storytelling + dark compliance explorer (zero card clutter). */
export function SebiRulePage() {
  useDocumentMeta(seo.sebiRule);
  const { hash } = useLocation();
  const [checklistFilter, setChecklistFilter] = useState<ChecklistFilter>('all');
  const [clauseGroup, setClauseGroup] = useState<ClauseGroup>('all');
  const [activeWhyCard, setActiveWhyCard] = useState(0);
  const [activeRuleIndex, setActiveRuleIndex] = useState(0);
  const [expandedCheck, setExpandedCheck] = useState<string | null>(sebiPage.checklist.items[0].condition);
  const [selectedCircularIndex, setSelectedCircularIndex] = useState<number>(0);

  const filteredChecklist = useMemo(() => {
    if (checklistFilter === 'all') return sebiPage.checklist.items;
    return sebiPage.checklist.items.filter((item) => item.verdict === checklistFilter);
  }, [checklistFilter]);

  const indexedPoints = useMemo(
    () =>
      sebiPage.points.items
        .map((item, originalIndex) => ({ item, originalIndex }))
        .filter(({ originalIndex }) =>
          clauseGroup === 'all' ? true : groupByIndex[originalIndex] === clauseGroup,
        ),
    [clauseGroup],
  );

  // Sync active rule when filter narrows or when user visits #family-accounts
  useEffect(() => {
    if (hash === '#family-accounts') {
      setClauseGroup('all');
      setActiveRuleIndex(6);
    }
  }, [hash]);

  useEffect(() => {
    if (!indexedPoints.some((entry) => entry.originalIndex === activeRuleIndex) && indexedPoints[0]) {
      setActiveRuleIndex(indexedPoints[0].originalIndex);
    }
  }, [indexedPoints, activeRuleIndex]);

  const activePointPosition = Math.max(
    0,
    indexedPoints.findIndex((entry) => entry.originalIndex === activeRuleIndex),
  );
  const activePoint = indexedPoints[activePointPosition] ?? indexedPoints[0];

  return (
    <>
      {/* Chapter 1: Hero on clean fintech slate-emerald atmosphere */}
      <PageHeader
        eyebrow="SEBI rules"
        title={sebiPage.h1}
        intro={
          <>
            <p>{sebiPage.intro}</p>
            <p className="mt-3 small">{sebiPage.lastUpdated}</p>
          </>
        }
        aside={
          <TiltCard maxTilt={3.2} float>
            <div className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div className="depth-layer-1">
                <p className="font-display text-[11.5px] font-semibold uppercase tracking-[0.09em] text-emerald-400">
                  {sebiPage.shortVersion.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {sebiPage.shortVersion.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed text-slate-200">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TiltCard>
        }
      />

      {/* Sticky side-scrollable chapter summary rail */}
      <nav
        aria-label="SEBI guide sections"
        className="sticky top-[var(--navbar-height)] z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0D1120]/95"
      >
        <div className="shell">
          <div className="flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar">
            {[
              { id: 'why-it-matters', label: '01 Why it matters' },
              { id: 'official-circulars', label: '02 Official circulars' },
              { id: 'visual-rule-guide', label: '03 10-point rule guide' },
              { id: 'quick-check', label: '04 Quick setup check' },
              { id: 'compliance-mapping', label: '05 Mapping & boundaries' },
            ].map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 font-mono text-[11.5px] font-medium text-slate-700 transition-colors duration-150 hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-200"
              >
                {chapter.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Chapter 2A: Why it matters — 3D stacked deck + hairline numbered selector + key thresholds framed cleanly in one viewport */}
      <section
        id="why-it-matters"
        className="bg-fintech-mint viewport-section scroll-mt-[calc(var(--navbar-height)+3.25rem)] border-b border-slate-200/80 dark:border-white/10 lg:!justify-start lg:pt-[clamp(1.25rem,3vh,2rem)] lg:pb-6"
      >
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">At a glance</p>
              <h2 className="mt-1 font-display text-[clamp(1.4rem,1.1rem+1.25vw,2.05rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-slate-50">
                Why the static IP rule matters
              </h2>
            </div>
          </Reveal>

          <Reveal className="mt-4 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-7">
            <div className="min-w-0">
              <StackedCardDeck
                compact
                activeIndex={activeWhyCard}
                onActiveChange={setActiveWhyCard}
                items={
                  whyItMattersCards.map((card, idx) => ({
                    id: card.id,
                    step: `0${idx + 1}`,
                    tag: card.tag,
                    title: card.title,
                    summary: card.body,
                    highlight:
                      idx === 0
                        ? 'Static IP keeps API orders uninterrupted'
                        : idx === 1
                          ? 'Self · Spouse · Dependent children · Dependent parents'
                          : idx === 2
                            ? '1 backup static IP allowed (NSE/INVG/67858)'
                            : 'SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132',
                    tone: deckTones[idx],
                    icon: card.icon,
                  })) as StackedCardItem[]
                }
              />
            </div>

            {/* Open hairline-divided selector rows — equal-height aligned to deck */}
            <div className="flex h-full flex-col justify-between divide-y divide-emerald-900/12 border-y border-emerald-900/12 dark:divide-white/10 dark:border-white/10">
              {whyItMattersCards.map((card, idx) => {
                const selected = activeWhyCard === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onMouseEnter={() => setActiveWhyCard(idx)}
                    onClick={() => setActiveWhyCard(idx)}
                    aria-pressed={selected}
                    className={cn(
                      'group relative flex min-h-[60px] w-full flex-1 items-center gap-3.5 px-3.5 py-2 text-left transition-colors duration-100 ease-out sm:px-4',
                      selected
                        ? 'bg-white/95 dark:bg-white/[0.08]'
                        : 'hover:bg-white/60 dark:hover:bg-white/[0.04]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-y-2 left-0 w-[3px] rounded-full transition-opacity duration-100 ease-out',
                        selected ? 'bg-emerald-600 opacity-100' : 'bg-emerald-500/45 opacity-0 group-hover:opacity-65',
                      )}
                    />
                    <span
                      className={cn(
                        'grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors duration-100 ease-out',
                        selected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
                      )}
                    >
                      {card.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                          {card.tag}
                        </span>
                        <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-400 num">0{idx + 1}</span>
                      </div>
                      <h3 className="mt-0.5 font-display text-[14.5px] font-semibold leading-snug text-ink dark:text-slate-100">
                        {card.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Compact SEBI key thresholds bar balancing viewport presence cleanly */}
          <Reveal delay={60} className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: 'Mandatory from', value: '1 April 2026', note: 'SEBI circular PoD/2025/132' },
              { label: 'IP rotation limit', value: 'Max 1 / week', note: 'Keep one steady exit IP' },
              { label: 'Backup IP limit', value: 'Up to 1 extra', note: 'Allowed under NSE/INVG/67858' },
              { label: 'Allowed scope', value: 'Family accounts', note: 'Self, spouse, children & parents' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-emerald-900/12 bg-white/85 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#171A2E]/90"
              >
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  {item.label}
                </p>
                <p className="mt-0.5 font-display text-[15px] font-bold text-ink dark:text-white num">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-slate-600 dark:text-slate-400">
                  {item.note}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Chapter 2B: Regulatory Timeline & Traceability Stack framed in its own clean viewport */}
      <section className="bg-fintech-warm viewport-section border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-slate-600 dark:text-slate-300">
                Regulatory timeline · Select any milestone
              </span>
              <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {sebiPage.sources.rows[selectedCircularIndex]?.date} · {sebiPage.sources.rows[selectedCircularIndex]?.issuer}
              </span>
            </div>

            <div className="relative grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {/* Connecting horizontal rail on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-8 right-8 top-[31px] hidden h-[2px] bg-emerald-900/15 dark:bg-white/15 lg:block"
              />
              {sebiPage.sources.rows.map((row, idx) => {
                const selected = selectedCircularIndex === idx;
                return (
                  <button
                    key={row.document}
                    type="button"
                    onMouseEnter={() => setSelectedCircularIndex(idx)}
                    onFocus={() => setSelectedCircularIndex(idx)}
                    onClick={() => {
                      setSelectedCircularIndex(idx);
                      document.getElementById('official-circulars')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    aria-pressed={selected}
                    className={cn(
                      'group relative flex h-full flex-col items-start justify-start rounded-xl border p-4 text-left transition-colors duration-120 ease-out',
                      selected
                        ? 'border-emerald-500/60 bg-white shadow-sm ring-2 ring-emerald-500/20 dark:border-emerald-400/50 dark:bg-[#171A2E]'
                        : 'border-emerald-900/10 bg-white/80 hover:border-slate-300 dark:border-white/10 dark:bg-[#171A2E]/75 dark:hover:border-white/25',
                    )}
                  >
                    <div className="relative z-10 flex items-center gap-2.5">
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 font-mono text-xs font-bold transition-colors duration-120 num',
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm ring-4 ring-emerald-500/20'
                            : 'border-emerald-700/30 bg-white text-emerald-800 group-hover:border-emerald-600 dark:border-emerald-400/30 dark:bg-[#171A2E] dark:text-emerald-300 dark:group-hover:border-emerald-400',
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 num">
                        {row.date}
                      </span>
                      <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">· {row.issuer}</span>
                    </div>
                    <p
                      className={cn(
                        'mt-3 break-anywhere font-display text-sm font-semibold leading-snug transition-colors',
                        selected
                          ? 'text-ink dark:text-white'
                          : 'text-slate-700 group-hover:text-ink dark:text-slate-300 dark:group-hover:text-white',
                      )}
                    >
                      {row.document}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <ComplianceFlowDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 3: Indigo-slate Band — Official Circulars */}
      <section id="official-circulars" className="bg-fintech-indigo viewport-section scroll-mt-[calc(var(--navbar-height)+3.25rem)] border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">Official circulars</p>
              <h2 className="mt-1 font-display text-[clamp(1.4rem,1.1rem+1.25vw,2.05rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-slate-50">
                {sebiPage.sources.title}
              </h2>
              <p className="mt-1.5 text-sm leading-snug text-slate-600 dark:text-slate-300">{sebiPage.sources.intro}</p>
            </div>

            <div className="fx-card mt-4 max-w-full overflow-hidden">
              <ScrollableRail
                ariaLabel="SEBI and NSE source documents table"
                hint="Scroll table horizontally"
                controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <table className="doc-table [&_td]:py-2.5 [&_th]:py-2.5">
                  <thead>
                    <tr>
                      {sebiPage.sources.columns.map((column) => (
                        <th key={column} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sebiPage.sources.rows.map((row, idx) => (
                      <tr
                        key={row.document}
                        onClick={() => setSelectedCircularIndex(idx)}
                        className={cn(
                          'cursor-pointer transition-colors duration-150',
                          selectedCircularIndex === idx && 'bg-emerald-50/70 dark:bg-emerald-950/35',
                        )}
                      >
                        <td className="break-anywhere font-medium text-ink dark:text-slate-100">
                          {row.url ? (
                            <a
                              href={row.url}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex max-w-full flex-wrap items-center gap-1.5 font-medium text-blue-700 underline decoration-blue-700/40 decoration-1 underline-offset-4 transition-colors duration-150 ease-smooth hover:text-blue-900 hover:decoration-blue-900 dark:text-blue-400 dark:decoration-blue-400/45 dark:hover:text-blue-300 break-anywhere"
                            >
                              {row.document}
                            </a>
                          ) : (
                            row.document
                          )}
                        </td>
                        <td className="whitespace-nowrap font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                          {row.issuer}
                        </td>
                        <td className="whitespace-nowrap font-mono text-xs text-slate-600 dark:text-slate-400 num">
                          {row.date}
                        </td>
                        <td className="text-[13px] leading-snug">{row.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollableRail>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 4: Deep Obsidian Compliance Stage — Locked One-View Dual-Pane (All 10 rules left + Active Rule Diagram Right) */}
      <section id="visual-rule-guide" className="surface-dark bg-fintech-grid-dark viewport-section relative scroll-mt-[calc(var(--navbar-height)+3.25rem)] overflow-x-clip border-y border-white/10 text-white">
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -left-24 top-10 h-80 w-80 bg-emerald-400/20"
        />
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -bottom-16 right-8 h-72 w-72 bg-sky-400/15"
          style={{ animationDelay: '-10s' }}
        />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col justify-between gap-2.5 border-b border-white/10 pb-2.5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                  Visual rule guide
                </p>
                <h2 className="mt-0.5 font-display text-[clamp(1.3rem,1.05rem+1.15vw,1.9rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                  {sebiPage.points.title}
                </h2>
                <p className="mt-0.5 text-[13px] leading-snug text-slate-300">
                  {sebiPage.points.intro}
                </p>
              </div>

              <SlidingTabs
                role="group"
                tone="dark"
                size="sm"
                ariaLabel="Filter SEBI rule points by topic"
                value={clauseGroup}
                onChange={setClauseGroup}
                options={[
                  { id: 'all', label: 'All 10 points' },
                  { id: 'access', label: 'API & IP access' },
                  { id: 'safety', label: 'Security & backup' },
                  { id: 'limits', label: 'Family, limits & date' },
                ]}
              />
            </div>
          </Reveal>

          <div className="mt-2.5 grid grid-cols-1 items-stretch gap-3.5 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-4">
            {/* Left: All 10 rules visible at once in one-view rail alongside the right interactive diagram & explanation panel */}
            <ol
              key={clauseGroup}
              className="rule-panel-enter flex min-w-0 flex-col justify-start gap-1"
            >
              {indexedPoints.map(({ item, originalIndex }) => {
                const isActive = activePoint?.originalIndex === originalIndex;
                const isFamilyAnchor = item.title === 'For you and your family only';
                const visual = ruleMotionMeta[originalIndex] ?? ruleMotionMeta[0];
                const compactTitle =
                  originalIndex === 5
                    ? 'Own algos above speed limit'
                    : originalIndex === 1
                      ? 'Unique API key & static IP'
                      : originalIndex === 9
                        ? 'Mandatory from 1 April 2026'
                        : item.title;
                const badgeAnimClass =
                  visual.motion === 'pulse'
                    ? 'sebi-anim-pulse'
                    : visual.motion === 'slide'
                      ? 'sebi-anim-slide'
                      : visual.motion === 'lock'
                        ? 'sebi-anim-lock'
                        : '';
                return (
                  <li
                    key={item.title}
                    id={isFamilyAnchor ? 'family-accounts' : undefined}
                    className="min-w-0 scroll-mt-[calc(var(--navbar-height)+3.25rem)]"
                  >
                    <button
                      type="button"
                      data-active={isActive}
                      title={item.title}
                      onPointerEnter={() => setActiveRuleIndex(originalIndex)}
                      onMouseEnter={() => setActiveRuleIndex(originalIndex)}
                      onFocus={() => setActiveRuleIndex(originalIndex)}
                      onClick={() => setActiveRuleIndex(originalIndex)}
                      aria-current={isActive ? 'step' : undefined}
                      className={cn(
                        'sebi-rule-item group relative flex min-h-[30px] w-full min-w-0 items-center gap-2 rounded-lg border px-2.5 py-1 text-left transition-[background-color,border-color,box-shadow] duration-100 ease-out sm:px-3',
                        visual.motion === 'float' && 'sebi-motion-float',
                        isActive
                          ? 'border-emerald-400/65 bg-white/[0.11] shadow-[0_8px_20px_-10px_rgba(16,185,129,0.4)]'
                          : 'border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.065]',
                      )}
                    >
                      <span
                        className={cn(
                          'grid h-5 w-5 shrink-0 place-items-center border transition-colors duration-100 ease-out',
                          visual.badgeShape,
                          badgeAnimClass,
                          isActive
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                            : 'border-white/15 bg-white/[0.05] text-slate-300 group-hover:border-emerald-400/50 group-hover:text-emerald-300',
                        )}
                      >
                        <RuleGlyph index={originalIndex} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={cn(
                                'shrink-0 font-mono text-[11px] font-semibold transition-colors duration-100 ease-out num',
                                isActive ? 'text-emerald-300' : 'text-slate-400 group-hover:text-slate-200',
                              )}
                            >
                              {String(originalIndex + 1).padStart(2, '0')}
                            </span>
                            <h3
                              className={cn(
                                'truncate font-display text-[13px] font-semibold leading-snug transition-colors duration-100 ease-out sm:text-[13.5px]',
                                isActive ? 'text-white' : 'text-slate-100 group-hover:text-white',
                              )}
                            >
                              {compactTitle}
                            </h3>
                          </div>
                          <span
                            className={cn(
                              'shrink-0 font-mono text-[10px] uppercase tracking-wider transition-colors duration-100 ease-out',
                              visual.motion === 'slide' && 'sebi-anim-slide',
                              isActive ? 'text-emerald-300' : 'text-slate-400 group-hover:text-emerald-300',
                            )}
                          >
                            {visual.cue}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'mt-0.5 truncate text-[11.5px] leading-snug transition-colors duration-100 ease-out lg:hidden',
                            isActive ? 'text-slate-200' : 'text-slate-300/85 group-hover:text-slate-200',
                          )}
                        >
                          {item.forYou}
                        </p>
                      </div>
                    </button>

                    {/* Inline morph-expanding mobile/tablet visual preview */}
                    <div data-open={isActive} className="morph-expand lg:hidden">
                      <div className="px-2 pb-3 pt-2">
                        <SebiRuleGraphic index={originalIndex} compact />
                        <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          Rule summary
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-100">{item.what}</p>
                        <p className="mt-2 font-mono text-[11.5px] text-slate-300">
                          Source: {item.source}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Right: Stationary single-rule visual showcase panel aligned cleanly in ONE viewport */}
            {activePoint ? (
              <div className="hidden h-full w-full min-w-0 lg:block">
                {(() => {
                  const activeMeta = ruleMotionMeta[activePoint.originalIndex] ?? ruleMotionMeta[0];
                  const panelAnimClass =
                    activeMeta.motion === 'pulse'
                      ? 'sebi-panel-pulse'
                      : activeMeta.motion === 'slide'
                        ? 'sebi-panel-slide'
                        : activeMeta.motion === 'lock'
                          ? 'sebi-panel-lock'
                          : 'sebi-panel-float';
                  return (
                    <div className="relative flex h-full min-h-[346px] w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] dark:border-emerald-400/25 dark:bg-[#171A2E] dark:text-slate-100 sm:p-4">
                      <div
                        key={activePoint.originalIndex}
                        className={cn(panelAnimClass, 'flex h-full w-full flex-col justify-between gap-2')}
                      >
                        <div className="flex w-full flex-col">
                          <div className="flex h-7 shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 pb-1.5 dark:border-white/10">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={cn(
                                  'grid h-6 w-6 shrink-0 place-items-center border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300',
                                  activeMeta.badgeShape,
                                )}
                              >
                                <RuleGlyph index={activePoint.originalIndex} />
                              </span>
                              <span className="shrink-0 whitespace-nowrap font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 num">
                                Rule {String(activePoint.originalIndex + 1).padStart(2, '0')} / 10
                              </span>
                              <span className="shrink-0 text-slate-300 dark:text-slate-600">·</span>
                              <span className="truncate whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                {groupByIndex[activePoint.originalIndex] === 'access'
                                  ? 'API & IP access'
                                  : groupByIndex[activePoint.originalIndex] === 'safety'
                                    ? 'Security & backup'
                                    : 'Family, limits & date'}
                              </span>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                aria-label="Previous rule"
                                onClick={() => {
                                  const prevIdx =
                                    (activePointPosition - 1 + indexedPoints.length) % indexedPoints.length;
                                  setActiveRuleIndex(indexedPoints[prevIdx].originalIndex);
                                }}
                                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 transition-colors duration-[200ms] ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                              >
                                ←
                              </button>
                              <button
                                type="button"
                                aria-label="Next rule"
                                onClick={() => {
                                  const nextIdx = (activePointPosition + 1) % indexedPoints.length;
                                  setActiveRuleIndex(indexedPoints[nextIdx].originalIndex);
                                }}
                                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 transition-colors duration-[200ms] ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                              >
                                →
                              </button>
                            </div>
                          </div>

                          <div className="mt-1.5 shrink-0">
                            <h3 className="font-display text-[16px] font-bold leading-[1.2] tracking-[-0.02em] text-ink dark:text-white">
                              {activePoint.item.title}
                            </h3>
                          </div>

                          {/* Visual diagram slot */}
                          <div className="mt-1.5 shrink-0">
                            <SebiRuleGraphic index={activePoint.originalIndex} compact />
                          </div>

                          {/* 2-column explanation without clipping */}
                          <div className="mt-2 grid grid-cols-1 items-start gap-3.5 border-t border-slate-200/85 pt-2 dark:border-white/10 sm:grid-cols-2 sm:gap-4">
                            <div className="min-w-0">
                              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-600 dark:text-slate-400">
                                Rule summary
                              </p>
                              <ul className="mt-1 space-y-0.5">
                                {toBullets(activePoint.item.what).map((line) => (
                                  <li key={line} className="text-[12.5px] leading-[1.38] text-slate-800 dark:text-slate-200">
                                    {line}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="min-w-0">
                              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-800 dark:text-emerald-300">
                                What it means for you
                              </p>
                              <ul className="mt-1 space-y-0.5">
                                {toBullets(activePoint.item.forYou).map((line) => (
                                  <li key={line} className="text-[12.5px] font-medium leading-[1.38] text-ink dark:text-white">
                                    {line}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Source footer */}
                        <p className="shrink-0 border-t border-slate-200/90 pt-1.5 font-mono text-[10.5px] font-medium leading-snug text-slate-700 dark:border-white/10 dark:text-slate-300">
                          Source: {activePoint.item.source}
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Chapter 5: Warm Slate — Morph-Expanding Decision Matrix (no checklist card grid) */}
      <section id="quick-check" className="bg-fintech-warm viewport-section scroll-mt-[calc(var(--navbar-height)+3.25rem)] border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Quick check</p>
                <h2 className="mt-2 h2">{sebiPage.checklist.title}</h2>
              </div>

              <SlidingTabs
                role="group"
                tone="soft"
                ariaLabel="Filter checklist scenarios"
                value={checklistFilter}
                onChange={setChecklistFilter}
                options={[
                  { id: 'all', label: 'All setups' },
                  { id: 'yes', label: 'Static IP needed' },
                  { id: 'no', label: 'Not needed' },
                ]}
              />
            </div>
          </Reveal>

          {/* Hairline-separated decision rows with smooth morph-expand detail */}
          <ul key={checklistFilter} className="fx-card fade-in mt-8 divide-y divide-slate-200/80 overflow-hidden dark:divide-white/10">
            {filteredChecklist.map((item) => {
              const isRequired = item.verdict === 'yes';
              const isOpen = expandedCheck === item.condition;
              return (
                <li key={item.condition}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedCheck(isOpen ? null : item.condition)}
                    className="group flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 hover:bg-white dark:hover:bg-white/[0.04] sm:items-center sm:px-7"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                      <span
                        className={cn(
                          'inline-flex w-fit shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider',
                          isRequired ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-400',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-2 w-2 rounded-full',
                            isRequired ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-slate-500 dark:bg-slate-400',
                          )}
                        />
                        {isRequired ? 'Static IP needed' : 'Not needed'}
                      </span>
                      <span className="font-display text-[16px] font-semibold leading-snug text-ink dark:text-slate-100">
                        {item.condition}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-sm font-semibold transition-all duration-[240ms] ease-smooth',
                        isOpen
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-white text-slate-600 group-hover:border-slate-300 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:group-hover:border-white/30',
                      )}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div data-open={isOpen} className="morph-expand">
                    <div>
                      <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-white px-5 py-5 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:px-7">
                        <p className="max-w-2xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                          {item.answer}
                        </p>
                        {isRequired ? (
                          <ButtonLink to="/get-ip" variant="accent" size="sm" className="shrink-0">
                            Get your static IP →
                          </ButtonLink>
                        ) : (
                          <span className="shrink-0 font-mono text-xs text-slate-600 dark:text-slate-400">
                            Applies only if placing orders through broker APIs.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Chapter 6A: Sky Blue Compliance Mapping Table framed cleanly in one viewport */}
      <section id="compliance-mapping" className="bg-fintech-sky viewport-section scroll-mt-[calc(var(--navbar-height)+3.25rem)] border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Compliance mapping</p>
            <h2 className="mt-1 font-display text-[clamp(1.4rem,1.1rem+1.25vw,2.05rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-slate-50">
              {sebiPage.mapping.title}
            </h2>
          </Reveal>
          <Reveal delay={70}>
            <div className="fx-card mt-4 max-w-full overflow-hidden">
              <ScrollableRail
                ariaLabel="SEBI rule to setup mapping table"
                hint="Scroll table horizontally"
                controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <table className="doc-table [&_td]:py-2.5 [&_th]:py-2.5">
                  <thead>
                    <tr>
                      {sebiPage.mapping.columns.map((column) => (
                        <th key={column} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sebiPage.mapping.rows.map((row) => (
                      <tr key={row.asks}>
                        <th scope="row">{row.asks}</th>
                        <td>{row.meets}</td>
                        <td className="font-mono text-xs text-slate-600 dark:text-slate-400 sm:whitespace-nowrap">
                          {row.reference}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollableRail>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 6B: Scope & Boundaries — standalone viewport section so nothing gets clipped mid-heading */}
      <section className="bg-fintech-mint viewport-section border-b border-slate-200/80 dark:border-white/10">
        <div className="shell">
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
            <div>
              <p className="eyebrow">Scope &amp; boundaries</p>
              <h2 className="mt-1.5 h2">{sebiPage.disclaimer.title}</h2>
              <p className="mt-3 max-w-md body-sm">{sebiPage.closing}</p>
              <p className="mt-2 footnote">{sebiPage.lastChecked}</p>
              <ButtonLink to={sebiPage.cta.to} size="lg" className="mt-5">
                {sebiPage.cta.label}
              </ButtonLink>
            </div>

            <ol className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              {sebiPage.disclaimer.paragraphs.map((paragraph, idx) => (
                <li key={paragraph} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 num">
                    0{idx + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{paragraph}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
