import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Compass,
  Home,
  Moon,
  RotateCw,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { UMRAH_SECTIONS } from './data/umrahSections';
import { HomeScreen, ScreenId, GuidanceTab } from './components/HomeScreen';
import { RitualGuideSection } from './components/RitualGuideSection';
import { FieldCompanion } from './components/FieldCompanion';
import { DuasLibrary } from './components/DuasLibrary';
import { GuidanceScreen } from './components/GuidanceScreen';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { SpeechProvider } from './context/SpeechContext';

function parseSavedLap(key: string): number {
  if (typeof window === 'undefined') return 0;
  const raw = localStorage.getItem(key);
  if (!raw) return 0;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(7, Math.max(0, Math.floor(parsed)));
}

const NAV_TABS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'rituals', label: 'المناسك', icon: Compass },
  { id: 'counter', label: 'العدّاد', icon: RotateCw },
  { id: 'duas', label: 'الأدعية', icon: BookOpen },
  { id: 'guidance', label: 'الإرشادات', icon: ShieldAlert },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('umrah_theme') === 'dark';
  });

  const [activeScreen, setActiveScreen] = useState<ScreenId>(() => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash.replace('#', '');
    if (hash === 'companion' || hash === 'counter') return 'counter';
    if (hash === 'duas') return 'duas';
    if (hash === 'rituals') return 'rituals';
    if (hash === 'guidance') return 'guidance';
    return 'home';
  });

  const [activeSectionId, setActiveSectionId] = useState<string>('ihram');
  const [counterMode, setCounterMode] = useState<'tawaf' | 'sai'>('tawaf');
  const [guidanceTab, setGuidanceTab] = useState<GuidanceTab>('prohibitions');
  const [footerImgFailed, setFooterImgFailed] = useState<boolean>(false);

  const [tawafLap, setTawafLap] = useState<number>(() => parseSavedLap('umrah_tawaf_lap'));
  const [saiLap, setSaiLap] = useState<number>(() => parseSavedLap('umrah_sai_lap'));

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = localStorage.getItem('umrah_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('umrah_theme', 'dark');
      themeMeta?.setAttribute('content', '#0C1713');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('umrah_theme', 'light');
      themeMeta?.setAttribute('content', '#114232');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('umrah_tawaf_lap', String(tawafLap));
  }, [tawafLap]);

  useEffect(() => {
    localStorage.setItem('umrah_sai_lap', String(saiLap));
  }, [saiLap]);

  useEffect(() => {
    localStorage.setItem('umrah_checklist', JSON.stringify(checkedItems));
  }, [checkedItems]);

  const handleToggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalChecklistCount = useMemo(
    () => UMRAH_SECTIONS.reduce((acc, sec) => acc + sec.checklistItems.length, 0),
    []
  );

  const completedChecklistCount = useMemo(
    () =>
      UMRAH_SECTIONS.reduce(
        (acc, sec) => acc + sec.checklistItems.filter((c) => checkedItems[c.id]).length,
        0
      ),
    [checkedItems]
  );

  const handleNavigate = (
    screen: ScreenId,
    options?: {
      sectionId?: string;
      counterMode?: 'tawaf' | 'sai';
      guidanceTab?: GuidanceTab;
    }
  ) => {
    if (options?.sectionId) setActiveSectionId(options.sectionId);
    if (options?.counterMode) setCounterMode(options.counterMode);
    if (options?.guidanceTab) setGuidanceTab(options.guidanceTab);
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SpeechProvider>
      <div className="min-h-screen bg-[#FAF8F4] pb-20 md:pb-0 text-[#1A2420] dark:bg-[#0C1713] dark:text-[#F1EDE4]">
        {/* Top Bar Contract: 1-line Brand — 5 concise nav links — 1 primary action */}
        <header className="sticky top-0 z-40 h-13 md:h-16 border-b border-[#E4DDD0] bg-[#FAF8F4]/95 backdrop-blur-md dark:border-[#23382F] dark:bg-[#0C1713]/95 print:hidden">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="font-amiri text-xl font-bold tracking-tight text-[#114232] whitespace-nowrap shrink-0 dark:text-[#D4AF6A]"
            >
              دليل أمينة للعمرة
            </button>

            <nav
              aria-label="التنقل الرئيسي"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5A655F] dark:text-[#9EB0A6]"
            >
              {NAV_TABS.map((tab) => {
                const isActive = activeScreen === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigate(tab.id)}
                    className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'font-semibold text-[#114232] underline underline-offset-8 dark:text-[#D4AF6A]'
                        : 'hover:text-[#114232] hover:underline underline-offset-8 dark:hover:text-[#D4AF6A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <div className="md:hidden">
                <PWAInstallButton compact />
              </div>
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#114232] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap shrink-0 dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#D4AF6A] dark:hover:bg-[#1B3128]"
              >
                {darkMode ? (
                  <>
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    <span>نهاري</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" aria-hidden="true" />
                    <span>ليلي</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Active Screen Viewport */}
        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          {activeScreen === 'home' && (
            <HomeScreen
              tawafLap={tawafLap}
              saiLap={saiLap}
              completedChecklistCount={completedChecklistCount}
              totalChecklistCount={totalChecklistCount}
              onNavigate={handleNavigate}
            />
          )}

          {activeScreen === 'rituals' && (
            <RitualGuideSection
              activeSectionId={activeSectionId}
              onSelectSection={setActiveSectionId}
              checkedItems={checkedItems}
              onToggleCheck={handleToggleCheck}
              onOpenCounter={(mode) => handleNavigate('counter', { counterMode: mode })}
            />
          )}

          {activeScreen === 'counter' && (
            <FieldCompanion
              mode={counterMode}
              onModeChange={setCounterMode}
              tawafLap={tawafLap}
              setTawafLap={setTawafLap}
              saiLap={saiLap}
              setSaiLap={setSaiLap}
              onOpenRitualSection={(secId) => handleNavigate('rituals', { sectionId: secId })}
            />
          )}

          {activeScreen === 'duas' && <DuasLibrary />}

          {activeScreen === 'guidance' && (
            <GuidanceScreen activeTab={guidanceTab} onTabChange={setGuidanceTab} />
          )}
        </main>

        {/* Clean Desktop & Mobile Footer */}
        <footer className="mt-8 border-t border-[#E4DDD0] bg-[#F2EFE9] py-7 dark:border-[#23382F] dark:bg-[#08100D] print:hidden">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-right">
            <div className="flex items-center gap-3">
              {!footerImgFailed ? (
                <img
                  src="/src/assets/images/islamic_geometric_medallion_1797521605490.jpg"
                  alt="شعار هندسي إسلامي"
                  referrerPolicy="no-referrer"
                  onError={() => setFooterImgFailed(true)}
                  className="h-9 w-9 rounded-md border border-[#D6CEBE] object-cover dark:border-[#23382F]"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D6CEBE] bg-[#114232] text-xs font-bold text-[#D4AF6A] dark:border-[#23382F]">
                  ع
                </div>
              )}
              <div>
                <p className="font-amiri text-base font-bold text-[#114232] dark:text-[#D4AF6A]">
                  دليل أمينة للعمرة
                </p>
                <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                  إرشاد المعتمرين خطوة بخطوة على هدي الكتاب والسنة الصحيحة
                </p>
              </div>
            </div>

            <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              المحتوى والعداد محفوظان محليًا على جهازك للعمل دون إنترنت
            </p>
          </div>
        </footer>

        {/* Mobile Bottom Tab Bar (5 Screens, ergonomic thumb zone) */}
        <nav
          aria-label="شريط التنقل السفلي"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E4DDD0] bg-[#FAF8F4]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden dark:border-[#23382F] dark:bg-[#0C1713]/95 print:hidden"
        >
          <div className="grid h-16 grid-cols-5 items-center">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                    isActive
                      ? 'text-[#114232] font-bold dark:text-[#D4AF6A]'
                      : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6]'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[11px] leading-tight whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <OfflineIndicator />
      </div>
    </SpeechProvider>
  );
}
