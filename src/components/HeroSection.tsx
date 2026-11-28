import { useEffect, useState } from 'react';
import { CalendarDays, Map as MapIcon, BedDouble, SlidersHorizontal, ArrowRight, Clock, Send } from 'lucide-react';
import { DualHubVisualDiagram } from './VisualGraphics';
import type { AppSectionId } from './SidebarNav';

interface MilestoneTarget {
  id: string;
  label: string;
  dateStr: string;
  iso: string;
  note: string;
}

const COUNTDOWN_TARGETS: MilestoneTarget[] = [
  {
    id: 'amrit-1',
    label: 'First Royal Bath',
    dateStr: '02 Aug 2027',
    iso: '2027-08-02T04:00:00+05:30',
    note: 'Both Nashik & Trimbakeshwar. Very heavy crowds.',
  },
  {
    id: 'amrit-2',
    label: 'Biggest Peak Day',
    dateStr: '31 Aug 2027',
    iso: '2027-08-31T04:00:00+05:30',
    note: 'Largest single gathering. Book stay by April 2027.',
  },
  {
    id: 'amrit-3n',
    label: 'Final Bath (Nashik)',
    dateStr: '11 Sep 2027',
    iso: '2027-09-11T04:00:00+05:30',
    note: 'Ramkund, Nashik (Vaishnava processions).',
  },
  {
    id: 'amrit-3t',
    label: 'Final Bath (Trimbak)',
    dateStr: '12 Sep 2027',
    iso: '2027-09-12T04:00:00+05:30',
    note: 'Kushavarta, Trimbakeshwar (Naga Sadhu processions).',
  },
];

const QUICK_ADVICE = [
  {
    id: 'first',
    label: 'Family Trip',
    advice: 'Stay near Ramkund or Gangapur Rd. Visit Trimbakeshwar on a separate day so you are not rushed.',
  },
  {
    id: 'spectacle',
    label: 'Royal Baths',
    advice: 'Arrive 1–2 days before 02 Aug, 31 Aug, or 11–12 Sep. Expect shuttles and a 2–4 km walk.',
  },
  {
    id: 'elders',
    label: 'With Seniors',
    advice: 'Skip peak dates. Pick quiet dates (12 Aug, 05 Sep, or 14 Nov) and book a hotel with a lift.',
  },
];

const FOUR_SERVICES: {
  id: AppSectionId;
  num: string;
  title: string;
  desc: string;
  icon: typeof CalendarDays;
}[] = [
  {
    id: 'calendar',
    num: '01',
    title: 'Bath Dates',
    desc: 'Compare peak royal baths vs. calm dates',
    icon: CalendarDays,
  },
  {
    id: 'atlas',
    num: '02',
    title: 'Map & Routes',
    desc: 'Interactive ghats, trains & parking shuttles',
    icon: MapIcon,
  },
  {
    id: 'stay',
    num: '03',
    title: 'Where to Stay',
    desc: 'Check prices, walking distance & lifts',
    icon: BedDouble,
  },
  {
    id: 'tools',
    num: '04',
    title: 'Budget & Plan',
    desc: 'Estimate cost, day plan & pocket ID card',
    icon: SlidersHorizontal,
  },
];

function computeRemaining(targetIso: string) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

interface HeroSectionProps {
  onNavigate: (section: AppSectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [selectedTarget, setSelectedTarget] = useState<MilestoneTarget>(COUNTDOWN_TARGETS[0]);
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(COUNTDOWN_TARGETS[0].iso));
  const [selectedProfile, setSelectedProfile] = useState(QUICK_ADVICE[0].id);

