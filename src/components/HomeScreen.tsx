import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  BookOpen,
  BookMarked,
  Compass,
  HelpCircle,
  MapPin,
  RotateCw,
  Search,
  ShieldAlert,
  X,
  ArrowLeft,
} from 'lucide-react';
import { UMRAH_SECTIONS } from '../data/umrahSections';
import { DUAS_LIST } from '../data/duasData';
import { MIQATS } from '../data/miqatData';
import { FAQ_ITEMS, COMMON_MISTAKES } from '../data/faqAndMistakes';
import { EMERGENCY_CASES } from '../data/emergencyCases';
import { PWAInstallButton, PWAStatusBanner } from './PWAInstallButton';
import { MakkahMadinahGallery } from './MakkahMadinahGallery';
import { normalizeArabic } from '../utils/arabicText';

export type ScreenId = 'home' | 'rituals' | 'counter' | 'duas' | 'guidance';
export type GuidanceTab = 'prohibitions' | 'mawaqit' | 'bag' | 'faq';

interface SearchResult {
  id: string;
  type: 'منسك' | 'ميقات' | 'دعاء' | 'سؤال' | 'خطأ شائع' | 'حالة طارئة';
  title: string;
  snippet: string;
  screen: ScreenId;
  sectionId?: string;
  guidanceTab?: GuidanceTab;
}

interface HomeScreenProps {
  tawafLap: number;
  saiLap: number;
  completedChecklistCount: number;
  totalChecklistCount: number;
  onNavigate: (
    screen: ScreenId,
    options?: {
      sectionId?: string;
      counterMode?: 'tawaf' | 'sai';
      guidanceTab?: GuidanceTab;
    }
  ) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  tawafLap,
  saiLap,
  completedChecklistCount,
  totalChecklistCount,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const searchResults = useMemo<SearchResult[]>(() => {
    const q = normalizeArabic(searchQuery);
    if (q.length < 2) return [];

    const results: SearchResult[] = [];

    for (const sec of UMRAH_SECTIONS) {
      const inTitle =
        normalizeArabic(sec.title).includes(q) || normalizeArabic(sec.summary).includes(q);
      const matchingStep = sec.steps.find(
        (st) =>
          normalizeArabic(st.title).includes(q) || normalizeArabic(st.description).includes(q)
      );
      if (inTitle || matchingStep) {
        results.push({
          id: `sec-${sec.id}`,
          type: 'منسك',
          title: sec.title,
          snippet: matchingStep ? matchingStep.title : sec.subtitle,
          screen: 'rituals',
          sectionId: sec.id,
        });
      }
    }

    for (const m of MIQATS) {
      if (
        normalizeArabic(m.name).includes(q) ||
        normalizeArabic(m.modernName).includes(q) ||
        normalizeArabic(m.forTravelersFrom).includes(q)
      ) {
        results.push({
          id: `miq-${m.id}`,
          type: 'ميقات',
          title: `ميقات ${m.name} (${m.modernName})`,
          snippet: m.forTravelersFrom,
          screen: 'guidance',
          guidanceTab: 'mawaqit',
        });
      }
    }

    for (const dua of DUAS_LIST) {
      if (
        normalizeArabic(dua.title).includes(q) ||
        normalizeArabic(dua.arabicText).includes(q) ||
        normalizeArabic(dua.occasion).includes(q)
      ) {
        results.push({
          id: `dua-${dua.id}`,
          type: 'دعاء',
          title: dua.title,
          snippet: dua.occasion,
          screen: 'duas',
        });
      }
    }

    for (const em of EMERGENCY_CASES) {
      if (
        normalizeArabic(em.title).includes(q) ||
        normalizeArabic(em.action).includes(q)
      ) {
        results.push({
          id: `em-${em.id}`,
          type: 'حالة طارئة',
          title: em.title,
          snippet: em.situation,
          screen: 'guidance',
          guidanceTab: 'faq',
        });
      }
    }

    for (const faq of FAQ_ITEMS) {
      if (normalizeArabic(faq.question).includes(q) || normalizeArabic(faq.answer).includes(q)) {
        results.push({
          id: `faq-${faq.id}`,
          type: 'سؤال',
          title: faq.question,
          snippet: faq.answer.slice(0, 85) + '...',
          screen: 'guidance',
          guidanceTab: 'faq',
        });
      }
    }

    for (const m of COMMON_MISTAKES) {
      if (
        normalizeArabic(m.mistake).includes(q) ||
        normalizeArabic(m.correction).includes(q)
      ) {
        results.push({
          id: `err-${m.id}`,
          type: 'خطأ شائع',
          title: m.mistake,
          snippet: m.correction.slice(0, 85) + '...',
          screen: 'guidance',
          guidanceTab: 'faq',
        });
      }
    }

    return results.slice(0, 8);
  }, [searchQuery]);

