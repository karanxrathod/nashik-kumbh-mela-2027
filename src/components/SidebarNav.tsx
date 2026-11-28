import {
  Compass,
  CalendarDays,
  Map as MapIcon,
  BedDouble,
  SlidersHorizontal,
  ShieldCheck,
  X,
  ExternalLink,
  Home,
} from 'lucide-react';

export type AppSectionId = 'overview' | 'calendar' | 'atlas' | 'stay' | 'tools' | 'safety';

export interface NavGroup {
  label: string;
  items: {
    id: AppSectionId;
    step: string;
    label: string;
    hint: string;
    icon: typeof Compass;
  }[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: '01 · Orientation & Dates',
    items: [
      {
        id: 'overview',
        step: 'Step 1',
        label: 'Overview & Countdown',
        hint: 'Dual Kumbh brief & timer',
        icon: Compass,
      },
      {
        id: 'calendar',
        step: 'Step 2',
        label: 'Snan Calendar',
        hint: 'Amrit Snan & Parvasnans',
        icon: CalendarDays,
      },
    ],
  },
  {
    label: '02 · Grounds & Stays',
    items: [
      {
        id: 'atlas',
        step: 'Step 3',
        label: 'Atlas & Akhadas',
        hint: 'Ghats, rail & Park-and-Ride',
        icon: MapIcon,
      },
      {
        id: 'stay',
        step: 'Step 4',
        label: 'Zones & Stays',
        hint: '7 zones & tariff checks',
        icon: BedDouble,
      },
    ],
  },
  {
    label: '03 · Execution & Safety',
    items: [
      {
        id: 'tools',
        step: 'Step 5',
        label: 'Planning Studio',
        hint: 'Budget, itinerary & I-Card',
        icon: SlidersHorizontal,
      },
      {
        id: 'safety',
        step: 'Step 6',
        label: 'Pujas, Safety & Guide',
        hint: 'Pitfalls, pujas & phrases',
        icon: ShieldCheck,
      },
    ],
  },
];

interface SidebarNavProps {
  activeSection: AppSectionId;
  onSelect: (id: AppSectionId) => void;
  onGoHome: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function SidebarNav({
  activeSection,
  onSelect,
  onGoHome,
  mobileOpen,
  onCloseMobile,
}: SidebarNavProps) {
  function handlePick(id: AppSectionId) {
    onSelect(id);
    onCloseMobile();
  }

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 gap-5">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2 px-1.5">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2.5 text-left min-w-0 group"
            aria-label="Nashik Kumbh Mela 2027 Home"
          >
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 shrink-0 text-[#B84315]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M18 7.5c1.8 2.2 2.4 3.8 0 5.7-2.4-1.9-1.8-3.5 0-5.7Z" fill="currentColor" />
              <path
                d="M12.5 15.5h11l-1.3 3.2c1.8 1.5 2.4 4.2 1.1 6.2-1.2 1.8-3.1 2.6-5.3 2.6s-4.1-.8-5.3-2.6c-1.3-2-.7-4.7 1.1-6.2l-1.3-3.2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 29.5c2.2-1 4.4-1 6.3 0 2 1 4.4 1 6.4 0 1.9-1 4.1-1 6.3 0"
                stroke="#14535C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="min-w-0">
              <div className="font-serif text-base font-bold tracking-tight text-[#1C1917] leading-tight">
                Nashik Kumbh 2027
              </div>
              <div className="text-[10px] uppercase tracking-[0.13em] text-[#57534E]">
                Pilgrim Almanac
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-md border border-[#DFD4C3] text-[#1C1917]"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Landing Page Return Pill */}
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg glass-panel-soft hover:bg-white text-xs font-semibold text-[#44403C] hover:text-[#1C1917] transition-colors"
        >
          <Home className="w-3.5 h-3.5 text-[#9A3412]" />
          <span>Back to Landing Page</span>
        </button>

        <nav className="space-y-4" aria-label="Order of Operations Navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <div className="px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#57534E]">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePick(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-left transition-all ${
                        active
                          ? 'bg-[#1C1917] text-white shadow-sm'
                          : 'text-[#44403C] hover:bg-white/75 hover:text-[#1C1917]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#F2C57C]' : 'text-[#14535C]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold leading-tight truncate">
                          {item.label}
                        </div>
                        <div
                          className={`text-[10px] truncate mt-0.5 ${
                            active ? 'text-[#D6D3D1]' : 'text-[#57534E]'
                          }`}
                        >
                          {item.hint}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="glass-panel-soft rounded-xl p-3.5 space-y-2 text-xs">
        <div className="flex items-center justify-between font-semibold text-[#14535C]">
          <span>Parva Active</span>
          <span className="tabular-nums text-[#9A3412]">SOS: 112</span>
        </div>
        <p className="text-[11px] text-[#57534E] leading-snug">
          Ghat entry &amp; bathing are 100% free. Zero VIP bathing passes exist.
        </p>
        <a
          href="https://simhasthamahakumbh.maharashtra.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14535C] hover:underline"
        >
          Official NTKMA Portal <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Sidebar Navigation"
        className="hidden lg:block w-64 shrink-0 glass-sidebar sticky top-0 h-screen overflow-y-auto no-print"
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#1C1917]/35 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[85vw] h-full glass-sidebar bg-[#FAF7F2]/95 overflow-y-auto shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
