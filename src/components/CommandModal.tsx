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
  ShieldCheck,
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
  group: 'Core Services' | 'Planning Tools';
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof Search;
  payload: QuickActionPayload;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'go-overview',
    group: 'Core Services',
    title: 'Overview & Live Countdown',
    subtitle: 'See the two-town diagram & countdown to 02 Aug 2027',
    keywords: 'home overview countdown ramkund trimbakeshwar start',
    icon: Compass,
    payload: { section: 'overview' },
  },
  {
    id: 'go-calendar-amrit',
    group: 'Core Services',
    title: 'Bath Dates — 2027 Royal Baths (Amrit Snan)',
    subtitle: '02 Aug, 31 Aug, 11 Sep (Nashik) & 12 Sep (Trimbak)',
    keywords: 'shahi snan amrit dates august september calendar bath',
    icon: CalendarDays,
    payload: { section: 'calendar', calendarFilter: 'amrit' },
  },
  {
    id: 'go-calendar-calm',
    group: 'Core Services',
    title: 'Bath Dates — Quiet Family & Elder Days',
    subtitle: '12 Aug, 05 Sep, 15 Sep & 14 Nov with lower crowds',
    keywords: 'calm elder senior parvasnan quiet family',
    icon: CalendarDays,
    payload: { section: 'calendar', calendarFilter: 'calm' },
  },
  {
    id: 'go-atlas',
    group: 'Core Services',
    title: 'Map & Routes — Ghats, Parking & Rail',
    subtitle: 'Interactive map, Park-and-Ride shuttles & train hubs',
    keywords: 'map ghats parking shuttle railway ozar route',
    icon: MapIcon,
    payload: { section: 'atlas', atlasMode: 'atlas' },
  },
  {
    id: 'go-stay-elders',
    group: 'Core Services',
    title: 'Where to Stay — Senior & Lift-Friendly Areas',
    subtitle: 'Compare Gangapur Rd, Nashik Rd & walkable Panchavati',
    keywords: 'hotel stay elders lift elevator gangapur panchavati',
    icon: BedDouble,
    payload: { section: 'stay', stayFilter: 'elders' },
  },
  {
    id: 'go-stay-tents',
    group: 'Core Services',
    title: 'Where to Stay — Sadhugram & Tent Cities',
    subtitle: 'Compare Basic, Deluxe, Luxury & Royal tent stays',
    keywords: 'tent city sadhugram tapovan deluxe luxury royal',
    icon: BedDouble,
    payload: { section: 'stay', stayFilter: 'tent' },
  },
  {
    id: 'tool-budget',
    group: 'Planning Tools',
    title: 'Trip Cost Calculator (INR / USD / GBP / EUR)',
    subtitle: 'Estimate stay, rail/air travel, food & local shuttle cost',
    keywords: 'budget cost price calculator rupee dollar surge',
    icon: Calculator,
    payload: { section: 'tools', toolTab: 'budget' },
  },
  {
    id: 'tool-itinerary',
    group: 'Planning Tools',
    title: 'Day-by-Day Plan (2–5 Days)',
    subtitle: 'Ready templates including Trimbak & optional Shirdi',
    keywords: 'itinerary shirdi 2n3d 3n4d 4n5d schedule plan copy',
    icon: Compass,
    payload: { section: 'tools', toolTab: 'itinerary' },
  },
  {
    id: 'tool-icard',
    group: 'Planning Tools',
    title: 'Safety ID Card & Monsoon Packing List',
    subtitle: 'Download/print a pocket family ID card & packing list',
    keywords: 'icard i-card id card emergency meeting point safety packing monsoon download print',
    icon: IdCard,
    payload: { section: 'tools', toolTab: 'readiness' },
  },
  {
    id: 'go-safety',
    group: 'Planning Tools',
    title: 'First-Timer Tips, Pujas & Hindi/Marathi Phrases',
    subtitle: '6 mistakes to avoid, Trimbak pujas & local phrases',
    keywords: 'mistakes puja safety marathi hindi 112 tips',
    icon: ShieldCheck,
    payload: { section: 'tools', toolTab: 'readiness' },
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

      <div className="relative w-full max-w-xl rounded-2xl bg-white/88 backdrop-blur-2xl border border-white/95 shadow-2xl overflow-hidden">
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
            placeholder="Search dates, stay areas, map, budget, or safety ID..."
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
          className="max-h-[58vh] overflow-y-auto p-2 space-y-1"
        >
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#57534E]">
              No match for &ldquo;{query}&rdquo;. Try &ldquo;dates&rdquo;, &ldquo;stay&rdquo;,
              &ldquo;budget&rdquo;, or &ldquo;I-Card&rdquo;.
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
                  <ArrowRight className="w-3.5 h-3.5 opacity-70 shrink-0" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#FAF7F2]/85 border-t border-[#E5DDD0]/80 flex items-center justify-between text-[11px] text-[#57534E]">
          <span>↑↓ to select · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
