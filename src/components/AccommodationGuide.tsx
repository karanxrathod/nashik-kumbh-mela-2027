import { useEffect, useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { STAY_ZONES, SEVEN_PAYMENT_CHECKS, type StayZone } from '../data/kumbhData';
import { Accordion } from './Accordion';

export type StayTag = 'all' | StayZone['tags'][number];

const PROFILE_FILTERS: { id: StayTag; label: string }[] = [
  { id: 'all', label: 'All 7 Areas' },
  { id: 'elders', label: 'Elders & Lifts' },
  { id: 'family', label: 'Families' },
  { id: 'tent', label: 'Tent Cities' },
  { id: 'shaiva', label: 'Trimbak Town' },
  { id: 'solo', label: 'Budget / Solo' },
];

function distancePercentage(zoneId: string): number {
  switch (zoneId) {
    case 'panchavati-dharamshala':
      return 12;
    case 'panchavati-hotel':
      return 20;
    case 'sadhugram-tent-city':
      return 28;
    case 'gangapur-college-rd':
      return 45;
    case 'nashik-road-area':
      return 55;
    case 'trimbakeshwar-town':
      return 85;
    default:
      return 92;
  }
}

interface AccommodationGuideProps {
  externalFilter?: StayTag;
}

export function AccommodationGuide({ externalFilter }: AccommodationGuideProps) {
  const [profile, setProfile] = useState<StayTag>(externalFilter ?? 'all');

  useEffect(() => {
    if (externalFilter) setProfile(externalFilter);
  }, [externalFilter]);

  const visibleZones =
    profile === 'all' ? STAY_ZONES : STAY_ZONES.filter((z) => z.tags.includes(profile));

  return (
    <div className="space-y-6">
      <div className="glass-hero rounded-3xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Service 03 · Where to Stay
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Compare Areas by Walk Distance &amp; Price
        </h1>
        <p className="text-sm text-[#44403C] max-w-2xl">
          Book 4–6 months ahead before peak prices triple. Filter by who is travelling below.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stay areas">
        {PROFILE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={profile === f.id}
            onClick={() => setProfile(f.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
              profile === f.id
                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                : 'bg-white/75 text-[#44403C] border-white/85 hover:border-[#B84315]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {visibleZones.map((zone, idx) => {
          const caution = zone.accessibilityScore.startsWith('Caution');
          const isOddLast = visibleZones.length % 2 === 1 && idx === visibleZones.length - 1;
          const pct = distancePercentage(zone.id);

          return (
            <div
              key={zone.id}
              className={`glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-4 ${
                isOddLast ? 'md:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#14535C]">
                      {zone.tierType}
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-[#1C1917] mt-0.5">
                      {zone.name}
                    </h2>
                  </div>
                </div>

                {/* Visual Distance Bar + Peak Price */}
                <div className="glass-panel-soft rounded-xl p-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#57534E]">Distance to Ramkund</span>
                    <span className="font-bold text-[#1C1917] tabular-nums">
                      {zone.distanceToRamkund}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#E5DDD0] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#14535C]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[#57534E]">Peak Nightly Tariff</span>
                    <span className="font-bold text-[#9A3412] tabular-nums">{zone.peakTariffINR}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-semibold ${
                      caution
                        ? 'bg-amber-50/90 text-amber-900 border-amber-300'
                        : 'bg-emerald-50/90 text-emerald-900 border-emerald-200'
                    }`}
                  >
                    {caution ? (
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {zone.accessibilityScore}
                  </span>
                  <span className="text-[#57534E]">Book by: {zone.bookBy}</span>
                </div>
              </div>

              <div className="text-xs text-[#44403C] pt-2 border-t border-[#E5DDD0]/60">
                <strong className="text-[#14535C]">Best for:</strong> {zone.bestFor.join(' · ')}
              </div>
            </div>
          );
        })}
      </div>

      <Accordion
        title="7 Checks Before Paying Any Hotel or Tent Deposit"
        subtitle="Protect against fake listings, stairs for elders, and hidden road closures"
        badge="Anti-Scam"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {SEVEN_PAYMENT_CHECKS.map((chk) => (
            <div key={chk.title} className="p-3.5 rounded-xl glass-panel-soft space-y-1">
              <div className="text-xs font-bold text-[#1C1917] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#14535C] shrink-0" aria-hidden="true" />
                <span>{chk.title}</span>
              </div>
              <p className="text-xs text-[#44403C] leading-relaxed">{chk.detail}</p>
            </div>
          ))}
        </div>
      </Accordion>
    </div>
  );
}
