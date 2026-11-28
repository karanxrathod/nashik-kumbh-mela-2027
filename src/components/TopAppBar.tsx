import { Menu, Search, ShieldCheck } from 'lucide-react';
import { NAV_GROUPS, type AppSectionId } from './SidebarNav';

interface TopAppBarProps {
  activeSection: AppSectionId;
  onOpenMobileMenu: () => void;
  onOpenCommandModal: () => void;
}

export function TopAppBar({
  activeSection,
  onOpenMobileMenu,
  onOpenCommandModal,
}: TopAppBarProps) {
  const flatItems = NAV_GROUPS.flatMap((g) => g.items);
  const current = flatItems.find((item) => item.id === activeSection) ?? flatItems[0];

  return (
    <header className="sticky top-0 z-30 no-print bg-white/65 backdrop-blur-xl border-b border-white/75 shadow-[0_4px_20px_-10px_rgba(28,25,23,0.08)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-lg bg-white/75 border border-[#DFD4C3] text-[#1C1917] shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-[#B84315]/12 text-[#9A3412] shrink-0">
              {current.step}
            </span>
            <span className="text-sm font-semibold text-[#1C1917] truncate">
              {current.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandModal}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-[#DFD4C3] hover:border-[#B84315]/50 text-xs text-[#44403C] transition-all shadow-2xs"
            aria-label="Open quick actions search (Command K)"
          >
            <Search className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
            <span className="hidden sm:inline font-medium">Quick jump &amp; search...</span>
            <span className="sm:hidden font-medium">Search</span>
            <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#F3EDE2] border border-[#DFD4C3] text-[10px] font-bold text-[#1C1917] tabular-nums">
              ⌘K
            </kbd>
          </button>

          <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#14535C]/10 text-[#14535C] text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Free Entry · Helpline 112</span>
          </div>
        </div>
      </div>
    </header>
  );
}
