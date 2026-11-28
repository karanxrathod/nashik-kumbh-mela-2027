import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  title: string;
  subtitle?: string;
  badge?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function Accordion({
  title,
  subtitle,
  badge,
  defaultOpen = false,
  children,
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="glass-panel rounded-xl overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/35 transition-colors"
      >
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C1917]">{title}</h3>
            {badge && (
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#14535C]/12 text-[#14535C]">
                {badge}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-[#57534E]">{subtitle}</p>}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#57534E] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#B84315]' : ''
          }`}
        />
      </button>

      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-[#E5DDD0]/60 space-y-3">{children}</div>
      )}
    </div>
  );
}
