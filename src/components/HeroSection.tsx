import { useEffect, useState } from 'react';
import { Calendar, Compass, ArrowRight, Clock, Users, Waves, Send } from 'lucide-react';
import { Accordion } from './Accordion';
import type { AppSectionId } from './SidebarNav';

interface MilestoneTarget {
  id: string;
  label: string;
  dateStr: string;
  iso: string;
  location: string;
  note: string;
}

const COUNTDOWN_TARGETS: MilestoneTarget[] = [
  {
    id: 'amrit-1',
    label: '1st Amrit Snan (Somvati)',
    dateStr: '02 Aug 2027',
    iso: '2027-08-02T04:00:00+05:30',
    location: 'Ramkund & Kushavarta Tirth',
    note: 'Ashadha Somvati Amavasya · Vaishnava & Shaiva Akhadas open royal bathing.',
  },
  {
    id: 'amrit-2',
    label: '2nd Amrit Snan (Peak)',
    dateStr: '31 Aug 2027',
    iso: '2027-08-31T04:00:00+05:30',
    location: 'Ramkund & Kushavarta Tirth',
    note: 'Shravana Amavasya · Single largest crowd day. Book accommodation by April 2027.',
  },
  {
    id: 'amrit-3n',
    label: '3rd Amrit Snan (Nashik)',
    dateStr: '11 Sep 2027',
    iso: '2027-09-11T04:00:00+05:30',
    location: 'Ramtirth / Ramkund, Nashik',
    note: 'Bhadrapada Shukla Ekadashi · Vaishnava Ani Akhadas procession.',
  },
  {
    id: 'amrit-3t',
    label: '3rd Amrit Snan (Trimbak)',
    dateStr: '12 Sep 2027',
    iso: '2027-09-12T04:00:00+05:30',
    location: 'Kushavarta Tirth, Trimbakeshwar',
    note: 'Bhadrapada Shukla Dwadashi · Shaiva & Naga Sadhu Akhadas.',
  },
  {
    id: 'mela-open',
    label: 'Major Mela Operations',
    dateStr: '15 Jun 2027',
    iso: '2027-06-15T06:00:00+05:30',
    location: 'Sadhugram & Shuttle Grid',
    note: 'Official start of major Mela infrastructure, medical posts & camps.',
  },
];

const QUICK_PROFILES = [
  {
    id: 'first',
    label: 'First-Timer / Family',
    advice:
      'Stay in Panchavati (walkable) or College/Gangapur Rd (lifts & quiet). Aim for 12 Aug Putrada Ekadashi or 05 Sep Rishi Panchami with elders, and dedicate a separate day to Trimbakeshwar.',
  },
  {
    id: 'spectacle',
    label: 'Naga Sadhus & Royal Baths',
    advice:
      'Target 31 Aug 2027 (both towns) or 12 Sep 2027 exclusively in Trimbakeshwar town. Book lodging 6 months prior, arrive 48 hours early, and expect 2–4 km pedestrian barricades.',
  },
  {
    id: 'elders',
    label: 'Senior Citizens (65+)',
    advice:
      'Avoid 02 Aug & 31 Aug peak crushes. Choose a post-monsoon Parvasnan (14 Nov Kartik Purnima or Jan 2028) or stay near Nashik Road / Gangapur Rd with elevator access and hotel cabs.',
  },
];

const ORDER_STEPS: { step: string; title: string; detail: string; target: AppSectionId }[] = [
  {
    step: '01',
    title: 'Lock Bathing Date',
    detail: 'Pick an Amrit Snan or calmer Parvasnan',
    target: 'calendar',
  },
  {
    step: '02',
    title: 'Orient on the Corridor',
    detail: 'Map Ramkund, Kushavarta & Park-and-Ride',
    target: 'atlas',
  },
  {
    step: '03',
    title: 'Book Verified Stay Zone',
    detail: 'Match neighborhood to date & senior access',
    target: 'stay',
  },
  {
    step: '04',
    title: 'Build Plan, Budget & I-Card',
    detail: 'Generate itinerary, monsoon kit & emergency tag',
    target: 'tools',
  },
];

function computeRemaining(targetIso: string) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

