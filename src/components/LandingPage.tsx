import { useEffect, useState } from 'react';
import {
  Send,
  CalendarDays,
  Compass,
  Map as MapIcon,
  BedDouble,
  SlidersHorizontal,
  ShieldCheck,
  ArrowRight,
  Search,
  Clock,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { Accordion } from './Accordion';
import { LANDING_FAQS } from '../data/faqData';
import { REFERENCE_SOURCES } from '../data/planningData';
import type { QuickActionPayload } from './CommandModal';

interface LandingPageProps {
  onEnterPlanner: (payload?: Partial<QuickActionPayload>) => void;
  onOpenCommandModal: () => void;
}

const WORKFLOW_STEPS: {
  step: string;
  title: string;
  description: string;
  icon: typeof Compass;
  payload: QuickActionPayload;
}[] = [
  {
    step: 'Step 01',
    title: 'Overview & Live Countdown',
    description:
      'Orient around the Dual Kumbh (Ramkund vs. Kushavarta Tirth) and track the exact countdown to each Amrit Snan.',
    icon: Compass,
    payload: { section: 'overview' },
  },
  {
    step: 'Step 02',
    title: 'Amrit Snan & Parvasnan Calendar',
    description:
      'Compare peak royal bath dates (02 Aug, 31 Aug, 11–12 Sep) against calm Ekadashi & Purnima windows for elders.',
    icon: CalendarDays,
    payload: { section: 'calendar' },
  },
  {
    step: 'Step 03',
    title: 'Dual-Corridor Atlas & 13 Akhadas',
    description:
      'Explore interactive ghats, Tapovan Sadhugram, Tier-1 Park-and-Ride belts, satellite rail stations, and ICU posts.',
    icon: MapIcon,
    payload: { section: 'atlas' },
  },
  {
    step: 'Step 04',
    title: 'Stay Zone Matcher & Anti-Scam Checks',
    description:
      'Filter 7 stay zones by elder accessibility, walking distance, peak tariffs, and run the 7 verification checks.',
    icon: BedDouble,
    payload: { section: 'stay' },
  },
  {
    step: 'Step 05',
    title: 'Budget, Itinerary & Safety I-Card Studio',
    description:
      'Estimate group costs (INR/USD/GBP/EUR), export 2N–5N plans, pack for monsoon, and print a pocket I-Card.',
    icon: SlidersHorizontal,
    payload: { section: 'tools', toolTab: 'budget' },
  },
  {
    step: 'Step 06',
    title: 'Trimbakeshwar Pujas, Safety & Phrases',
    description:
      'Review 6 first-timer pitfalls, Tamrapatradhari puja timing rules, Godavari chain safety, and Marathi/Hindi phrases.',
    icon: ShieldCheck,
    payload: { section: 'safety' },
  },
];

function computeNextAmritCountdown() {
  const diff = new Date('2027-08-02T04:00:00+05:30').getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function LandingPage({ onEnterPlanner, onOpenCommandModal }: LandingPageProps) {
  const [countdown, setCountdown] = useState(computeNextAmritCountdown);

  useEffect(() => {
    const id = setInterval(() => setCountdown(computeNextAmritCountdown()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1C1917] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Frosted Landing Header */}
      <header className="sticky top-0 z-30 bg-white/65 backdrop-blur-xl border-b border-white/80 shadow-[0_4px_20px_-10px_rgba(28,25,23,0.08)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 min-w-0">
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 shrink-0 text-[#B84315]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M18 7.5c1.8 2.2 2.4 3.8 0 5.7-2.4-1.9-1.8-3.5 0-5.7Z" fill="currentColor" />
              <path
                d="M12.5 15.5h11l-1.3 3.2c1.8 1.5 2.4 4.2 1.1 6.2-1.2 1.8-3.1 2.6-5.3 2.6s-4.1-.8-5.3-2.6c-1.3-2-.7-4.7 1.1-6.2l-1.3-3.2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 29.5c2.2-1 4.4-1 6.3 0 2 1 4.4 1 6.4 0 1.9-1 4.1-1 6.3 0"
                stroke="#14535C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="min-w-0">
              <div className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1C1917] leading-none truncate">
                Nashik Kumbh Mela 2027
              </div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#57534E] mt-1">
                Nashik–Trimbakeshwar Simhastha Almanac
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="Landing Page Navigation">
            <a href="#dates-overview" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              Key Dates
            </a>
            <a href="#workflow" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              6-Step Planner
            </a>
            <a href="#faq" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandModal}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-[#DFD4C3] text-xs text-[#57534E] transition-colors"
              aria-label="Open quick actions search (Command K)"
            >
              <Search className="w-3.5 h-3.5 text-[#9A3412]" />
              <span className="hidden sm:inline font-medium">Quick jump</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#F3EDE2] border border-[#DFD4C3] text-[10px] font-bold text-[#1C1917]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => onEnterPlanner({ section: 'overview' })}
              className="px-3.5 py-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] text-white text-xs font-semibold transition-colors"
            >
              Open Planner
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {/* Hero Banner */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B84315]/10 border border-[#B84315]/20 text-[11px] font-bold text-[#9A3412] tracking-wide uppercase">
              <span>31 Oct 2026 – 24 Jul 2028 · Entry &amp; Ghat Bathing 100% Free</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-bold text-[#1C1917] leading-[1.06] tracking-tight">
              Nashik Kumbh Mela 2027: One Unified Pilgrim Planner
            </h1>

            <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
              Navigate the <strong className="text-[#1C1917]">Dual Kumbh across Ramkund (Nashik) and Kushavarta Tirth (Trimbakeshwar)</strong>{' '}
              with verified Amrit Snan dates, 7 neighborhood stay tiers, Park-and-Ride shuttle rules,
              monsoon packing lists, and a printable family I-Card.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onEnterPlanner({ section: 'overview' })}
                className="cta-fly-btn group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B84315] hover:bg-[#9A3412] text-white font-semibold text-sm shadow-[0_10px_24px_-8px_rgba(184,67,21,0.55)] transition-all cursor-pointer"
              >
                <span className="relative inline-grid overflow-hidden">
                  <span className="col-start-1 row-start-1 transition-all duration-300 group-hover:-translate-y-full group-hover:opacity-0">
                    Open Interactive Planner
                  </span>
                  <span className="col-start-1 row-start-1 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Yatra Ready — Let’s Go!
                  </span>
                </span>
                <span className="w-5 h-5 inline-flex items-center justify-center overflow-hidden">
                  <Send className="w-4 h-4 plane-loop-icon" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onEnterPlanner({ section: 'calendar', calendarFilter: 'amrit' })}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel hover:bg-white text-[#1C1917] font-semibold text-sm transition-colors cursor-pointer"
              >
                <CalendarDays className="w-4 h-4 text-[#14535C]" />
                <span>View Amrit Snan Dates</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#44403C]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#14535C]" /> 10 Top Guides Synthesized
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#14535C]" /> Zero Paid VIP Passes Required
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#14535C]" /> Works Offline for Packing &amp; I-Card
              </span>
            </div>
          </div>

          {/* Frosted Live Dashboard Teaser Card */}
          <div className="lg:col-span-5 min-w-0 glass-panel rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5DDD0]/70 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                <Clock className="w-4 h-4 text-[#9A3412]" />
                <span>Next Principal Bath</span>
              </div>
              <span className="text-xs font-semibold text-[#14535C]">02 Aug 2027 · Somvati</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="glass-panel-soft rounded-xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {countdown.days}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Days
                </div>
              </div>
              <div className="glass-panel-soft rounded-xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {String(countdown.hours).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Hours
                </div>
              </div>
              <div className="glass-panel-soft rounded-xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {String(countdown.mins).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Mins
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-[#44403C]">
              <button
                type="button"
                onClick={() => onEnterPlanner({ section: 'tools', toolTab: 'budget' })}
                className="w-full glass-panel-soft hover:bg-white/90 rounded-xl p-3 flex items-center justify-between transition-colors text-left"
              >
                <div>
                  <div className="font-bold text-[#1C1917]">Trip Budget Calculator</div>
                  <div className="text-[11px] text-[#57534E]">Origin rail/air + Amrit Snan stay surge</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#9A3412]" />
              </button>
              <button
                type="button"
                onClick={() => onEnterPlanner({ section: 'tools', toolTab: 'icard' })}
                className="w-full glass-panel-soft hover:bg-white/90 rounded-xl p-3 flex items-center justify-between transition-colors text-left"
              >
                <div>
                  <div className="font-bold text-[#1C1917]">Printable Pilgrim Safety I-Card</div>
                  <div className="text-[11px] text-[#57534E]">Pocket tag for elders &amp; family meeting point</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#9A3412]" />
              </button>
            </div>
          </div>
        </section>

        {/* Key Amrit Snan Dates Strip */}
        <section id="dates-overview" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
                Verified 2026–2028 Milestones
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1C1917] mt-1">
                Principal Amrit Snan Dates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onEnterPlanner({ section: 'calendar' })}
              className="text-xs font-semibold text-[#14535C] hover:underline inline-flex items-center gap-1"
            >
              See all 15 Parvasnan &amp; ceremonial dates <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                date: '31 Oct 2026',
                title: 'Dhwajarohan (Flag Hoisting)',
                place: 'Ramkund & Kushavarta Tirth',
                note: 'Formal opening of the 21-month Simhastha Parva.',
              },
              {
                date: '02 Aug 2027',
                title: 'First Amrit Snan',
                place: 'Nashik & Trimbakeshwar',
                note: 'Ashadha Somvati Amavasya · Heavy crowd turnout.',
              },
              {
                date: '31 Aug 2027',
                title: 'Second Amrit Snan (Peak)',
                place: 'Nashik & Trimbakeshwar',
                note: 'Shravana Amavasya · Largest single bathing day.',
              },
              {
                date: '11–12 Sep 2027',
                title: 'Third Amrit Snan (Dual Split)',
                place: '11 Sep Nashik · 12 Sep Trimbak',
                note: 'Vaishnavas at Ramkund (11th); Shaiva Nagas at Kushavarta (12th).',
              },
            ].map((m) => (
              <div key={m.date} className="glass-panel rounded-2xl p-5 space-y-1.5">
                <div className="text-sm font-bold text-[#9A3412] tabular-nums">{m.date}</div>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">{m.title}</h3>
                <div className="text-xs font-semibold text-[#14535C]">{m.place}</div>
                <p className="text-xs text-[#44403C] pt-1 leading-relaxed">{m.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6-Step Order-of-Operations Showcase */}
        <section id="workflow" className="scroll-mt-24 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
              Order-of-Operations Workspace
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917] mt-1">
              Six Structured Steps Inside the Planner
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => onEnterPlanner(item.payload)}
                  className="group glass-panel hover:bg-white/90 rounded-2xl p-5 text-left transition-all flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">
                        <Icon className="w-4 h-4 text-[#14535C]" />
                        {item.step}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#57534E] group-hover:translate-x-0.5 group-hover:text-[#9A3412] transition-all" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1C1917]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* FAQ Section (Synced with FAQPage JSON-LD) */}
        <section id="faq" className="scroll-mt-24 space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
              Essential Pilgrim Questions
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {LANDING_FAQS.map((faq, idx) => (
              <Accordion key={faq.question} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-sm text-[#44403C] leading-relaxed">{faq.answer}</p>
              </Accordion>
            ))}
          </div>
        </section>
      </main>

      {/* Landing Footer */}
      <footer className="glass-sidebar border-t border-white/80 py-8 px-4 sm:px-6 lg:px-8 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#44403C]">
          <div className="space-y-1">
            <div className="font-serif text-lg font-bold text-[#1C1917]">
              Nashik Kumbh Mela 2027 — Pilgrim Almanac
            </div>
            <p>
              Independent guide synthesizing {REFERENCE_SOURCES.length} verified Kumbh Mela planning portals. Always verify
              final traffic circulars on the official Maharashtra Government website.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/llms.txt"
              className="px-3 py-1.5 rounded-lg glass-panel-soft hover:bg-white font-semibold text-[#1C1917]"
            >
              AI Knowledge Index (llms.txt)
            </a>
            <a
              href="https://simhasthamahakumbh.maharashtra.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#14535C] text-white font-semibold"
            >
              Official NTKMA Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
