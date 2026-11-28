import { useEffect, useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, BedDouble } from 'lucide-react';
import { STAY_ZONES, SEVEN_PAYMENT_CHECKS, type StayZone } from '../data/kumbhData';
import { Accordion } from './Accordion';

export type StayTag = 'all' | StayZone['tags'][number];

const PROFILE_FILTERS: { id: StayTag; label: string }[] = [
  { id: 'all', label: 'All 7 Stay Zones' },
  { id: 'elders', label: 'Elders & Mobility' },
  { id: 'family', label: 'Families & First-Timers' },
  { id: 'tent', label: 'Tent Cities (Sadhugram)' },
  { id: 'shaiva', label: '12 Sep Trimbak Shaiva' },
  { id: 'joint', label: 'Joint Families (10+)' },
  { id: 'solo', label: 'Solo & Budget' },
];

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
      <div className="glass-panel rounded-2xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Step 04 · Match Stay Zone to Bathing Date
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Neighborhoods, Tariffs &amp; Verification
        </h1>
        <p className="text-sm text-[#44403C] max-w-3xl">
          Room tariffs surge 3–5× during Amrit Snan weeks. Select your traveler profile to compare
          distance to Ramkund/Trimbak, elevator accessibility, and realistic 2027 prices.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stay zones by traveler type">
        {PROFILE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={profile === f.id}
            onClick={() => setProfile(f.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
              profile === f.id
                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                : 'bg-white/75 text-[#44403C] border-[#DFD4C3] hover:border-[#B84315]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {visibleZones.map((zone, idx) => {
          const caution = zone.accessibilityScore.startsWith('Caution');
          const isOddLast = visibleZones.length % 2 === 1 && idx === visibleZones.length - 1;
          return (
            <div
              key={zone.id}
              className={`glass-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
                isOddLast ? 'md:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#14535C]">
                      {zone.tierType}
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-[#1C1917] mt-0.5">
                      {zone.name}
                    </h2>
                  </div>
                  <BedDouble className="w-5 h-5 text-[#9A3412] shrink-0 mt-1" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-2.5 glass-panel-soft p-3 rounded-xl text-xs">
                  <div>
                    <div className="text-[#57534E]">To Ramkund</div>
                    <div className="font-semibold text-[#1C1917] tabular-nums">{zone.distanceToRamkund}</div>
                  </div>
                  <div>
                    <div className="text-[#57534E]">To Trimbakeshwar</div>
                    <div className="font-semibold text-[#1C1917] tabular-nums">{zone.distanceToTrimbak}</div>
                  </div>
                  <div>
                    <div className="text-[#57534E]">Amrit Snan Peak Tariff</div>
                    <div className="font-bold text-[#9A3412] tabular-nums">{zone.peakTariffINR}</div>
                  </div>
                  <div>
                    <div className="text-[#57534E]">Off-Peak / Parvasnan</div>
                    <div className="font-semibold text-[#14535C] tabular-nums">{zone.offPeakTariffINR}</div>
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
                  <span className="font-medium text-[#57534E]">Book by: {zone.bookBy}</span>
                </div>

                <ul className="space-y-1.5 text-sm text-[#292524]">
                  {zone.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[#9A3412] font-bold">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E5DDD0]/60 text-xs space-y-1">
                <div className="text-[#14535C] font-semibold">Best for: {zone.bestFor.join(' · ')}</div>
                <div className="text-[#57534E]">
                  <strong>Avoid if:</strong> {zone.avoidIf}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        <Accordion
          title="Booking Surge Timeline (6 Months → 4 Months → Walk-In Cliff)"
          subtitle="When each tier fills up and when NTKMA & private tent city booking windows open"
          badge="Timing Rules"
        >
          <div className="grid sm:grid-cols-3 gap-4 pt-1">
            <div className="p-3.5 rounded-xl glass-panel-soft border-l-2 border-l-[#14535C]">
              <div className="text-xs font-bold uppercase text-[#14535C]">6+ Months Out (Feb–Mar ’27)</div>
              <div className="text-sm font-semibold text-[#1C1917] mt-1">Trimbakeshwar &amp; Dharamshalas</div>
              <p className="text-xs text-[#57534E] mt-1">
                Trimbak only holds ~60 formal hotels. Lock rooms for 12 Sep Shaiva Snan first.
              </p>
            </div>
            <div className="p-3.5 rounded-xl glass-panel-soft border-l-2 border-l-[#B84315]">
              <div className="text-xs font-bold uppercase text-[#9A3412]">4 Months Out (Before Apr ’27)</div>
              <div className="text-sm font-semibold text-[#1C1917] mt-1">Ramkund Hotels &amp; Tent Cities</div>
              <p className="text-xs text-[#57534E] mt-1">
                Walkable hotels sell out for 02 &amp; 31 Aug; official Sadhugram tents open ~90 days prior.
              </p>
            </div>
            <div className="p-3.5 rounded-xl glass-panel-soft border-l-2 border-l-[#A17523]">
              <div className="text-xs font-bold uppercase text-[#785310]">Walk-In Cliff</div>
              <div className="text-sm font-semibold text-[#1C1917] mt-1">Zero Walk-Ins on Snan Weeks</div>
              <p className="text-xs text-[#57534E] mt-1">
                Pivot to Nashik Road, Gangapur Rd, Igatpuri, or Shirdi (90 km) or pick a Parvasnan.
              </p>
            </div>
          </div>
        </Accordion>

        <Accordion
          title="7 Verification Checks Before Paying Any Deposit (Anti-Scam Checklist)"
          subtitle="Protect against fake WhatsApp tent brokers, hidden No-Vehicle Zones & unverified flood-risk tents"
          badge="7 Checks"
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
    </div>
  );
}
