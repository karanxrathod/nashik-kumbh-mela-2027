import { useEffect, useState } from 'react';
import { Info, AlertTriangle } from 'lucide-react';
import { SNAN_EVENTS, type CrowdLevel, type SnanCategory } from '../data/kumbhData';
import { Accordion } from './Accordion';

export type CalendarFilterTab = 'all' | SnanCategory | 'calm';

const CROWD_BADGE: Record<CrowdLevel, { label: string; classes: string }> = {
  extreme: { label: 'Extreme Crowd · NVZ Active', classes: 'bg-[#B84315]/12 text-[#8E2F0A] border-[#B84315]/30' },
  high: { label: 'High Footfall', classes: 'bg-[#A17523]/12 text-[#785310] border-[#A17523]/30' },
  moderate: { label: 'Moderate · Manageable', classes: 'bg-[#14535C]/10 text-[#14535C] border-[#14535C]/25' },
  calm: { label: 'Calm · Senior Friendly', classes: 'bg-emerald-800/10 text-emerald-900 border-emerald-800/25' },
};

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
    'nagar-pradakshina',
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
      <div className="glass-panel rounded-2xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Step 02 · Lock Your Sacred Dates
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Amrit Snan &amp; Parvasnan Calendar (2026–2028)
        </h1>
        <p className="text-sm text-[#44403C] max-w-3xl">
          Maharashtra formally adopted <strong>Amrit Snan</strong> (replacing Shahi Snan). Choose
          between the peak Jul–Sep 2027 royal baths below or quieter Ekadashi/Purnima Parvasnans.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass-panel rounded-xl p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">
            Peak Spectacle · All Akhadas
          </div>
          <h2 className="font-serif text-xl font-bold text-[#1C1917] mt-1">
            31 Aug 2027 (Shravan Amavasya)
          </h2>
          <p className="text-xs sm:text-sm text-[#44403C] mt-2">
            Largest congregation of the Simhastha. Book stay by April 2027 and arrive 48 hours early.
          </p>
        </div>

        <div className="glass-panel rounded-xl p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#14535C]">
            Naga Sadhu Processions
          </div>
          <h2 className="font-serif text-xl font-bold text-[#1C1917] mt-1">
            12 Sep 2027 (Kushavarta, Trimbak)
          </h2>
          <p className="text-xs sm:text-sm text-[#44403C] mt-2">
            Shaiva Akhadas bathe exclusively in Trimbakeshwar a day after Nashik’s 11 Sep bath.
          </p>
        </div>

        <div className="glass-panel rounded-xl p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Elders, Families &amp; Pujas
          </div>
          <h2 className="font-serif text-xl font-bold text-[#1C1917] mt-1">
            Parvasnans (Aug–Nov ’27)
          </h2>
          <p className="text-xs sm:text-sm text-[#44403C] mt-2">
            <strong>12 Aug</strong>, <strong>05 Sep (Rishi Panchami)</strong>, <strong>15 Sep</strong>, or{' '}
            <strong>14 Nov</strong> offer calm ghats with full sacred merit.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter calendar dates">
          {[
            { id: 'all', label: 'Core Jul–Sep ’27 + Extended' },
            { id: 'amrit', label: 'Amrit Snans Only' },
            { id: 'parvasnan', label: 'Parvasnans & Festivals' },
            { id: 'calm', label: 'Senior Friendly' },
            { id: 'ceremonial', label: 'Ceremonial' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id as CalendarFilterTab)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                tab === item.id
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white/75 text-[#44403C] border-[#DFD4C3] hover:border-[#B84315]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-1 glass-panel-soft rounded-lg p-1 text-xs"
          role="group"
          aria-label="Filter by hub"
        >
          {[
            { id: 'all', label: 'Both Hubs' },
            { id: 'nashik', label: 'Ramkund' },
            { id: 'trimbak', label: 'Kushavarta' },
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

      <div className="glass-panel rounded-2xl divide-y divide-[#E5DDD0]/60 overflow-hidden">
        {primaryEvents.map((ev) => {
          const crowd = CROWD_BADGE[ev.crowd];
          const isAmrit = ev.category === 'amrit';
          return (
            <div
              key={ev.id}
              className={`p-5 grid lg:grid-cols-12 gap-4 items-start ${
                isAmrit ? 'bg-white/45' : ''
              }`}
            >
              <div className="lg:col-span-3 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-lg font-bold tabular-nums ${
                      isAmrit ? 'text-[#9A3412]' : 'text-[#1C1917]'
                    }`}
                  >
                    {ev.displayDate}
                  </span>
                  <span className="text-xs text-[#57534E]">{ev.weekday}</span>
                </div>
                <div className="text-xs font-medium text-[#57534E] mt-0.5">{ev.tithi}</div>
                <span
                  className={`inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded border ${crowd.classes}`}
                >
                  {crowd.label}
                </span>
              </div>

              <div className="lg:col-span-5 min-w-0 space-y-1">
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">{ev.title}</h3>
                <div className="text-xs font-semibold text-[#14535C]">{ev.location}</div>
                <p className="text-sm text-[#44403C] leading-relaxed pt-1">{ev.summary}</p>
              </div>

              <div className="lg:col-span-4 min-w-0 glass-panel-soft rounded-xl p-3.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#57534E]">
                  Tradition &amp; Elder Note
                </div>
                <div className="text-xs font-semibold text-[#1C1917]">{ev.tradition}</div>
                <div className="text-xs text-[#44403C] flex items-start gap-1.5 pt-0.5">
                  <Info className="w-3.5 h-3.5 text-[#14535C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ev.elderAdvice}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {extendedEvents.length > 0 && (
        <Accordion
          title={`Extended Ceremonial & Off-Peak Dates (${extendedEvents.length} Milestones · Oct 2026 – Jul 2028)`}
          subtitle="Includes Dhwajarohan, Guru Purnima, Kartik Purnima, Mouni Amavasya, Maha Shivratri & Flag Lowering"
          badge="Quiet Windows"
        >
          <div className="divide-y divide-[#E5DDD0]/60">
            {extendedEvents.map((ev) => {
              const crowd = CROWD_BADGE[ev.crowd];
              return (
                <div key={ev.id} className="py-3.5 grid md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-3">
                    <div className="font-bold text-sm text-[#1C1917] tabular-nums">{ev.displayDate}</div>
                    <div className="text-[11px] text-[#57534E]">{ev.tithi}</div>
                    <span className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded border ${crowd.classes}`}>
                      {crowd.label}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <div className="font-semibold text-sm text-[#1C1917]">{ev.title}</div>
                    <div className="text-xs text-[#14535C]">{ev.location}</div>
                    <p className="text-xs text-[#44403C] mt-1">{ev.summary}</p>
                  </div>
                  <div className="md:col-span-4 text-xs text-[#57534E]">
                    <strong>Note:</strong> {ev.elderAdvice}
                  </div>
                </div>
              );
            })}
          </div>
        </Accordion>
      )}

      <div className="glass-panel-soft rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#44403C]">
        <AlertTriangle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Verification Reminder:</strong> Confirm final Tithi bathing muhurats on{' '}
          <a
            href="https://simhasthamahakumbh.maharashtra.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#14535C]"
          >
            simhasthamahakumbh.maharashtra.gov.in
          </a>{' '}
          7–14 days before departure.
        </p>
      </div>
    </div>
  );
}
