import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  CalendarDays,
  Map as MapIcon,
  BedDouble,
  Calculator,
  IdCard,
  ShieldAlert,
  CheckSquare,
  Navigation,
} from 'lucide-react';
import type { AppSectionId } from './SidebarNav';
import type { ToolTab } from './PlanningToolkit';

export interface QuickActionPayload {
  section: AppSectionId;
  toolTab?: ToolTab;
  atlasMode?: 'atlas' | 'akhadas';
  calendarFilter?: 'all' | 'amrit' | 'calm';
  stayFilter?: 'all' | 'elders' | 'shaiva' | 'tent';
}

interface QuickActionItem {
  id: string;
  group: 'Order of Operations' | 'Interactive Tools' | 'Instant Lookups';
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof Search;
  payload: QuickActionPayload;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'go-overview',
    group: 'Order of Operations',
    title: 'Step 1 · Overview & Live Snan Countdown',
    subtitle: 'Dual Kumbh basics, live timer & pilgrim-type advisor',
    keywords: 'home overview countdown ramkund kushavarta start',
    icon: Compass,
    payload: { section: 'overview' },
  },
  {
    id: 'go-calendar-amrit',
    group: 'Order of Operations',
    title: 'Step 2 · 2027 Amrit Snan Royal Bathing Dates',
    subtitle: '02 Aug, 31 Aug, 11 Sep (Nashik) & 12 Sep (Trimbak)',
    keywords: 'shahi snan amrit dates august september calendar',
    icon: CalendarDays,
    payload: { section: 'calendar', calendarFilter: 'amrit' },
  },
  {
    id: 'go-calendar-calm',
    group: 'Order of Operations',
    title: 'Step 2 · Calm Parvasnan Dates for Elders & Families',
    subtitle: '12 Aug Ekadashi, 05 Sep Rishi Panchami, 15 Sep & 14 Nov',
    keywords: 'calm elder senior parvasnan rishi panchami purnima',
    icon: CalendarDays,
    payload: { section: 'calendar', calendarFilter: 'calm' },
  },
  {
    id: 'go-atlas',
    group: 'Order of Operations',
    title: 'Step 3 · Dual-Corridor Map, Ghats & Park-and-Ride',
    subtitle: 'Interactive schematic map, Tapovan Sadhugram & ICU grid',
    keywords: 'map ghats parking park ride railway ozar sadhugram',
    icon: MapIcon,
    payload: { section: 'atlas', atlasMode: 'atlas' },
  },
  {
    id: 'go-akhadas',
    group: 'Instant Lookups',
    title: '13 Recognized Akhadas (Vaishnava, Shaiva & Udasin)',
    subtitle: 'See which Naga Sadhu and Bairagi orders bathe at each ghat',
    keywords: 'akhada juna naga sadhu vaishnava shaiva udasin',
    icon: MapIcon,
    payload: { section: 'atlas', atlasMode: 'akhadas' },
  },
  {
    id: 'go-stay-elders',
    group: 'Order of Operations',
    title: 'Step 4 · Stay Zones with Elevators & Senior Access',
    subtitle: 'Compare Gangapur Rd, Nashik Rd & walkable Panchavati',
    keywords: 'hotel stay elders lift elevator gangapur panchavati',
    icon: BedDouble,
    payload: { section: 'stay', stayFilter: 'elders' },
  },
  {
    id: 'go-stay-tents',
    group: 'Instant Lookups',
    title: 'Sadhugram & Private 2-Acre Tent Cities',
    subtitle: 'Deluxe, Luxury & Royal monsoon-raised tent tiers',
    keywords: 'tent city sadhugram tapovan deluxe luxury royal',
    icon: BedDouble,
    payload: { section: 'stay', stayFilter: 'tent' },
  },
  {
    id: 'tool-budget',
    group: 'Interactive Tools',
    title: 'Estimate Full Trip Budget (INR / USD / GBP / EUR)',
    subtitle: 'Factor Amrit Snan hotel surge, origin rail/air & group size',
    keywords: 'budget cost price calculator rupee dollar surge',
    icon: Calculator,
    payload: { section: 'tools', toolTab: 'budget' },
  },
  {
    id: 'tool-itinerary',
    group: 'Interactive Tools',
    title: 'Build 2N/3D, 3N/4D (+ Shirdi), or 4N/5D Itinerary',
    subtitle: 'Step-by-step plans with monsoon & senior rest buffers',
    keywords: 'itinerary shirdi 2n3d 3n4d 4n5d schedule plan copy',
    icon: Compass,
    payload: { section: 'tools', toolTab: 'itinerary' },
  },
  {
    id: 'tool-reach',
    group: 'Interactive Tools',
    title: 'Reach, Satellite Rail & Park-and-Ride Shuttle Guide',
    subtitle: 'Nashik Rd NK, Deolali/Odha, Ozar ISK & outer highway lots',
    keywords: 'reach train flight bus shuttle parking rajur bahula',
    icon: Navigation,
    payload: { section: 'tools', toolTab: 'reach' },
  },
  {
    id: 'tool-packing',
    group: 'Interactive Tools',
    title: 'Monsoon & Ghat Packing Checklist',
    subtitle: 'Interactive waterproof & elder medical packing tracker',
    keywords: 'packing checklist monsoon poncho shoes medicine',
    icon: CheckSquare,
    payload: { section: 'tools', toolTab: 'packing' },
  },
  {
    id: 'tool-icard',
    group: 'Interactive Tools',
    title: 'Generate Printable Pilgrim Safety & Meeting-Point I-Card',
    subtitle: 'Download SVG or print emergency tag for elders & children',
    keywords: 'icard card emergency meeting point safety download print',
    icon: IdCard,
    payload: { section: 'tools', toolTab: 'icard' },
  },
  {
    id: 'go-safety',
    group: 'Order of Operations',
    title: 'Step 6 · First-Timer Mistakes, Pujas & Marathi/Hindi Phrases',
    subtitle: 'Tamrapatradhari pujas, river chains, 112 & 10 reference links',
    keywords: 'mistakes puja narayan nagbali tripindi safety marathi hindi 112',
    icon: ShieldAlert,
    payload: { section: 'safety' },
  },
];

