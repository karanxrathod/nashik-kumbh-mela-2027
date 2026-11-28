import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { SidebarNav, NAV_GROUPS, type AppSectionId } from './components/SidebarNav';
import { TopAppBar } from './components/TopAppBar';
import { CommandModal, type QuickActionPayload } from './components/CommandModal';
import type { CalendarFilterTab } from './components/SnanCalendar';
import type { StayTag } from './components/AccommodationGuide';
import type { ToolTab } from './components/PlanningToolkit';

// Route/view-level lazy splitting for snappy initial landing render
const HeroSection = lazy(() =>
  import('./components/HeroSection').then((m) => ({ default: m.HeroSection }))
);
const SnanCalendar = lazy(() =>
  import('./components/SnanCalendar').then((m) => ({ default: m.SnanCalendar }))
);
const DualSiteAtlas = lazy(() =>
  import('./components/DualSiteAtlas').then((m) => ({ default: m.DualSiteAtlas }))
);
const AccommodationGuide = lazy(() =>
  import('./components/AccommodationGuide').then((m) => ({ default: m.AccommodationGuide }))
);
const PlanningToolkit = lazy(() =>
  import('./components/PlanningToolkit').then((m) => ({ default: m.PlanningToolkit }))
);
const GuideSafetyPujas = lazy(() =>
  import('./components/GuideSafetyPujas').then((m) => ({ default: m.GuideSafetyPujas }))
);

const ORDERED_SECTIONS: AppSectionId[] = [
  'overview',
  'calendar',
  'atlas',
  'stay',
  'tools',
  'safety',
];

function getInitialRoute(): 'landing' | 'planner' {
  if (typeof window === 'undefined') return 'landing';
  return window.location.pathname.startsWith('/planner') ? 'planner' : 'landing';
}

export interface AppProps {
  initialRoute?: 'landing' | 'planner';
}

export default function App({ initialRoute }: AppProps) {
  const [route, setRoute] = useState<'landing' | 'planner'>(() => initialRoute ?? getInitialRoute());
  const [activeSection, setActiveSection] = useState<AppSectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const [toolTab, setToolTab] = useState<ToolTab | undefined>(undefined);
  const [atlasMode, setAtlasMode] = useState<'atlas' | 'akhadas' | undefined>(undefined);
  const [calendarFilter, setCalendarFilter] = useState<CalendarFilterTab | undefined>(undefined);
  const [stayFilter, setStayFilter] = useState<StayTag | undefined>(undefined);

  // Sync browser back/forward history
  useEffect(() => {
    function onPopState() {
      setRoute(window.location.pathname.startsWith('/planner') ? 'planner' : 'landing');
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function navigateRoute(nextRoute: 'landing' | 'planner') {
    setRoute(nextRoute);
    const targetPath = nextRoute === 'planner' ? '/planner' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateSection(section: AppSectionId) {
    setActiveSection(section);
    if (route !== 'planner') {
      navigateRoute('planner');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function enterPlanner(payload?: Partial<QuickActionPayload>) {
    if (payload?.toolTab) setToolTab(payload.toolTab);
    if (payload?.atlasMode) setAtlasMode(payload.atlasMode);
    if (payload?.calendarFilter) setCalendarFilter(payload.calendarFilter);
    if (payload?.stayFilter) setStayFilter(payload.stayFilter);
    setActiveSection(payload?.section ?? 'overview');
    navigateRoute('planner');
  }

  function handleQuickAction(payload: QuickActionPayload) {
    enterPlanner(payload);
  }

  const allNavItems = NAV_GROUPS.flatMap((g) => g.items);
  const currentIndex = ORDERED_SECTIONS.indexOf(activeSection);
  const prevItem = currentIndex > 0 ? allNavItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex < ORDERED_SECTIONS.length - 1 ? allNavItems[currentIndex + 1] : null;

  return (
    <div className="relative min-h-screen bg-[#F3EDE2] text-[#1C1917] overflow-x-clip">
      {/* Warm Atmospheric Ambient Canvas behind Frosted Glass Layers */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-24 w-[44rem] h-[44rem] rounded-full bg-[#14535C]/14 blur-3xl" />
        <div className="absolute top-1/4 -right-24 w-[42rem] h-[42rem] rounded-full bg-[#B84315]/14 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-[38rem] h-[38rem] rounded-full bg-[#A17523]/14 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(rgba(28,25,23,0.12) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      {route === 'landing' ? (
        <LandingPage
          onEnterPlanner={enterPlanner}
          onOpenCommandModal={() => setCommandOpen(true)}
        />
      ) : (
        <div className="min-h-screen flex">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1C1917] focus:text-white focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <SidebarNav
            activeSection={activeSection}
            onSelect={navigateSection}
            onGoHome={() => navigateRoute('landing')}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <div className="flex-1 min-w-0 flex flex-col">
            <TopAppBar
              activeSection={activeSection}
              onOpenMobileMenu={() => setMobileMenuOpen(true)}
              onOpenCommandModal={() => setCommandOpen(true)}
            />

            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8"
            >
              <Suspense
                fallback={
                  <div className="glass-panel rounded-2xl p-8 text-sm text-[#57534E]">
                    Loading planning module...
                  </div>
                }
              >
                {activeSection === 'overview' && <HeroSection onNavigate={navigateSection} />}
                {activeSection === 'calendar' && <SnanCalendar externalFilter={calendarFilter} />}
                {activeSection === 'atlas' && <DualSiteAtlas externalMode={atlasMode} />}
                {activeSection === 'stay' && <AccommodationGuide externalFilter={stayFilter} />}
                {activeSection === 'tools' && <PlanningToolkit externalTab={toolTab} />}
                {activeSection === 'safety' && <GuideSafetyPujas />}
              </Suspense>

              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 no-print">
                {prevItem ? (
                  <button
                    type="button"
                    onClick={() => navigateSection(prevItem.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel-soft hover:bg-white text-xs sm:text-sm font-semibold text-[#1C1917] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                    <span>
                      {prevItem.step}: {prevItem.label}
                    </span>
                  </button>
                ) : (
                  <span className="text-xs text-[#57534E]">
                    Tip: Press{' '}
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#DFD4C3] font-bold">
                      ⌘K
                    </kbd>{' '}
                    anytime to jump directly.
                  </span>
                )}

                {nextItem && (
                  <button
                    type="button"
                    onClick={() => navigateSection(nextItem.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#292524] text-white text-xs sm:text-sm font-semibold transition-colors ml-auto"
                  >
                    <span>
                      Next · {nextItem.step}: {nextItem.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#F2C57C]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </main>
          </div>
        </div>
      )}

      <CommandModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onExecute={handleQuickAction}
      />
    </div>
  );
}