  const handleSelectResult = (res: SearchResult) => {
    setSearchQuery('');
    setSearchOpen(false);
    onNavigate(res.screen, {
      sectionId: res.sectionId,
      guidanceTab: res.guidanceTab,
    });
  };

  return (
    <div className="space-y-10 py-6 sm:py-10">
      {/* Hero Split */}
      <section className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
              رفيق المعتمر خطوة بخطوة · يعمل دون إنترنت
            </p>
            <h1 className="mt-2 font-amiri text-3xl font-bold leading-[1.3] text-[#114232] sm:text-5xl text-balance dark:text-[#F1EDE4]">
              دليل أمينة للعمرة
            </h1>
            <p className="mt-3 max-w-xl text-base leading-[1.85] text-[#38443E] dark:text-[#C5D1CA]">
              رفيقك العملي لإتمام مناسك العمرة بيسر وخشوع، منذ الاستعداد والميقات وحتى الطواف والسعي والتحلل، مع عداد ذكي للأشواط وأدعية مأثورة مقروءة ومسموعة.
            </p>

            {/* Primary Search Bar */}
            <div ref={searchContainerRef} className="relative mt-6">
              <label htmlFor="home-umrah-search" className="sr-only">
                البحث في المناسك والأدعية والمواقيت والأسئلة
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A655F] dark:text-[#9EB0A6]"
                  aria-hidden="true"
                />
                <input
                  id="home-umrah-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="ابحث عن منسك، ميقات، دعاء، أو مسألة طارئة..."
                  className="w-full min-h-[48px] rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] py-3 pr-10 pl-10 text-sm text-[#1A2420] placeholder-[#7A847E] focus:border-[#114232] focus:outline-none dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#F1EDE4] dark:placeholder-[#7E9287] dark:focus:border-[#D4AF6A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg text-[#5A655F] hover:text-[#1A2420]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {searchOpen && normalizeArabic(searchQuery).length >= 2 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-2 shadow-lg dark:border-[#23382F] dark:bg-[#13221C]">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-[#E4DDD0] dark:divide-[#23382F]">
                      {searchResults.map((res) => (
                        <li key={res.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectResult(res)}
                            className="flex min-h-[48px] w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-right transition-colors hover:bg-[#FAF8F4] dark:hover:bg-[#0C1713]"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#114232] dark:text-[#D4AF6A]">
                                {res.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                                {res.snippet}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-[#9E7630] shrink-0 dark:text-[#D4AF6A]">
                              {res.type}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3 py-4 text-center text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                      لم يُعثر على نتائج مطابقة لـ «{searchQuery}».
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Install PWA + Quick Counter Status */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('rituals', { sectionId: 'ihram' })}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#114232] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#0C3125] active:scale-[0.98] whitespace-nowrap shrink-0 dark:bg-[#1D6A50] dark:hover:bg-[#16543F]"
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>ابدأ العمرة الآن</span>
            </button>

            <PWAInstallButton />
          </div>
        </div>

        {/* Visual Masjid Al-Haram Card */}
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#114232] dark:border-[#23382F]">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_masjid_haram_1797521604250.jpg"
                alt="المسجد الحرام والكعبة المشرفة في سكينة الفجر"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[240px] items-center justify-center bg-gradient-to-br from-[#114232] to-[#0C1713] p-8 text-center">
                <p className="font-amiri text-3xl text-[#D4AF6A]">المسجد الحرام — مكة المكرمة</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1713]/85 via-[#0C1713]/25 to-transparent" />
            <div className="absolute bottom-5 right-5 left-5 text-[#FAF8F4]">
              <p className="font-amiri text-xl font-bold">
                ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾
              </p>
              <p className="mt-1 text-xs text-[#E5E0D5]">سورة البقرة · الآية ١٩٦</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Big Primary Navigation Buttons */}
      <section aria-labelledby="home-main-actions">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="home-main-actions" className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            الأقسام الرئيسية
          </h2>
          <span className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            اختر وجهتك بلمسة واحدة
          </span>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. ابدأ العمرة */}
          <button
            type="button"
            onClick={() => onNavigate('rituals', { sectionId: 'ihram' })}
            className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#114232] bg-[#114232] p-5 text-right text-[#FAF8F4] transition-transform active:scale-[0.98] hover:bg-[#0D3528] dark:border-[#23382F] dark:bg-[#174E3B] dark:hover:bg-[#1D6A50]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F4]/15 text-[#D4AF6A]">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowLeft className="h-4 w-4 text-[#D4AF6A] transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </div>
            <div className="mt-4">
              <p className="font-amiri text-2xl font-bold">ابدأ العمرة</p>
              <p className="mt-1 text-xs text-[#E5E0D5]">
                دليل المناسك المتسلسل خطوة بخطوة
              </p>
            </div>
          </button>

          {/* 2. الأدعية */}
          <button
            type="button"
            onClick={() => onNavigate('duas')}
            className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 text-right transition-colors active:scale-[0.98] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#13221C] dark:hover:border-[#D4AF6A]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#114232] dark:bg-[#0C1713] dark:text-[#D4AF6A]">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowLeft className="h-4 w-4 text-[#9E7630] transition-transform group-hover:-translate-x-1 dark:text-[#D4AF6A]" aria-hidden="true" />
            </div>
            <div className="mt-4">
              <p className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">الأدعية</p>
              <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                {DUAS_LIST.length} أذكار مقروءة ومسموعة حسب الركن
              </p>
            </div>
          </button>

          {/* 3. المواقيت */}
          <button
            type="button"
            onClick={() => onNavigate('guidance', { guidanceTab: 'mawaqit' })}
            className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 text-right transition-colors active:scale-[0.98] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#13221C] dark:hover:border-[#D4AF6A]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#9E7630] dark:bg-[#0C1713] dark:text-[#D4AF6A]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowLeft className="h-4 w-4 text-[#9E7630] transition-transform group-hover:-translate-x-1 dark:text-[#D4AF6A]" aria-hidden="true" />
            </div>
            <div className="mt-4">
              <p className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">المواقيت</p>
              <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                حدد ميقات إحرامك برًا وجوًا وخريطة المواقيت
              </p>
            </div>
          </button>

          {/* 4. الأسئلة الشائعة */}
          <button
            type="button"
            onClick={() => onNavigate('guidance', { guidanceTab: 'faq' })}
            className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 text-right transition-colors active:scale-[0.98] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#13221C] dark:hover:border-[#D4AF6A]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#114232] dark:bg-[#0C1713] dark:text-[#D4AF6A]">
                <HelpCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowLeft className="h-4 w-4 text-[#9E7630] transition-transform group-hover:-translate-x-1 dark:text-[#D4AF6A]" aria-hidden="true" />
            </div>
            <div className="mt-4">
              <p className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">الأسئلة الشائعة</p>
              <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                الحالات الطارئة، المحظورات، والأخطاء الشائعة
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 5-Step Live Umrah Journey Strip */}
      <section aria-labelledby="journey-tracker-heading" className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="journey-tracker-heading" className="font-amiri text-xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            مسار العمرة خطوة بخطوة
          </h2>
          <span className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            اضغط على أي ركن للانتقال الفوري
          </span>
        </div>

        <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-5">
          <button
            type="button"
            onClick={() => onNavigate('rituals', { sectionId: 'ihram' })}
            className="flex min-h-[68px] flex-col justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] p-3 text-right transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]"
          >
            <span className="font-mono-num text-xs font-bold text-[#9E7630] dark:text-[#D4AF6A]">٠١</span>
            <span className="text-xs font-semibold text-[#114232] dark:text-[#F1EDE4]">الإحرام والميقات</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('counter', { counterMode: 'tawaf' })}
            className={`flex min-h-[68px] flex-col justify-between rounded-xl border p-3 text-right transition-colors ${
              tawafLap === 7
                ? 'border-[#114232] bg-[#114232] text-[#FAF8F4] dark:border-[#1D6A50] dark:bg-[#1D6A50]'
                : 'border-[#E4DDD0] bg-[#FAF8F4] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]'
            }`}
          >
            <div className="flex w-full items-center justify-between font-mono-num text-xs">
              <span className={tawafLap === 7 ? 'text-[#D4AF6A]' : 'font-bold text-[#9E7630] dark:text-[#D4AF6A]'}>٠٢</span>
              <span>{tawafLap}/7</span>
            </div>
            <span className={`text-xs font-semibold ${tawafLap === 7 ? 'text-[#FAF8F4]' : 'text-[#114232] dark:text-[#F1EDE4]'}`}>
              الطواف بالبيت
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rituals', { sectionId: 'prayer-zamzam' })}
            className="flex min-h-[68px] flex-col justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] p-3 text-right transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]"
          >
            <span className="font-mono-num text-xs font-bold text-[#9E7630] dark:text-[#D4AF6A]">٠٣</span>
            <span className="text-xs font-semibold text-[#114232] dark:text-[#F1EDE4]">الركعتان وزمزم</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('counter', { counterMode: 'sai' })}
            className={`flex min-h-[68px] flex-col justify-between rounded-xl border p-3 text-right transition-colors ${
              saiLap === 7
                ? 'border-[#114232] bg-[#114232] text-[#FAF8F4] dark:border-[#1D6A50] dark:bg-[#1D6A50]'
                : 'border-[#E4DDD0] bg-[#FAF8F4] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]'
            }`}
          >
            <div className="flex w-full items-center justify-between font-mono-num text-xs">
              <span className={saiLap === 7 ? 'text-[#D4AF6A]' : 'font-bold text-[#9E7630] dark:text-[#D4AF6A]'}>٠٤</span>
              <span>{saiLap}/7</span>
            </div>
            <span className={`text-xs font-semibold ${saiLap === 7 ? 'text-[#FAF8F4]' : 'text-[#114232] dark:text-[#F1EDE4]'}`}>
              السعي بين الصفا والمروة
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rituals', { sectionId: 'halq-taqsir' })}
            className="col-span-2 sm:col-span-1 flex min-h-[68px] flex-col justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] p-3 text-right transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]"
          >
            <span className="font-mono-num text-xs font-bold text-[#9E7630] dark:text-[#D4AF6A]">٠٥</span>
            <span className="text-xs font-semibold text-[#114232] dark:text-[#F1EDE4]">الحلق أو التقصير</span>
          </button>
        </div>
      </section>

      {/* Interactive Counter Quick Access + Prohibitions & Checklist Strip */}
      <section className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
                المرافق التفاعلي أثناء النسك · حفظ تلقائي
              </p>
              <h3 className="mt-1 font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                العدّاد الذكي للطواف والسعي
              </h3>
              <p className="mt-1.5 text-sm text-[#5A655F] dark:text-[#9EB0A6]">
                احسب الأشواط السبعة بالاهتزاز والتنبيه الصوتي مع إبقاء الشاشة مضاءة ومؤقت الأشواط.
              </p>
            </div>
            <RotateCw className="h-6 w-6 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('counter', { counterMode: 'tawaf' })}
              className="flex min-h-[56px] items-center justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] px-4 py-3 text-right transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]"
            >
              <span className="text-sm font-semibold text-[#114232] dark:text-[#F1EDE4]">الطواف</span>
              <span className="font-mono-num text-base font-bold text-[#9E7630] dark:text-[#D4AF6A]">
                {tawafLap} / 7
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('counter', { counterMode: 'sai' })}
              className="flex min-h-[56px] items-center justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] px-4 py-3 text-right transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:border-[#D4AF6A]"
            >
              <span className="text-sm font-semibold text-[#114232] dark:text-[#F1EDE4]">السعي</span>
              <span className="font-mono-num text-base font-bold text-[#9E7630] dark:text-[#D4AF6A]">
                {saiLap} / 7
              </span>
            </button>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
                الجاهزية والمتابعة
              </p>
              <ShieldAlert className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono-num text-3xl font-bold text-[#114232] dark:text-[#D4AF6A]">
              {completedChecklistCount} / {totalChecklistCount}
            </p>
            <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              بنود التحقق المنجزة في مراحل العمرة
            </p>
          </div>

          <div className="mt-5 grid gap-2">
            <button
              type="button"
              onClick={() => onNavigate('guidance', { guidanceTab: 'prohibitions' })}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#114232] transition-colors hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#D4AF6A] dark:hover:bg-[#1A2F27]"
            >
              <span>مراجعة محظورات الإحرام</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guidance', { guidanceTab: 'bag' })}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#114232] transition-colors hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#D4AF6A] dark:hover:bg-[#1A2F27]"
            >
              <span>حقيبة المعتمر قبل السفر</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* PWA Install & Offline Readiness Banner */}
      <PWAStatusBanner />

      {/* Makkah & Madinah Landmarks Visual Gallery */}
      <MakkahMadinahGallery />
    </div>
  );
};
