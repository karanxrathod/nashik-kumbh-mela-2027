import { useEffect, useState } from 'react';
import {
  Send,
  CalendarDays,
  Map as MapIcon,
  BedDouble,
  SlidersHorizontal,
  ArrowRight,
  Search,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { Accordion } from './Accordion';
import { LANDING_FAQS } from '../data/faqData';
import { DualHubVisualDiagram, CrowdLevelDots } from './VisualGraphics';
import type { QuickActionPayload } from './CommandModal';

interface LandingPageProps {
  onEnterPlanner: (payload?: Partial<QuickActionPayload>) => void;
  onOpenCommandModal: () => void;
}

const CORE_SERVICES: {
  number: string;
  title: string;
  subtitle: string;
  icon: typeof CalendarDays;
  accent: string;
  payload: QuickActionPayload;
}[] = [
  {
    number: '01',
    title: 'Bath Dates',
    subtitle: 'See peak royal dates and quieter family days.',
    icon: CalendarDays,
    accent: 'text-[#9A3412] bg-[#B84315]/10',
    payload: { section: 'calendar' },
  },
  {
    number: '02',
    title: 'Map & Routes',
    subtitle: 'Explore ghats, train stations, and shuttle stops.',
    icon: MapIcon,
    accent: 'text-[#14535C] bg-[#14535C]/10',
    payload: { section: 'atlas' },
  },
  {
    number: '03',
    title: 'Where to Stay',
    subtitle: 'Compare neighborhoods by walk distance and price.',
    icon: BedDouble,
    accent: 'text-[#785310] bg-[#A17523]/12',
    payload: { section: 'stay' },
  },
  {
    number: '04',
    title: 'Budget & Plan',
    subtitle: 'Estimate costs, export a day plan, and print a safety ID.',
    icon: SlidersHorizontal,
    accent: 'text-[#1C1917] bg-[#1C1917]/8',
    payload: { section: 'tools', toolTab: 'budget' },
  },
];

function computeNextBathCountdown() {
  const diff = new Date('2027-08-02T04:00:00+05:30').getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function LandingPage({ onEnterPlanner, onOpenCommandModal }: LandingPageProps) {
  const [countdown, setCountdown] = useState(computeNextBathCountdown);

  useEffect(() => {
    const id = setInterval(() => setCountdown(computeNextBathCountdown()), 30000);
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

      {/* Minimalist Frosted Header */}
      <header className="sticky top-0 z-30 bg-white/55 backdrop-blur-2xl border-b border-white/75">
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
                Trip Planner
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Landing Page Navigation">
            <a href="#services" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              What You Get
            </a>
            <a href="#dates" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              2027 Dates
            </a>
            <a href="#faq" className="text-sm font-medium text-[#44403C] hover:text-[#9A3412]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandModal}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/75 hover:bg-white border border-white/85 text-xs text-[#44403C] transition-colors shadow-2xs"
              aria-label="Open quick actions search (Command K)"
            >
              <Search className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
              <span className="hidden sm:inline font-medium">Search</span>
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

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16"
      >
        {/* Minimalist Visual Hero */}
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-soft text-[11px] font-bold text-[#9A3412] tracking-wide uppercase">
              <span>Nashik &amp; Trimbakeshwar · 2027</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-bold text-[#1C1917] leading-[1.06] tracking-tight">
              Plan Your Nashik Kumbh 2027 Trip in Minutes
            </h1>

            <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl">
              Check official holy bath dates, pick the right neighborhood to stay, view the
              two-town map, and calculate your family trip cost.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onEnterPlanner({ section: 'overview' })}
                className="cta-fly-btn group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B84315] hover:bg-[#9A3412] text-white font-semibold text-sm shadow-[0_12px_28px_-8px_rgba(184,67,21,0.55)] transition-all cursor-pointer"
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
                onClick={() => onEnterPlanner({ section: 'calendar' })}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel hover:bg-white text-[#1C1917] font-semibold text-sm transition-colors cursor-pointer"
              >
                <CalendarDays className="w-4 h-4 text-[#14535C]" aria-hidden="true" />
                <span>See 2027 Dates</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-xs font-semibold text-[#57534E]">
              <span>Entry &amp; Bathing: Free</span>
              <span>·</span>
              <span>2 Towns · 28 km Apart</span>
              <span>·</span>
              <span>Emergency Help: 112</span>
            </div>
          </div>

          {/* Right: Visual Frosted Glass Showcase */}
          <div className="lg:col-span-6 min-w-0 glass-hero rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                <Clock className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
                <span>First Holy Bath</span>
              </div>
              <span className="text-xs font-semibold text-[#14535C] tabular-nums">
                02 Aug 2027
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="glass-panel-soft rounded-2xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {countdown.days}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Days Left
                </div>
              </div>
              <div className="glass-panel-soft rounded-2xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {String(countdown.hours).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Hours
                </div>
              </div>
              <div className="glass-panel-soft rounded-2xl py-3 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#9A3412] tabular-nums">
                  {String(countdown.mins).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E] mt-1">
                  Mins
                </div>
              </div>
            </div>

            <div className="glass-panel-soft rounded-2xl p-3">
              <DualHubVisualDiagram />
            </div>

            <button
              type="button"
              onClick={() => onEnterPlanner({ section: 'tools', toolTab: 'budget' })}
              className="w-full glass-panel-soft hover:bg-white/85 rounded-xl px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#1C1917] transition-colors cursor-pointer"
            >
              <span>Estimate Your Family Trip Budget</span>
              <ArrowRight className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 4 Core Services (Clean, Minimalist, Zero Confusion) */}
        <section id="services" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
                Four Essential Tools
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1C1917] mt-1">
                Everything You Need, Simplified
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.number}
                  type="button"
                  onClick={() => onEnterPlanner(svc.payload)}
                  className="group glass-panel hover:bg-white/85 rounded-2xl p-5 text-left transition-all flex flex-col justify-between gap-5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${svc.accent}`}>
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-[#78716C] tabular-nums">
                      {svc.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-bold text-[#1C1917] flex items-center justify-between">
                      <span>{svc.title}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#57534E] group-hover:translate-x-0.5 group-hover:text-[#9A3412] transition-all"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {svc.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3 Key Dates Visual Row */}
        <section id="dates" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
                Main 2027 Bathing Days
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1C1917] mt-1">
                Three Key Dates to Know
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onEnterPlanner({ section: 'calendar' })}
              className="text-xs font-semibold text-[#14535C] hover:underline inline-flex items-center gap-1"
            >
              See quieter family dates <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                date: '02 Aug 2027',
                title: 'First Royal Bath',
                place: 'Nashik & Trimbakeshwar',
              },
              {
                date: '31 Aug 2027',
                title: 'Biggest Peak Day',
                place: 'Nashik & Trimbakeshwar',
              },
              {
                date: '11–12 Sep 2027',
                title: 'Final Royal Baths',
                place: '11 Sep Nashik · 12 Sep Trimbak',
              },
            ].map((item) => (
              <div key={item.date} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#9A3412] tabular-nums">{item.date}</span>
                  <CrowdLevelDots level="extreme" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1C1917]">{item.title}</h3>
                <div className="text-xs font-medium text-[#14535C]">{item.place}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Minimalist FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-4">
          <h2 className="font-serif text-3xl font-bold text-[#1C1917]">Quick Answers</h2>
          <div className="space-y-2.5">
            {LANDING_FAQS.slice(0, 4).map((faq, idx) => (
              <Accordion key={faq.question} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-sm text-[#44403C] leading-relaxed">{faq.answer}</p>
              </Accordion>
            ))}
          </div>
        </section>
      </main>

      <footer className="glass-sidebar border-t border-white/80 py-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#44403C]">
          <span>
            <strong>Nashik Kumbh Mela 2027</strong> · Independent pilgrim planner. Confirm live
            traffic advisories on the official portal.
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/llms.txt"
              className="px-2.5 py-1 rounded-md glass-panel-soft hover:bg-white font-semibold text-[#1C1917]"
            >
              llms.txt
            </a>
            <a
              href="https://simhasthamahakumbh.maharashtra.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14535C] text-white font-semibold"
            >
              Official Govt Portal <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
