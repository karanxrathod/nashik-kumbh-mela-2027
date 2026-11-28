import { useEffect, useState } from 'react';
import {
  Calculator,
  CalendarCheck,
  Navigation,
  CheckSquare,
  IdCard,
  Copy,
  Check,
  Printer,
  RotateCcw,
  Download,
} from 'lucide-react';
import {
  ORIGIN_PROFILES,
  ITINERARY_TEMPLATES,
  REACH_ROUTES,
  PACKING_ITEMS,
} from '../data/planningData';
import { Accordion } from './Accordion';
import {
  calculateTripBudget,
  formatCurrency,
  STAY_RATES,
  type CurrencyCode,
  type StayTierId,
} from '../utils/budget';
import {
  escapeXml,
  safeStorageGet,
  safeStorageSet,
  sanitizeCardField,
} from '../utils/security';

export type ToolTab = 'budget' | 'itinerary' | 'reach' | 'packing' | 'icard';

const PACKING_IDS = new Set(PACKING_ITEMS.map((item) => item.id));
const PACKING_STORAGE_KEY = 'kumbh27_packing_checked';

function isValidPackingIdArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((entry) => typeof entry === 'string' && PACKING_IDS.has(entry))
  );
}

interface PlanningToolkitProps {
  externalTab?: ToolTab;
}

