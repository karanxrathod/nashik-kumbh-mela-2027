import { useEffect, useState, type KeyboardEvent } from 'react';
import { MapPin, Train, ShieldPlus, Car, Landmark, Waves } from 'lucide-react';
import { AKHADAS, FACILITY_NODES, type FacilityNode } from '../data/kumbhData';
import { REACH_ROUTES } from '../data/planningData';
import { Accordion } from './Accordion';

type CategoryFilter = 'all' | FacilityNode['category'];

const FILTER_BUTTONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ghat', label: 'Ghats' },
  { id: 'temple', label: 'Temples' },
  { id: 'parking_outer', label: 'Outer Parking' },
  { id: 'transit', label: 'Trains & Flights' },
  { id: 'medical', label: 'Medical' },
];

const CATEGORY_COLOR: Record<FacilityNode['category'], string> = {
  ghat: '#14535C',
  temple: '#B84315',
  parking_inner: '#A17523',
  parking_outer: '#7C2D12',
  transit: '#1E3A8A',
  medical: '#0F766E',
};

function categoryIcon(category: FacilityNode['category']) {
  switch (category) {
    case 'ghat':
      return <Waves className="w-4 h-4" aria-hidden="true" />;
    case 'temple':
      return <Landmark className="w-4 h-4" aria-hidden="true" />;
    case 'transit':
      return <Train className="w-4 h-4" aria-hidden="true" />;
    case 'medical':
      return <ShieldPlus className="w-4 h-4" aria-hidden="true" />;
    default:
      return <Car className="w-4 h-4" aria-hidden="true" />;
  }
}

interface DualSiteAtlasProps {
  externalMode?: 'atlas' | 'akhadas';
}

