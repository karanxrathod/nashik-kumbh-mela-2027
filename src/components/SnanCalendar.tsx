import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { SNAN_EVENTS, type SnanCategory } from '../data/kumbhData';
import { Accordion } from './Accordion';
import { CrowdLevelDots } from './VisualGraphics';

export type CalendarFilterTab = 'all' | SnanCategory | 'calm';

interface SnanCalendarProps {
  externalFilter?: CalendarFilterTab;
}

export function SnanCalendar({ externalFilter }: SnanCalendarProps) {
  const [tab, setTab] = useState<CalendarFilterTab>(externalFilter ?? 'all');
  const [siteFilter, setSiteFilter] = useState<'all' | 'nashik' | 'trimbak'>('all');

  useEffect(() => {
    if (externalFilter) setTab(externalFilter);
  }, [externalFilter]);

  const peakWindowIds = new Set([
    'amrit-snan-1',
    'shravan-ekadashi',
    'amrit-snan-2',
    'rishi-panchami',
    'amrit-snan-3-nashik',
    'amrit-snan-3-trimbak',
    'bhadrapada-purnima',
  ]);

  const filtered = SNAN_EVENTS.filter((ev) => {
    const matchesTab =
      tab === 'all'
        ? true
        : tab === 'calm'
        ? ev.crowd === 'moderate' || ev.crowd === 'calm'
        : ev.category === tab;
    const matchesSite =
      siteFilter === 'all' ? true : ev.siteKey === 'both' || ev.siteKey === siteFilter;
    return matchesTab && matchesSite;
  });

  const primaryEvents =
    tab === 'all' ? filtered.filter((ev) => peakWindowIds.has(ev.id)) : filtered;
  const extendedEvents =
    tab === 'all' ? filtered.filter((ev) => !peakWindowIds.has(ev.id)) : [];

  return (
    <div className="space-y-6">
      <div className="glass-hero rounded-3xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Service 01 · Bath Dates
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          When to Visit: Royal Baths vs. Quiet Days
        </h1>
        <p className="text-sm text-[#44403C] max-w-2xl">
          August–September 2027 hosts the biggest holy baths. Pick a quieter family date below if
          you want shorter walks and calmer ghats.
        </p>
      </div>

      {/* Simple Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter dates">
          {[
            { id: 'all', label: 'Main 2027 Dates' },
            { id: 'amrit', label: 'Royal Baths Only' },
            { id: 'calm', label: 'Quiet & Elder-Friendly' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id as CalendarFilterTab)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                tab === item.id
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white/75 text-[#44403C] border-white/85 hover:border-[#B84315]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-1 glass-panel-soft rounded-lg p-1 text-xs"
          role="group"
          aria-label="Filter by town"
        >
          {[
            { id: 'all', label: 'Both Towns' },
            { id: 'nashik', label: 'Nashik' },
            { id: 'trimbak', label: 'Trimbak' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={siteFilter === s.id}
              onClick={() => setSiteFilter(s.id as 'all' | 'nashik' | 'trimbak')}
              className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                siteFilter === s.id ? 'bg-[#14535C] text-white' : 'text-[#57534E]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Minimalist Date Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {primaryEvents.map((ev) => {
          const isAmrit = ev.category === 'amrit';
          return (
            <div
              key={ev.id}
              className={`glass-panel rounded-2xl p-5 space-y-2.5 ${
                isAmrit ? 'ring-1 ring-[#B84315]/25' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-[#9A3412] tabular-nums">
                  {ev.displayDate} · {ev.weekday}
                </span>
                <CrowdLevelDots level={ev.crowd} />
              </div>

              <h2 className="font-serif text-xl font-bold text-[#1C1917]">{ev.title}</h2>
              <div className="text-xs font-semibold text-[#14535C]">{ev.location}</div>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">{ev.elderAdvice}</p>
            </div>
          );
        })}
      </div>

      {extendedEvents.length > 0 && (
        <Accordion
          title={`Other Auspicious Dates (${extendedEvents.length} dates · Oct 2026 – Jul 2028)`}
          subtitle="Flag hoisting, Guru Purnima, Kartik Purnima, Maha Shivratri & winter bath days"
        >
          <div className="divide-y divide-[#E5DDD0]/60">
            {extendedEvents.map((ev) => (
              <div key={ev.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-[#1C1917]">
                    {ev.displayDate} — {ev.title}
                  </div>
                  <div className="text-xs text-[#57534E]">{ev.elderAdvice}</div>
                </div>
                <CrowdLevelDots level={ev.crowd} />
              </div>
            ))}
          </div>
        </Accordion>
      )}

      <div className="glass-panel-soft rounded-xl p-4 flex items-center gap-3 text-xs text-[#44403C]">
        <AlertTriangle className="w-4 h-4 text-[#9A3412] shrink-0" aria-hidden="true" />
        <span>
          Always re-check final timings on{' '}
          <a
            href="https://simhasthamahakumbh.maharashtra.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#14535C]"
          >
            simhasthamahakumbh.maharashtra.gov.in
          </a>{' '}
          1–2 weeks before your trip.
        </span>
      </div>
    </div>
  );
}