export function PlanningToolkit({ externalTab }: PlanningToolkitProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>(externalTab ?? 'budget');

  useEffect(() => {
    if (externalTab) setActiveTab(externalTab);
  }, [externalTab]);

  // 1. Budget Estimator state
  const [originId, setOriginId] = useState(ORIGIN_PROFILES[0].id);
  const [travelers, setTravelers] = useState(3);
  const [nights, setNights] = useState(3);
  const [stayTier, setStayTier] = useState<StayTierId>('midrange');
  const [travelMode, setTravelMode] = useState<'train' | 'flight' | 'road'>('train');
  const [isPeakAmrit, setIsPeakAmrit] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // 2. Itinerary Builder state
  const [templateId, setTemplateId] = useState(ITINERARY_TEMPLATES[1].id);
  const [includeElderBuffers, setIncludeElderBuffers] = useState(true);
  const [includePujaMorning, setIncludePujaMorning] = useState(false);
  const [copiedPlan, setCopiedPlan] = useState(false);

  // 3. Reach & Park-and-Ride state
  const [reachId, setReachId] = useState(REACH_ROUTES[0].id);

  // 4. Packing List state (validated localStorage)
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    safeStorageGet<string[]>(PACKING_STORAGE_KEY, isValidPackingIdArray, [])
  );
  const [packCategory, setPackCategory] = useState<string>('All');

  useEffect(() => {
    safeStorageSet(PACKING_STORAGE_KEY, checkedIds);
  }, [checkedIds]);

  // 5. Digital Safety I-Card state
  const [cardName, setCardName] = useState('Ramesh Kulkarni');
  const [cardAge, setCardAge] = useState('68');
  const [cardBlood, setCardBlood] = useState('B+');
  const [cardPhone, setCardPhone] = useState('+91 98XXX XXXXX');
  const [cardStay, setCardStay] = useState('Hotel Panchavati · Gangapur Rd Shuttle');
  const [cardMeeting, setCardMeeting] = useState('Kalaram Mandir East Gate Pillar #2');
  const [cardMedical, setCardMedical] = useState('BP meds in pocket · Vegetarian');

  const origin = ORIGIN_PROFILES.find((o) => o.id === originId) ?? ORIGIN_PROFILES[0];
  const budget = calculateTripBudget({
    originId,
    travelers,
    nights,
    stayTier,
    travelMode,
    isPeakAmrit,
  });

  const selectedTemplate =
    ITINERARY_TEMPLATES.find((t) => t.id === templateId) ?? ITINERARY_TEMPLATES[0];

  function copyItineraryText() {
    const lines: string[] = [
      `NASHIK KUMBH MELA 2027 ITINERARY: ${selectedTemplate.name}`,
      `Ideal For: ${selectedTemplate.idealFor}`,
      '',
      ...selectedTemplate.days.flatMap((d) => [
        `${d.day}: ${d.title}`,
        `- Morning: ${d.morning}`,
        `- Afternoon: ${d.afternoon}`,
        `- Evening: ${d.evening}`,
        `- Buffer Note: ${d.bufferNote}${
          includeElderBuffers ? ' [Senior buffer: avoid 2–4 PM sun/queues; verify hotel lift]' : ''
        }`,
        '',
      ]),
    ];
    if (includePujaMorning) {
      lines.push(
        'ADD-ON: Reserve an extra morning at Trimbakeshwar with a verified Tamrapatradhari Purohit for Tripindi Shraddha / Rudrabhishek on a non-Snan day.'
      );
    }
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopiedPlan(true);
      setTimeout(() => setCopiedPlan(false), 2000);
    });
  }

  function togglePackItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function downloadSvgCard() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="380" viewBox="0 0 640 380">
  <rect width="640" height="380" rx="16" fill="#FAF7F2" stroke="#1C1917" stroke-width="3"/>
  <rect width="640" height="68" rx="14" fill="#14535C"/>
  <text x="28" y="34" fill="#FAF7F2" font-family="Georgia, serif" font-size="22" font-weight="bold">NASHIK KUMBH 2027 · PILGRIM I-CARD</text>
  <text x="28" y="54" fill="#F2C57C" font-family="Arial, sans-serif" font-size="12" font-weight="bold">EMERGENCY HELPLINE: 112 · ENTRY &amp; BATHING ARE FREE</text>
  <text x="28" y="108" fill="#57534E" font-family="Arial, sans-serif" font-size="11" font-weight="bold">PILGRIM NAME &amp; AGE</text>
  <text x="28" y="132" fill="#1C1917" font-family="Georgia, serif" font-size="24" font-weight="bold">${escapeXml(cardName, 45)} (${escapeXml(cardAge, 6)} yrs)</text>
  <text x="480" y="108" fill="#57534E" font-family="Arial, sans-serif" font-size="11" font-weight="bold">BLOOD GROUP</text>
  <text x="480" y="132" fill="#B84315" font-family="Arial, sans-serif" font-size="22" font-weight="bold">${escapeXml(cardBlood, 8)}</text>
  <line x1="28" y1="152" x2="612" y2="152" stroke="#DFD4C3" stroke-width="1.5"/>
  <text x="28" y="182" fill="#57534E" font-family="Arial, sans-serif" font-size="11" font-weight="bold">FAMILY / EMERGENCY CONTACT</text>
  <text x="28" y="204" fill="#1C1917" font-family="Arial, sans-serif" font-size="18" font-weight="bold">${escapeXml(cardPhone, 28)}</text>
  <text x="28" y="240" fill="#57534E" font-family="Arial, sans-serif" font-size="11" font-weight="bold">FIXED FAMILY MEETING POINT</text>
  <text x="28" y="262" fill="#B84315" font-family="Arial, sans-serif" font-size="17" font-weight="bold">${escapeXml(cardMeeting, 70)}</text>
  <text x="28" y="298" fill="#57534E" font-family="Arial, sans-serif" font-size="11" font-weight="bold">STAY BASE</text>
  <text x="28" y="318" fill="#1C1917" font-family="Arial, sans-serif" font-size="14">${escapeXml(cardStay, 70)}</text>
  <text x="28" y="352" fill="#14535C" font-family="Arial, sans-serif" font-size="12" font-weight="bold">MEDICAL / NOTES: ${escapeXml(cardMedical, 75)}</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeSlug = sanitizeCardField(cardName, 30)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    a.download = `kumbh-2027-icard-${safeSlug || 'pilgrim'}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const activeReach = REACH_ROUTES.find((r) => r.id === reachId) ?? REACH_ROUTES[0];
  const filteredPack =
    packCategory === 'All'
      ? PACKING_ITEMS
      : PACKING_ITEMS.filter((item) => item.category === packCategory);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-2xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Step 05 · Execute Budget, Route &amp; Readiness
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Pilgrim Planning Studio
        </h1>
        <p className="text-sm text-[#44403C] max-w-3xl">
          Calculate realistic group budgets, export a 2N–5N itinerary, verify Park-and-Ride shuttle
          legs, pack for monsoon ghats, and create a printable pocket I-Card.
        </p>
      </div>

      {/* WAI-ARIA Tablist */}
      <div
        className="flex flex-wrap gap-2 no-print"
        role="tablist"
        aria-label="Planning Studio Tools"
      >
        {[
          { id: 'budget', label: 'Budget Estimator', icon: Calculator },
          { id: 'itinerary', label: 'Itinerary Builder', icon: CalendarCheck },
          { id: 'reach', label: 'Reach & Park-and-Ride', icon: Navigation },
          {
            id: 'packing',
            label: `Monsoon Checklist (${checkedIds.length}/${PACKING_ITEMS.length})`,
            icon: CheckSquare,
          },
          { id: 'icard', label: 'Safety I-Card Generator', icon: IdCard },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActiveTab(t.id as ToolTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                active
                  ? 'bg-[#B84315] text-white border-[#B84315] shadow-sm'
                  : 'bg-white/75 text-[#44403C] border-[#DFD4C3] hover:border-[#B84315]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. BUDGET ESTIMATOR */}
      {activeTab === 'budget' && (
        <div
          id="panel-budget"
          role="tabpanel"
          aria-labelledby="tab-budget"
          className="grid lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 min-w-0 glass-panel rounded-2xl p-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="budget-origin"
                  className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Origin City
                </label>
                <select
                  id="budget-origin"
                  value={originId}
                  onChange={(e) => setOriginId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85 text-sm font-medium text-[#1C1917]"
                >
                  {ORIGIN_PROFILES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.city} (~{o.distanceKm} km)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Travel Mode
                </span>
                <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Travel mode">
                  {(['train', 'flight', 'road'] as const).map((mode) => {
                    const disabled = mode === 'flight' && origin.flightCostPerHead === 0;
                    return (
                      <button
                        key={mode}
                        type="button"
                        disabled={disabled}
                        aria-pressed={budget.effectiveMode === mode}
                        onClick={() => setTravelMode(mode)}
                        className={`py-2 text-xs font-semibold rounded-lg border capitalize ${
                          disabled
                            ? 'opacity-40 cursor-not-allowed bg-[#F3EDE2]/70 border-[#E5DDD0]'
                            : budget.effectiveMode === mode
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-white/75 text-[#44403C] border-[#D6CBBA]'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="budget-travelers"
                  className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Travellers: <span className="text-[#9A3412]">{travelers}</span> ({budget.roomsNeeded}{' '}
                  room{budget.roomsNeeded > 1 ? 's' : ''})
                </label>
                <input
                  id="budget-travelers"
                  type="range"
                  min={1}
                  max={12}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full accent-[#B84315]"
                />
              </div>

              <div>
                <label
                  htmlFor="budget-nights"
                  className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Duration:{' '}
                  <span className="text-[#9A3412]">
                    {nights} Nights / {nights + 1} Days
                  </span>
                </label>
                <input
                  id="budget-nights"
                  type="range"
                  min={1}
                  max={7}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full accent-[#B84315]"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5">
                Stay Tier
              </span>
              <div className="grid sm:grid-cols-2 gap-2" role="group" aria-label="Stay tier">
                {(Object.keys(STAY_RATES) as StayTierId[]).map((tid) => (
                  <button
                    key={tid}
                    type="button"
                    aria-pressed={stayTier === tid}
                    onClick={() => setStayTier(tid)}
                    className={`text-left p-3 rounded-xl border text-xs transition-colors ${
                      stayTier === tid
                        ? 'border-[#B84315] bg-white/95 text-[#1C1917] shadow-2xs'
                        : 'border-white/75 bg-white/60 text-[#44403C]'
                    }`}
                  >
                    <div className="font-bold">{STAY_RATES[tid].label}</div>
                    <div className="text-[#57534E] mt-0.5 tabular-nums">
                      {formatCurrency(
                        isPeakAmrit ? STAY_RATES[tid].peak : STAY_RATES[tid].offPeak,
                        currency
                      )}{' '}
                      / room / night
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5DDD0]/60">
              <label
                htmlFor="budget-peak-surge"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] cursor-pointer"
              >
                <input
                  id="budget-peak-surge"
                  type="checkbox"
                  checked={isPeakAmrit}
                  onChange={(e) => setIsPeakAmrit(e.target.checked)}
                  className="w-4 h-4 accent-[#B84315]"
                />
                <span>Include Peak Amrit Snan Surge (02 Aug, 31 Aug, 11–12 Sep)</span>
              </label>

              <div
                className="inline-flex items-center gap-1 glass-panel-soft p-1 rounded-lg"
                role="group"
                aria-label="Display currency"
              >
                {(['INR', 'USD', 'GBP', 'EUR'] as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={currency === c}
                    onClick={() => setCurrency(c)}
                    className={`px-2 py-1 text-xs font-bold rounded ${
                      currency === c ? 'bg-[#14535C] text-white' : 'text-[#44403C]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-5 min-w-0 glass-panel rounded-2xl p-6 space-y-4"
            aria-live="polite"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
              Estimated Total Group Budget
            </h2>
            <div className="font-sans text-4xl font-bold tracking-tight text-[#1C1917] tabular-nums">
              {formatCurrency(budget.totalBudget, currency)}
            </div>
            <div className="text-xs text-[#57534E] tabular-nums">
              Approx. <strong>{formatCurrency(budget.perPerson, currency)}</strong> per person ·{' '}
              {nights}N/{nights + 1}D ({isPeakAmrit ? 'Peak Amrit Snan' : 'Parvasnan'})
            </div>

            <div className="divide-y divide-[#E5DDD0]/60 text-sm pt-2 border-t border-[#E5DDD0]/60">
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">
                  Accommodation ({budget.roomsNeeded} rm × {nights}N)
                </span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(budget.stayCost, currency)}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Round-Trip Travel ({budget.effectiveMode})</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(budget.travelCost, currency)}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Meals, Prasad &amp; Bottled Water</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(budget.foodCost, currency)}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Local Shuttles, Autos &amp; Trimbak Run</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(budget.localShuttleCost, currency)}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl glass-panel-soft text-xs text-[#44403C]">
              <strong>Route Tip ({origin.city}):</strong> {origin.travelTip}
            </div>
          </div>
        </div>
      )}

      {/* 2. ITINERARY BUILDER */}
      {activeTab === 'itinerary' && (
        <div
          id="panel-itinerary"
          role="tabpanel"
          aria-labelledby="tab-itinerary"
          className="space-y-5"
        >
          <div className="glass-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Itinerary template">
              {ITINERARY_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={templateId === tpl.id}
                  onClick={() => setTemplateId(tpl.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    templateId === tpl.id
                      ? 'bg-[#14535C] text-white border-[#14535C]'
                      : 'bg-white/75 text-[#44403C] border-[#D6CBBA]'
                  }`}
                >
                  {tpl.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label
                htmlFor="itin-elder-buffers"
                className="inline-flex items-center gap-1.5 cursor-pointer font-medium"
              >
                <input
                  id="itin-elder-buffers"
                  type="checkbox"
                  checked={includeElderBuffers}
                  onChange={(e) => setIncludeElderBuffers(e.target.checked)}
                  className="accent-[#B84315]"
                />
                Senior Rest Buffers
              </label>
              <label
                htmlFor="itin-puja-morning"
                className="inline-flex items-center gap-1.5 cursor-pointer font-medium"
              >
                <input
                  id="itin-puja-morning"
                  type="checkbox"
                  checked={includePujaMorning}
                  onChange={(e) => setIncludePujaMorning(e.target.checked)}
                  className="accent-[#B84315]"
                />
                Trimbak Puja Morning
              </label>
              <button
                type="button"
                onClick={copyItineraryText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917] text-white font-semibold"
              >
                {copiedPlan ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {copiedPlan ? 'Copied' : 'Copy Plan'}
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="border-b border-[#E5DDD0]/60 pb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                {selectedTemplate.duration}
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1917] mt-0.5">
                {selectedTemplate.name}
              </h2>
              <p className="text-sm text-[#44403C] mt-1">{selectedTemplate.idealFor}</p>
            </div>

            <div className="space-y-2.5">
              {selectedTemplate.days.map((d, idx) => (
                <Accordion
                  key={d.day}
                  title={`${d.day} — ${d.title}`}
                  subtitle={d.morning}
                  defaultOpen={idx === 0}
                >
                  <div className="grid md:grid-cols-3 gap-3 text-xs sm:text-sm text-[#292524] pt-1">
                    <div className="p-3 rounded-xl glass-panel-soft">
                      <strong className="text-[#14535C] block uppercase text-[10px] tracking-wider mb-1">
                        Morning
                      </strong>
                      {d.morning}
                    </div>
                    <div className="p-3 rounded-xl glass-panel-soft">
                      <strong className="text-[#14535C] block uppercase text-[10px] tracking-wider mb-1">
                        Afternoon
                      </strong>
                      {d.afternoon}
                    </div>
                    <div className="p-3 rounded-xl glass-panel-soft">
                      <strong className="text-[#14535C] block uppercase text-[10px] tracking-wider mb-1">
                        Evening
                      </strong>
                      {d.evening}
                    </div>
                  </div>
                  <div className="text-xs text-[#9A3412] pt-1">
                    <strong>Logistics Buffer:</strong> {d.bufferNote}
                    {includeElderBuffers &&
                      ' · Senior Tip: Avoid midday sun/queues (12–3 PM) & verify hotel lift.'}
                  </div>
                </Accordion>
              ))}
            </div>

            {includePujaMorning && (
              <div className="p-4 rounded-xl glass-panel-soft border-l-2 border-l-[#B84315] text-sm text-[#292524]">
                <strong className="text-[#9A3412]">Trimbakeshwar Puja Add-On:</strong> Schedule Narayan
                Nagbali (3 days) or Tripindi Shraddha / Kaal Sarp Shanti (2–3 hrs) on a non-Amrit Snan
                morning through a hereditary Tamrapatradhari Purohit at Kushavarta Chowk.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. REACH & PARK-AND-RIDE */}
      {activeTab === 'reach' && (
        <div
          id="panel-reach"
          role="tabpanel"
          aria-labelledby="tab-reach"
          className="space-y-5"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Arrival transport mode">
            {REACH_ROUTES.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={reachId === r.id}
                onClick={() => setReachId(r.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  reachId === r.id
                    ? 'bg-[#14535C] text-white border-[#14535C]'
                    : 'bg-white/75 text-[#44403C] border-[#D6CBBA]'
                }`}
              >
                {r.mode}
              </button>
            ))}
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DDD0]/60 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                  {activeReach.mode}
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1C1917] mt-0.5">
                  {activeReach.hubName}
                </h2>
              </div>
              <div className="text-right text-xs text-[#57534E] tabular-nums">
                <div>
                  Ramkund: <strong>{activeReach.distanceToRamkund}</strong>
                </div>
                <div>
                  Trimbakeshwar: <strong>{activeReach.distanceToTrimbak}</strong>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl glass-panel-soft space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
                  Onward Transit &amp; Snan-Day Rules
                </div>
                <p className="text-[#292524] leading-relaxed">{activeReach.snanDayPlan}</p>
                <p className="text-xs text-[#57534E] pt-1">Normal Transit: {activeReach.normalTime}</p>
              </div>
              <div className="p-4 rounded-xl glass-panel-soft space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                  Outer Park-and-Ride / Satellite Terminals
                </div>
                <p className="text-[#292524] leading-relaxed">{activeReach.outerParkingHint}</p>
                <p className="text-xs text-[#14535C] pt-1 font-medium">{activeReach.localConnect}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. MONSOON PACKING CHECKLIST */}
      {activeTab === 'packing' && (
        <div
          id="panel-packing"
          role="tabpanel"
          aria-labelledby="tab-packing"
          className="glass-panel rounded-2xl p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Packing category filter">
              {[
                'All',
                'Monsoon & Footwear',
                'Documents & Safety',
                'Elders & Medical',
                'Snan & Temple Etiquette',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={packCategory === cat}
                  onClick={() => setPackCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${
                    packCategory === cat
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white/75 text-[#44403C] border-[#D6CBBA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#9A3412]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset List
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {filteredPack.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  htmlFor={`pack-${item.id}`}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checked
                      ? 'bg-emerald-50/75 border-emerald-300'
                      : 'glass-panel-soft hover:border-[#B84315]'
                  }`}
                >
                  <input
                    id={`pack-${item.id}`}
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePackItem(item.id)}
                    className="mt-1 w-4 h-4 accent-[#14535C]"
                  />
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        checked ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
                      }`}
                    >
                      {item.text}
                    </div>
                    <div className="text-xs text-[#57534E] mt-0.5">{item.why}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. DIGITAL PILGRIM SAFETY I-CARD GENERATOR */}
      {activeTab === 'icard' && (
        <div
          id="panel-icard"
          role="tabpanel"
          aria-labelledby="tab-icard"
          className="grid lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-6 min-w-0 glass-panel rounded-2xl p-6 space-y-4 no-print">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
              Family &amp; Elder Emergency Tag (Runs 100% Locally)
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label htmlFor="icard-name" className="block text-xs font-semibold text-[#57534E] mb-1">
                  Pilgrim Name
                </label>
                <input
                  id="icard-name"
                  type="text"
                  maxLength={45}
                  value={cardName}
                  onChange={(e) => setCardName(sanitizeCardField(e.target.value, 45))}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="icard-age" className="block text-xs font-semibold text-[#57534E] mb-1">
                    Age
                  </label>
                  <input
                    id="icard-age"
                    type="text"
                    maxLength={6}
                    value={cardAge}
                    onChange={(e) => setCardAge(sanitizeCardField(e.target.value, 6))}
                    className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                  />
                </div>
                <div>
                  <label htmlFor="icard-blood" className="block text-xs font-semibold text-[#57534E] mb-1">
                    Blood
                  </label>
                  <input
                    id="icard-blood"
                    type="text"
                    maxLength={8}
                    value={cardBlood}
                    onChange={(e) => setCardBlood(sanitizeCardField(e.target.value, 8))}
                    className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="icard-phone" className="block text-xs font-semibold text-[#57534E] mb-1">
                  Emergency Phone
                </label>
                <input
                  id="icard-phone"
                  type="text"
                  maxLength={28}
                  value={cardPhone}
                  onChange={(e) => setCardPhone(sanitizeCardField(e.target.value, 28))}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                />
              </div>
              <div>
                <label htmlFor="icard-stay" className="block text-xs font-semibold text-[#57534E] mb-1">
                  Stay Base
                </label>
                <input
                  id="icard-stay"
                  type="text"
                  maxLength={70}
                  value={cardStay}
                  onChange={(e) => setCardStay(sanitizeCardField(e.target.value, 70))}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="icard-meeting" className="block text-xs font-semibold text-[#57534E] mb-1">
                  Fixed Landmark Meeting Point
                </label>
                <input
                  id="icard-meeting"
                  type="text"
                  maxLength={70}
                  value={cardMeeting}
                  onChange={(e) => setCardMeeting(sanitizeCardField(e.target.value, 70))}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="icard-medical" className="block text-xs font-semibold text-[#57534E] mb-1">
                  Medical / Notes
                </label>
                <input
                  id="icard-medical"
                  type="text"
                  maxLength={75}
                  value={cardMedical}
                  onChange={(e) => setCardMedical(sanitizeCardField(e.target.value, 75))}
                  className="w-full px-3 py-2 rounded-lg border border-[#D6CBBA] bg-white/85"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={downloadSvgCard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B84315] text-white text-xs font-semibold hover:bg-[#9A3412]"
              >
                <Download className="w-4 h-4" aria-hidden="true" /> Download I-Card (SVG)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1C1917] text-[#1C1917] text-xs font-semibold hover:bg-white"
              >
                <Printer className="w-4 h-4" aria-hidden="true" /> Print Pocket Tag
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="print-only-card rounded-2xl border-2 border-[#1C1917] glass-panel overflow-hidden">
              <div className="bg-[#14535C] text-white px-5 py-3.5">
                <div className="font-serif text-lg font-bold tracking-wide">
                  NASHIK KUMBH 2027 · PILGRIM I-CARD
                </div>
                <div className="text-[11px] text-[#F2C57C] font-semibold">
                  Emergency Helpline: 112 · Keep Inside Waterproof Pouch
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#DFD4C3] pb-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">
                      Pilgrim Name &amp; Age
                    </div>
                    <div className="font-serif text-2xl font-bold text-[#1C1917]">
                      {cardName || 'Pilgrim Name'} ({cardAge || '--'} yrs)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">
                      Blood Group
                    </div>
                    <div className="text-xl font-bold text-[#9A3412]">{cardBlood || '--'}</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">
                      Family / Guardian Contact
                    </div>
                    <div className="font-bold text-[#1C1917] tabular-nums">{cardPhone}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">
                      Stay Zone / Hotel
                    </div>
                    <div className="font-medium text-[#1C1917]">{cardStay}</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl glass-panel-soft">
                  <div className="text-[10px] uppercase tracking-wider text-[#9A3412] font-bold">
                    Fixed Family Meeting Point (If Separated)
                  </div>
                  <div className="text-sm font-bold text-[#1C1917] mt-0.5">{cardMeeting}</div>
                </div>

                <div className="text-xs font-semibold text-[#14535C]">
                  Medical / Notes: {cardMedical}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