interface HeroSectionProps {
  onNavigate: (section: AppSectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [selectedTarget, setSelectedTarget] = useState<MilestoneTarget>(COUNTDOWN_TARGETS[0]);
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(COUNTDOWN_TARGETS[0].iso));
  const [selectedProfile, setSelectedProfile] = useState(QUICK_PROFILES[0].id);

  useEffect(() => {
    setTimeLeft(computeRemaining(selectedTarget.iso));
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining(selectedTarget.iso));
    }, 1000);
    return () => clearInterval(timer);
  }, [selectedTarget]);

  const activeProfile = QUICK_PROFILES.find((p) => p.id === selectedProfile) ?? QUICK_PROFILES[0];

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B84315]/10 border border-[#B84315]/20 text-[11px] font-bold text-[#9A3412] tracking-wide uppercase">
            <span>Once in 12 Years · Simhastha Nashik–Trimbakeshwar</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1917] leading-[1.08] tracking-tight break-words">
            Nashik Kumbh Mela 2027 Field Guide &amp; Planner
          </h1>

          <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
            A <strong className="text-[#1C1917]">Dual Kumbh across two hubs 28 km apart</strong>:
            Vaishnava Akhadas bathe at <strong>Ramtirth (Ramkund)</strong> in Panchavati, while Shaiva
            Akhadas and Naga Sadhus bathe at <strong>Kushavarta Tirth</strong> in Trimbakeshwar. Follow
            the four-step workflow below from date selection to printable emergency prep.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="cta-fly-btn group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B84315] hover:bg-[#9A3412] text-white font-semibold text-sm shadow-[0_10px_24px_-8px_rgba(184,67,21,0.55)] transition-all cursor-pointer"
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
              <Calendar className="w-4 h-4 text-[#14535C]" aria-hidden="true" />
              <span>Snan Dates (2026–2028)</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[#E5DDD0]/70">
            <div className="p-3 rounded-xl glass-panel-soft">
              <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">Parva Span</div>
              <div className="text-sm font-bold text-[#1C1917] mt-0.5 tabular-nums">Oct ’26 – Jul ’28</div>
            </div>
            <div className="p-3 rounded-xl glass-panel-soft">
              <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">3 Amrit Snans</div>
              <div className="text-sm font-bold text-[#9A3412] mt-0.5 tabular-nums">Aug – Sep 2027</div>
            </div>
            <div className="p-3 rounded-xl glass-panel-soft">
              <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">Dual Hubs</div>
              <div className="text-sm font-bold text-[#14535C] mt-0.5 tabular-nums">28–30 km apart</div>
            </div>
            <div className="p-3 rounded-xl glass-panel-soft">
              <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">Ghat Entry</div>
              <div className="text-sm font-bold text-[#1C1917] mt-0.5">100% Free</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="px-5 py-3 bg-white/45 border-b border-white/70 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                <Clock className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
                <span>Live Snan Countdown</span>
              </div>
              <span className="text-[11px] font-semibold text-[#14535C] tabular-nums">
                Parva Active Since 31 Oct 2026
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select countdown date">
                {COUNTDOWN_TARGETS.map((item) => {
                  const active = item.id === selectedTarget.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedTarget(item)}
                      className={`px-2 py-1 text-[11px] font-semibold rounded-md border transition-colors ${
                        active
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white/70 text-[#44403C] border-[#DFD4C3] hover:border-[#B84315]'
                      }`}
                    >
                      {item.dateStr}
                    </button>
                  );
                })}
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                  {selectedTarget.label}
                </h2>
                <div className="text-xs font-medium text-[#14535C] mt-0.5">
                  {selectedTarget.location}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { value: timeLeft.days, unit: 'Days' },
                  { value: timeLeft.hours, unit: 'Hours' },
                  { value: timeLeft.mins, unit: 'Mins' },
                  { value: timeLeft.secs, unit: 'Secs' },
                ].map((cell) => (
                  <div key={cell.unit} className="py-2.5 px-1.5 rounded-xl glass-panel-soft">
                    <div className="text-xl sm:text-2xl font-bold text-[#9A3412] tabular-nums leading-none">
                      {String(cell.value).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-[#57534E] mt-1 font-semibold">
                      {cell.unit}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#57534E] leading-relaxed pt-1 border-t border-[#E5DDD0]/60">
                {selectedTarget.note}
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14535C]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Quick Orientation by Pilgrim Type</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Pilgrim type advisor">
              {QUICK_PROFILES.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  aria-pressed={selectedProfile === prof.id}
                  onClick={() => setSelectedProfile(prof.id)}
                  className={`px-2 py-2 text-[11px] font-semibold rounded-lg border text-center transition-colors ${
                    selectedProfile === prof.id
                      ? 'bg-[#14535C] text-white border-[#14535C]'
                      : 'bg-white/70 text-[#44403C] border-[#DFD4C3] hover:border-[#14535C]'
                  }`}
                >
                  {prof.label}
                </button>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#292524] leading-relaxed glass-panel-soft p-3 rounded-xl">
              {activeProfile.advice}
            </p>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-[#9A3412]">
            Recommended Planning Sequence (Order of Operations)
          </h2>
          <span className="text-xs text-[#57534E]">Click any stage to open it directly</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ORDER_STEPS.map((st) => (
            <button
              key={st.step}
              type="button"
              onClick={() => onNavigate(st.target)}
              className="group glass-panel-soft hover:bg-white/90 rounded-xl p-4 text-left transition-all flex flex-col justify-between gap-2 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1C1917] text-white tabular-nums">
                  Step {st.step}
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#57534E] group-hover:translate-x-0.5 group-hover:text-[#9A3412] transition-all"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-[#1C1917]">{st.title}</div>
                <div className="text-xs text-[#57534E] mt-0.5">{st.detail}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Accordion
          title="Compare the Dual Hubs: Ramkund (Nashik) vs. Kushavarta Tirth (Trimbakeshwar)"
          subtitle="Vaishnava vs. Shaiva Akhada traditions, 3rd Amrit Snan split dates (11 & 12 Sep), and hotel inventory contrast"
          badge="Dual Kumbh Guide"
        >
          <div className="grid md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-xl glass-panel-soft space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                  Site 01 · Panchavati &amp; Tapovan
                </span>
                <Waves className="w-4 h-4 text-[#14535C]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                Ramtirth (Ramkund) &amp; Godavari Ghats
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#44403C]">
                <li>
                  <strong>Tradition:</strong> 3 Vaishnava Ani Akhadas (Digambar, Nirvani, Nirmohi) camping across 377-acre Tapovan Sadhugram.
                </li>
                <li>
                  <strong>Amrit Snans:</strong> 02 Aug, 31 Aug &amp; <strong>11 September 2027</strong>.
                </li>
                <li>
                  <strong>Logistics:</strong> Larger inventory (~180 Panchavati hotels + Gangapur/College Rd), Nashik Rd rail access, and city hospitals.
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl glass-panel-soft space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
                  Site 02 · Brahmagiri (28–30 km West)
                </span>
                <Users className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                Kushavarta Tirth &amp; Trimbakeshwar Jyotirlinga
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#44403C]">
                <li>
                  <strong>Tradition:</strong> 7 Shaiva Akhadas (incl. Juna Naga Sadhus) + 3 Udasin/Nirmal Akhadas.
                </li>
                <li>
                  <strong>Amrit Snans:</strong> 02 Aug, 31 Aug &amp; <strong>12 September 2027</strong>.
                </li>
                <li>
                  <strong>Logistics:</strong> Compact town (~60 hotels) with heavy Aug–Sep rain; separate Jyotirlinga darshan from main Snan days.
                </li>
              </ul>
            </div>
          </div>
        </Accordion>

        <Accordion
          title="Why Every 12 Years (Simhastha) & Official Free-Entry Rule"
          subtitle="Samudra Manthan background, Jupiter in Simha Rashi, and avoiding fake paid VIP bathing pass scams"
        >
          <p className="text-sm text-[#44403C] leading-relaxed">
            Nashik–Trimbakeshwar hosts the Simhastha Kumbh once every 12 years when Jupiter (Brihaspati)
            enters Simha Rashi (Leo) — the previous cycle occurred in 2015–16 and the next arrives in
            2039. Individual entry and holy bathing at both Ramkund and Kushavarta Tirth are{' '}
            <strong>100% free</strong>; the Maharashtra Government sells no paid VIP bathing passes.
          </p>
        </Accordion>
      </div>
    </div>
  );
}