  useEffect(() => {
    setTimeLeft(computeRemaining(selectedTarget.iso));
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining(selectedTarget.iso));
    }, 1000);
    return () => clearInterval(timer);
  }, [selectedTarget]);

  const activeAdvice = QUICK_ADVICE.find((p) => p.id === selectedProfile) ?? QUICK_ADVICE[0];

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Visual Overview Card */}
        <div className="lg:col-span-7 min-w-0 glass-hero rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full glass-panel-soft text-[11px] font-bold text-[#9A3412] tracking-wide uppercase">
              Nashik &amp; Trimbakeshwar · 2027
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] leading-tight">
              Two Sacred Towns, One Simple Plan
            </h1>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              Bathing happens at <strong>Ramkund (Nashik)</strong> and{' '}
              <strong>Trimbakeshwar</strong>, 28 km apart. Entry to all ghats is 100% free.
            </p>
          </div>

          <div className="glass-panel-soft rounded-2xl p-3">
            <DualHubVisualDiagram />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="cta-fly-btn group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B84315] hover:bg-[#9A3412] text-white font-semibold text-sm shadow-[0_12px_26px_-8px_rgba(184,67,21,0.55)] transition-all cursor-pointer"
            >
              <span className="relative inline-grid overflow-hidden">
                <span className="col-start-1 row-start-1 transition-all duration-300 group-hover:-translate-y-full group-hover:opacity-0">
                  Plan My Kumbh Trip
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
              onClick={() => onNavigate('calendar')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel-soft hover:bg-white text-[#1C1917] font-semibold text-sm transition-colors cursor-pointer"
            >
              <CalendarDays className="w-4 h-4 text-[#14535C]" aria-hidden="true" />
              <span>See Bath Dates</span>
            </button>
          </div>
        </div>

        {/* Right: Countdown & 1-Line Quick Advice */}
        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                <Clock className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
                <span>Countdown</span>
              </div>
              <span className="text-[11px] font-semibold text-[#14535C]">Free Entry · 112 SOS</span>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select countdown date">
              {COUNTDOWN_TARGETS.map((item) => {
                const active = item.id === selectedTarget.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedTarget(item)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white/70 text-[#44403C] border-white/80 hover:border-[#B84315]'
                    }`}
                  >
                    {item.dateStr}
                  </button>
                );
              })}
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">{selectedTarget.label}</h2>

            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { value: timeLeft.days, unit: 'Days' },
                { value: timeLeft.hours, unit: 'Hours' },
                { value: timeLeft.mins, unit: 'Mins' },
                { value: timeLeft.secs, unit: 'Secs' },
              ].map((cell) => (
                <div key={cell.unit} className="py-2.5 px-1 rounded-xl glass-panel-soft">
                  <div className="text-xl font-bold text-[#9A3412] tabular-nums leading-none">
                    {String(cell.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[#57534E] mt-1 font-semibold">
                    {cell.unit}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#57534E]">{selectedTarget.note}</p>
          </div>

          <div className="glass-panel rounded-3xl p-5 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
              Quick Tip for Your Group
            </h2>
            <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Group type">
              {QUICK_ADVICE.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  aria-pressed={selectedProfile === prof.id}
                  onClick={() => setSelectedProfile(prof.id)}
                  className={`px-2 py-2 text-[11px] font-semibold rounded-lg border text-center transition-colors ${
                    selectedProfile === prof.id
                      ? 'bg-[#14535C] text-white border-[#14535C]'
                      : 'bg-white/70 text-[#44403C] border-white/80 hover:border-[#14535C]'
                  }`}
                >
                  {prof.label}
                </button>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#292524] leading-relaxed glass-panel-soft p-3 rounded-xl">
              {activeAdvice.advice}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Core Services Launcher */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FOUR_SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => onNavigate(svc.id)}
              className="group glass-panel hover:bg-white/85 rounded-2xl p-4 text-left transition-all flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5 text-[#14535C]" aria-hidden="true" />
                <ArrowRight
                  className="w-4 h-4 text-[#57534E] group-hover:translate-x-0.5 group-hover:text-[#9A3412] transition-all"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-xs font-bold text-[#9A3412] tabular-nums">{svc.num}</div>
                <div className="font-serif text-xl font-bold text-[#1C1917]">{svc.title}</div>
                <div className="text-xs text-[#57534E] mt-0.5">{svc.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