export function DualSiteAtlas({ externalMode }: DualSiteAtlasProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(FACILITY_NODES[0].id);
  const [reachId, setReachId] = useState(REACH_ROUTES[0].id);
  const [expandAkhadas, setExpandAkhadas] = useState(externalMode === 'akhadas');

  useEffect(() => {
    if (externalMode === 'akhadas') setExpandAkhadas(true);
  }, [externalMode]);

  const filteredNodes =
    filter === 'all' ? FACILITY_NODES : FACILITY_NODES.filter((n) => n.category === filter);

  const selectedNode =
    FACILITY_NODES.find((n) => n.id === selectedId) ?? filteredNodes[0] ?? FACILITY_NODES[0];
  const activeReach = REACH_ROUTES.find((r) => r.id === reachId) ?? REACH_ROUTES[0];

  function handleMarkerKey(e: KeyboardEvent<SVGGElement>, id: string) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(id);
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-hero rounded-3xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Service 02 · Map &amp; Routes
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Two Towns, Ghats &amp; How to Reach
        </h1>
        <p className="text-sm text-[#44403C] max-w-2xl">
          Tap any pin on the map to see distances and shuttle rules, or pick how you are arriving
          below.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter map locations">
        {FILTER_BUTTONS.map((btn) => (
          <button
            key={btn.id}
            type="button"
            aria-pressed={filter === btn.id}
            onClick={() => setFilter(btn.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
              filter === btn.id
                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                : 'bg-white/75 text-[#44403C] border-white/85 hover:border-[#B84315]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Interactive Corridor Map + Clean Inspector */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 glass-panel rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-semibold text-[#57534E] uppercase tracking-wider">
              Click any pin
            </span>
            <span className="text-xs font-semibold text-[#14535C]">Trimbak ↔ Nashik: 28 km</span>
          </div>

          <div className="relative w-full aspect-[16/10] bg-white/55 rounded-2xl border border-white/85 overflow-hidden">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full select-none"
              role="region"
              aria-label="Schematic corridor map connecting Trimbakeshwar, Nashik Ramkund, outer parking lots, and railway stations"
            >
              <path d="M 0 10 Q 12 20 18 35 Q 24 55 15 80 L 0 90 Z" fill="#EDE5D8" />
              <text x="4" y="22" fontSize="2.6" fill="#57534E" fontWeight="600">
                BRAHMAGIRI HILLS
              </text>

              <path
                d="M 16 50 C 26 49, 36 41, 46 40 C 56 39, 62 46, 68 53 C 74 59, 82 61, 95 62"
                fill="none"
                stroke="#14535C"
                strokeWidth="2"
                strokeOpacity="0.28"
              />
              <path
                d="M 16 50 C 26 49, 36 41, 46 40 C 56 39, 62 46, 68 53 C 74 59, 82 61, 95 62"
                fill="none"
                stroke="#14535C"
                strokeWidth="0.6"
                strokeDasharray="1.5 1.2"
              />
              <text x="24" y="31" fontSize="2.4" fill="#14535C" fontStyle="italic">
                Godavari River →
              </text>

              <line
                x1="16"
                y1="50"
                x2="60"
                y2="46"
                stroke="#A17523"
                strokeWidth="0.7"
                strokeDasharray="1.2 1.2"
              />
              <rect
                x="27"
                y="47"
                width="14"
                height="4.2"
                rx="1"
                fill="#FFFDF9"
                stroke="#E5DDD0"
                strokeWidth="0.3"
              />
              <text x="34" y="49.9" textAnchor="middle" fontSize="2.2" fill="#57534E" fontWeight="600">
                ~28 km Bus Corridor
              </text>

              <ellipse
                cx="62"
                cy="54"
                rx="31"
                ry="34"
                fill="none"
                stroke="#D6CBBA"
                strokeWidth="0.5"
                strokeDasharray="2 2"
              />

              <path
                d="M 78 93 L 86 79 L 91 54 L 96 40"
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />

              {FACILITY_NODES.map((node) => {
                const isMatch = filter === 'all' || node.category === filter;
                const isSelected = selectedNode.id === node.id;
                const color = CATEGORY_COLOR[node.category];

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => handleMarkerKey(e, node.id)}
                    className="cursor-pointer"
                    style={{ opacity: isMatch ? 1 : 0.22 }}
                  >
                    {isSelected && (
                      <circle
                        cx={node.mapX}
                        cy={node.mapY}
                        r="4.5"
                        fill={color}
                        fillOpacity="0.18"
                        stroke={color}
                        strokeWidth="0.5"
                      />
                    )}
                    <circle
                      cx={node.mapX}
                      cy={node.mapY}
                      r={isSelected ? '2.5' : '1.9'}
                      fill={color}
                      stroke="#FFFFFF"
                      strokeWidth="0.6"
                    />
                    <text
                      x={node.mapX}
                      y={node.labelPos === 'bottom' ? node.mapY + 4.7 : node.mapY - 3.3}
                      textAnchor="middle"
                      fontSize="2.25"
                      fontWeight={isSelected ? '700' : '600'}
                      fill="#1C1917"
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="glass-panel rounded-3xl p-5 space-y-2.5" aria-live="polite">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                {categoryIcon(selectedNode.category)}
                {selectedNode.zone}
              </span>
              <span className="text-xs font-medium text-[#57534E] tabular-nums">
                {selectedNode.distanceNote}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">{selectedNode.name}</h2>
            <p className="text-sm text-[#292524] leading-relaxed">{selectedNode.snanDayNote}</p>
          </div>

          <div
            className="glass-panel rounded-2xl divide-y divide-[#E5DDD0]/50 max-h-56 overflow-y-auto"
            role="group"
            aria-label="Corridor locations list"
          >
            {filteredNodes.map((node) => {
              const active = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={active}
                  className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                    active ? 'bg-white/80' : 'hover:bg-white/45'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MapPin
                      className="w-4 h-4 shrink-0"
                      style={{ color: CATEGORY_COLOR[node.category] }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#1C1917] truncate">
                      {node.shortLabel}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#57534E] shrink-0">View</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simple How to Reach Selector */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-[#1C1917]">How Are You Arriving?</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Arrival transport mode">
            {REACH_ROUTES.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={reachId === r.id}
                onClick={() => setReachId(r.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  reachId === r.id
                    ? 'bg-[#14535C] text-white border-[#14535C]'
                    : 'bg-white/75 text-[#44403C] border-white/85'
                }`}
              >
                {r.mode}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-2xl glass-panel-soft space-y-1">
            <div className="text-xs font-bold text-[#9A3412]">{activeReach.hubName}</div>
            <p className="text-[#292524] leading-relaxed">{activeReach.snanDayPlan}</p>
          </div>
          <div className="p-4 rounded-2xl glass-panel-soft space-y-1">
            <div className="text-xs font-bold text-[#14535C]">Shuttles &amp; Outer Parking</div>
            <p className="text-[#292524] leading-relaxed">{activeReach.outerParkingHint}</p>
            <p className="text-xs text-[#57534E] pt-1">{activeReach.localConnect}</p>
          </div>
        </div>
      </div>

      <Accordion
        title="Monastic Groups (13 Akhadas) & Full Ghat List"
        subtitle="Which sadhu orders bathe in Nashik vs. Trimbakeshwar, plus all 17+ named ghats"
        defaultOpen={expandAkhadas}
        key={expandAkhadas ? 'akhadas-open' : 'akhadas-closed'}
      >
        <div className="grid md:grid-cols-2 gap-3 pb-3">
          {AKHADAS.map((ak) => (
            <div key={ak.name} className="p-3.5 rounded-xl glass-panel-soft space-y-1">
              <div className="text-[10px] font-bold uppercase text-[#14535C]">{ak.tradition}</div>
              <div className="font-semibold text-sm text-[#1C1917]">{ak.name}</div>
              <div className="text-xs text-[#57534E]">{ak.bathingSite}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#44403C] pt-2 border-t border-[#E5DDD0]/60">
          <strong>Godavari Ghats:</strong> Anandvalli → <strong>Ramtirth / Ramkund</strong> → Gandhi
          Talao → Talkuteshwar → Kapila Sangam → Takli Sangam → Dasak Ghat.
        </p>
      </Accordion>
    </div>
  );
}