interface CommandModalProps {
  open: boolean;
  onClose: () => void;
  onExecute: (payload: QuickActionPayload) => void;
}

export function CommandModal({ open, onClose, onExecute }: CommandModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_ACTIONS;
    return QUICK_ACTIONS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  // Preserve and restore trigger focus for keyboard accessibility
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        onExecute(filtered[selectedIndex].payload);
        onClose();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIndex, onClose, onExecute]);

  if (!open) return null;

  const activeItemId = filtered[selectedIndex] ? `cmd-opt-${filtered[selectedIndex].id}` : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Actions Command Palette"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/35 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl rounded-2xl bg-white/88 backdrop-blur-2xl border border-white/95 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5DDD0]/80">
          <Search className="w-4 h-4 text-[#9A3412] shrink-0" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search quick actions
          </label>
          <input
            id="command-palette-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={activeItemId}
            placeholder="Jump to a step, Amrit Snan date, stay zone, or planning tool..."
            className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#57534E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#57534E] hover:text-[#1C1917] hover:bg-black/5"
            aria-label="Close quick actions"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          id="command-palette-listbox"
          role="listbox"
          aria-label="Available Quick Actions"
          className="max-h-[60vh] overflow-y-auto p-2 space-y-1"
        >
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#57534E]">
              No matching quick action for &ldquo;{query}&rdquo;. Try &ldquo;budget&rdquo;,
              &ldquo;Trimbak&rdquo;, &ldquo;elders&rdquo;, or &ldquo;I-Card&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  id={`cmd-opt-${item.id}`}
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onExecute(item.payload);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-[#1C1917] text-white'
                      : 'text-[#1C1917] hover:bg-white/75'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isSelected ? 'bg-white/15 text-[#F2C57C]' : 'bg-[#F3EDE2] text-[#14535C]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.title}</div>
                      <div
                        className={`text-xs truncate ${
                          isSelected ? 'text-[#D6D3D1]' : 'text-[#57534E]'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`hidden sm:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-[#FAF7F2] text-[#57534E] border border-[#E5DDD0]'
                      }`}
                    >
                      {item.group}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#FAF7F2]/85 border-t border-[#E5DDD0]/80 flex items-center justify-between text-[11px] text-[#57534E]">
          <span>Use ↑↓ arrows and Enter to jump</span>
          <span>Esc to close · ⌘K / Ctrl+K anytime</span>
        </div>
      </div>
    </div>
  );
}
