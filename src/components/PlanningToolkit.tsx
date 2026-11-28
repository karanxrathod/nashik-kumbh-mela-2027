import { useEffect, useState } from 'react';
import {
  Calculator,
  CalendarCheck,
  ShieldCheck,
  Copy,
  Check,
  Printer,
  RotateCcw,
  Download,
  ExternalLink,
} from 'lucide-react';
import {
  ORIGIN_PROFILES,
  ITINERARY_TEMPLATES,
  PACKING_ITEMS,
  FIRST_TIMER_MISTAKES,
  TRIMBAK_PUJAS,
  PHRASEBOOK,
  REFERENCE_SOURCES,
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

export type ToolTab = 'budget' | 'itinerary' | 'readiness';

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

  // 1. Cost Estimator
  const [originId, setOriginId] = useState(ORIGIN_PROFILES[0].id);
  const [travelers, setTravelers] = useState(3);
  const [nights, setNights] = useState(3);
  const [stayTier, setStayTier] = useState<StayTierId>('midrange');
  const [travelMode, setTravelMode] = useState<'train' | 'flight' | 'road'>('train');
  const [isPeakAmrit, setIsPeakAmrit] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // 2. Day-by-Day Plan
  const [templateId, setTemplateId] = useState(ITINERARY_TEMPLATES[1].id);
  const [includeElderBuffers, setIncludeElderBuffers] = useState(true);
  const [copiedPlan, setCopiedPlan] = useState(false);

  // 3. Packing List + Safety I-Card
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    safeStorageGet<string[]>(PACKING_STORAGE_KEY, isValidPackingIdArray, [])
  );
  const [cardName, setCardName] = useState('Ramesh Kulkarni');
  const [cardAge, setCardAge] = useState('68');
  const [cardBlood, setCardBlood] = useState('B+');
  const [cardPhone, setCardPhone] = useState('+91 98XXX XXXXX');
  const [cardStay, setCardStay] = useState('Hotel Panchavati · Gangapur Rd');
  const [cardMeeting, setCardMeeting] = useState('Kalaram Temple East Gate');
  const [cardMedical, setCardMedical] = useState('BP meds in pocket · Vegetarian');
  const [copiedPhraseIdx, setCopiedPhraseIdx] = useState<number | null>(null);

  useEffect(() => {
    safeStorageSet(PACKING_STORAGE_KEY, checkedIds);
  }, [checkedIds]);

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
    const lines = [
      `NASHIK KUMBH MELA 2027 PLAN: ${selectedTemplate.name}`,
      ...selectedTemplate.days.flatMap((d) => [
        `${d.day}: ${d.title}`,
        `- Morning: ${d.morning}`,
        `- Afternoon: ${d.afternoon}`,
        `- Evening: ${d.evening}`,
      ]),
    ];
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

  return (
    <div className="space-y-6">
      <div className="glass-hero rounded-3xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Service 04 · Budget &amp; Plan
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Cost Calculator, Day Plan &amp; Safety ID
        </h1>
        <p className="text-sm text-[#44403C] max-w-2xl">
          Three simple tools to finalize your budget, itinerary, packing bag, and family safety tag.
        </p>
      </div>

      {/* Simple 3-Tab Switcher */}
      <div
        className="flex flex-wrap gap-2 no-print"
        role="tablist"
        aria-label="Planning Studio Tools"
      >
        {[
          { id: 'budget', label: '1. Cost Calculator', icon: Calculator },
          { id: 'itinerary', label: '2. Day-by-Day Plan', icon: CalendarCheck },
          {
            id: 'readiness',
            label: `3. Safety ID & Pack List (${checkedIds.length}/${PACKING_ITEMS.length})`,
            icon: ShieldCheck,
          },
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
                  : 'bg-white/75 text-[#44403C] border-white/85 hover:border-[#B84315]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: COST CALCULATOR */}
      {activeTab === 'budget' && (
        <div
          id="panel-budget"
          role="tabpanel"
          aria-labelledby="tab-budget"
          className="grid lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 min-w-0 glass-panel rounded-3xl p-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="budget-origin"
                  className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Starting City
                </label>
                <select
                  id="budget-origin"
                  value={originId}
                  onChange={(e) => setOriginId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/80 text-sm font-medium text-[#1C1917]"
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
                  Travel By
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
                            : 'bg-white/75 text-[#44403C] border-white/85'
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
                  People: <span className="text-[#9A3412]">{travelers}</span> ({budget.roomsNeeded}{' '}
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
                  Stay:{' '}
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

            <div className="grid sm:grid-cols-2 gap-2" role="group" aria-label="Stay tier">
              {(Object.keys(STAY_RATES) as StayTierId[]).map((tid) => (
                <button
                  key={tid}
                  type="button"
                  aria-pressed={stayTier === tid}
                  onClick={() => setStayTier(tid)}
                  className={`text-left p-3 rounded-xl border text-xs transition-colors ${
                    stayTier === tid
                      ? 'border-[#B84315] bg-white/95 text-[#1C1917]'
                      : 'border-white/75 bg-white/55 text-[#44403C]'
                  }`}
                >
                  <div className="font-bold">{STAY_RATES[tid].label}</div>
                  <div className="text-[#57534E] mt-0.5 tabular-nums">
                    {formatCurrency(
                      isPeakAmrit ? STAY_RATES[tid].peak : STAY_RATES[tid].offPeak,
                      currency
                    )}{' '}
                    / night
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5DDD0]/60">
              <label
                htmlFor="budget-peak-surge"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1C1917] cursor-pointer"
              >
                <input
                  id="budget-peak-surge"
                  type="checkbox"
                  checked={isPeakAmrit}
                  onChange={(e) => setIsPeakAmrit(e.target.checked)}
                  className="w-4 h-4 accent-[#B84315]"
                />
                <span>Peak Bath Day Prices</span>
              </label>

              <div
                className="inline-flex items-center gap-1 glass-panel-soft p-1 rounded-lg"
                role="group"
                aria-label="Currency"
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
            className="lg:col-span-5 min-w-0 glass-panel rounded-3xl p-6 space-y-4"
            aria-live="polite"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
              Estimated Total Group Budget
            </h2>
            <div className="font-sans text-4xl font-bold tracking-tight text-[#1C1917] tabular-nums">
              {formatCurrency(budget.totalBudget, currency)}
            </div>
            <div className="text-xs text-[#57534E] tabular-nums">
              <strong>{formatCurrency(budget.perPerson, currency)}</strong> per person · {nights}N/
              {nights + 1}D
            </div>

            <div className="divide-y divide-[#E5DDD0]/60 text-sm pt-2 border-t border-[#E5DDD0]/60">
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Stay ({budget.roomsNeeded} rm × {nights}N)</span>
                <span className="font-semibold tabular-nums">{formatCurrency(budget.stayCost, currency)}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Travel ({budget.effectiveMode})</span>
                <span className="font-semibold tabular-nums">{formatCurrency(budget.travelCost, currency)}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Food &amp; Water</span>
                <span className="font-semibold tabular-nums">{formatCurrency(budget.foodCost, currency)}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#44403C]">Local Shuttles &amp; Autos</span>
                <span className="font-semibold tabular-nums">{formatCurrency(budget.localShuttleCost, currency)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DAY-BY-DAY PLAN */}
      {activeTab === 'itinerary' && (
        <div
          id="panel-itinerary"
          role="tabpanel"
          aria-labelledby="tab-itinerary"
          className="space-y-5"
        >
          <div className="glass-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Trip duration">
              {ITINERARY_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={templateId === tpl.id}
                  onClick={() => setTemplateId(tpl.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    templateId === tpl.id
                      ? 'bg-[#14535C] text-white border-[#14535C]'
                      : 'bg-white/75 text-[#44403C] border-white/85'
                  }`}
                >
                  {tpl.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs">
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
                Senior Rest Breaks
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
                    <strong className="text-[#14535C] block uppercase text-[10px] mb-1">Morning</strong>
                    {d.morning}
                  </div>
                  <div className="p-3 rounded-xl glass-panel-soft">
                    <strong className="text-[#14535C] block uppercase text-[10px] mb-1">Afternoon</strong>
                    {d.afternoon}
                  </div>
                  <div className="p-3 rounded-xl glass-panel-soft">
                    <strong className="text-[#14535C] block uppercase text-[10px] mb-1">Evening</strong>
                    {d.evening}
                  </div>
                </div>
                {includeElderBuffers && (
                  <div className="text-xs text-[#9A3412] pt-1">
                    <strong>Tip:</strong> {d.bufferNote}
                  </div>
                )}
              </Accordion>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SAFETY ID & PACK LIST (+ FOLDED REFERENCES) */}
      {activeTab === 'readiness' && (
        <div
          id="panel-readiness"
          role="tabpanel"
          aria-labelledby="tab-readiness"
          className="space-y-6"
        >
          {/* Safety I-Card Builder */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 min-w-0 glass-panel rounded-3xl p-6 space-y-4 no-print">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#14535C]">
                Printable Pocket Safety ID Card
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
                    className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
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
                      className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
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
                      className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="icard-phone" className="block text-xs font-semibold text-[#57534E] mb-1">
                    Family Phone
                  </label>
                  <input
                    id="icard-phone"
                    type="text"
                    maxLength={28}
                    value={cardPhone}
                    onChange={(e) => setCardPhone(sanitizeCardField(e.target.value, 28))}
                    className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
                  />
                </div>
                <div>
                  <label htmlFor="icard-stay" className="block text-xs font-semibold text-[#57534E] mb-1">
                    Hotel / Area
                  </label>
                  <input
                    id="icard-stay"
                    type="text"
                    maxLength={70}
                    value={cardStay}
                    onChange={(e) => setCardStay(sanitizeCardField(e.target.value, 70))}
                    className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="icard-meeting" className="block text-xs font-semibold text-[#57534E] mb-1">
                    Meeting Landmark (If Separated)
                  </label>
                  <input
                    id="icard-meeting"
                    type="text"
                    maxLength={70}
                    value={cardMeeting}
                    onChange={(e) => setCardMeeting(sanitizeCardField(e.target.value, 70))}
                    className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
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
                    className="w-full px-3 py-2 rounded-lg border border-white/85 bg-white/85"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={downloadSvgCard}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B84315] text-white text-xs font-semibold hover:bg-[#9A3412]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" /> Download ID (SVG)
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1C1917] text-[#1C1917] text-xs font-semibold hover:bg-white"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" /> Print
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
                        Emergency Phone
                      </div>
                      <div className="font-bold text-[#1C1917] tabular-nums">{cardPhone}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#57534E] font-bold">
                        Hotel / Area
                      </div>
                      <div className="font-medium text-[#1C1917]">{cardStay}</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl glass-panel-soft">
                    <div className="text-[10px] uppercase tracking-wider text-[#9A3412] font-bold">
                      Meeting Point
                    </div>
                    <div className="text-sm font-bold text-[#1C1917] mt-0.5">{cardMeeting}</div>
                  </div>
                  <div className="text-xs font-semibold text-[#14535C]">Notes: {cardMedical}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Packing Checklist & Reference Accordions */}
          <Accordion
            title={`Monsoon Packing List (${checkedIds.length}/${PACKING_ITEMS.length} packed)`}
            subtitle="Rain gear, non-slip sandals, power banks & medicines"
            defaultOpen
          >
            <div className="flex justify-end pb-2">
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E] hover:text-[#9A3412]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-2.5">
              {PACKING_ITEMS.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    htmlFor={`pack-${item.id}`}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      checked ? 'bg-emerald-50/75 border-emerald-300' : 'glass-panel-soft'
                    }`}
                  >
                    <input
                      id={`pack-${item.id}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePackItem(item.id)}
                      className="mt-1 w-4 h-4 accent-[#14535C]"
                    />
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        checked ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </Accordion>

          <Accordion
            title="Common Mistakes, Trimbak Pujas & Local Phrases"
            subtitle="6 first-timer tips, hereditary temple pujas, Marathi/Hindi phrases & 10 source guides"
          >
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-2.5">
                {FIRST_TIMER_MISTAKES.map((m) => (
                  <div key={m.mistake} className="p-3 rounded-xl glass-panel-soft text-xs">
                    <div className="font-bold text-[#9A3412]">{m.mistake}</div>
                    <div className="text-[#44403C] mt-0.5">{m.fix}</div>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {TRIMBAK_PUJAS.map((p) => (
                  <div key={p.name} className="p-3 rounded-xl glass-panel-soft text-xs">
                    <div className="font-bold text-[#1C1917]">{p.name} ({p.duration})</div>
                    <div className="text-[#44403C] mt-0.5">{p.purpose}</div>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {PHRASEBOOK.map((ph, idx) => (
                  <div key={ph.en} className="p-3 rounded-xl glass-panel-soft text-xs space-y-1">
                    <div className="flex justify-between gap-2 font-bold">
                      <span>{ph.en}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(`${ph.mr} (${ph.hi})`).then(() => {
                            setCopiedPhraseIdx(idx);
                            setTimeout(() => setCopiedPhraseIdx(null), 1500);
                          });
                        }}
                        className="text-[#14535C] shrink-0"
                      >
                        {copiedPhraseIdx === idx ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <div className="text-[#9A3412]">MR: {ph.mr}</div>
                    <div className="text-[#57534E]">HI: {ph.hi}</div>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {REFERENCE_SOURCES.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg glass-panel-soft text-xs font-semibold text-[#14535C] flex items-center justify-between hover:bg-white"
                  >
                    <span className="truncate">{src.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Accordion>
        </div>
      )}
    </div>
  );
}
