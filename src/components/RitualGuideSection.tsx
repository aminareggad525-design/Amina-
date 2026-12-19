import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  Square,
  Scale,
  ChevronLeft,
  ChevronRight,
  Type,
  RotateCw,
} from 'lucide-react';
import { UMRAH_SECTIONS, UmrahSection } from '../data/umrahSections';
import { MiqatDiagram, SaiDiagram, TawafDiagram } from './RitualDiagrams';
import { MiqatFinder } from './MiqatFinder';

interface RitualGuideSectionProps {
  activeSectionId: string;
  onSelectSection: (id: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  onOpenCounter?: (mode: 'tawaf' | 'sai') => void;
}

const CORE_PILLAR_CARDS = [
  {
    id: 'preparation',
    step: '٠١',
    title: 'الاستعداد قبل السفر',
    ruling: 'التهيئة والنية',
    brief: 'إخلاص النية، التوبة، تجهيز ثياب الإحرام، والتفقه في النسك.',
  },
  {
    id: 'ihram',
    step: '٠٢',
    title: 'الإحرام والميقات',
    ruling: 'ركن العمرة الأول',
    brief: 'الغسل والتطيب، لبس الإزار والرداء، عقد النية والتلبية عند الميقات.',
  },
  {
    id: 'tawaf',
    step: '٠٣',
    title: 'الطواف (٧ أشواط)',
    ruling: 'ركن',
    brief: 'سبعة أشواط حول الكعبة تبدأ من الحجر الأسود وتنتهي إليه.',
  },
  {
    id: 'prayer-zamzam',
    step: '٠٤',
    title: 'ركعتا الطواف وماء زمزم',
    ruling: 'سنة مؤكدة',
    brief: 'صلاة ركعتين خلف المقام أو في المسجد الحرام ثم الشرب من زمزم.',
  },
  {
    id: 'sai',
    step: '٠٥',
    title: 'السعي (٧ أشواط)',
    ruling: 'ركن',
    brief: 'سبعة أشواط بين الصفا والمروة تبدأ بالصفا وتنتهي بالمروة.',
  },
  {
    id: 'halq-taqsir',
    step: '٠٦',
    title: 'الحلق أو التقصير',
    ruling: 'واجب / ركن',
    brief: 'حلق أو تقصير جميع الرأس للرجل وتقصير قدر أنملة للمرأة للتحلل.',
  },
];

export const RitualGuideSection: React.FC<RitualGuideSectionProps> = ({
  activeSectionId,
  onSelectSection,
  checkedItems,
  onToggleCheck,
  onOpenCounter,
}) => {
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>(() => {
    if (typeof window === 'undefined') return 'normal';
    const saved = localStorage.getItem('umrah_font_scale');
    return saved === 'large' || saved === 'xlarge' ? saved : 'normal';
  });

  useEffect(() => {
    localStorage.setItem('umrah_font_scale', fontScale);
  }, [fontScale]);

  const proseSizeClass =
    fontScale === 'xlarge'
      ? 'text-lg leading-[2]'
      : fontScale === 'large'
      ? 'text-base leading-[1.95]'
      : 'text-[15px] leading-[1.85]';

  const activeIndex = Math.max(
    0,
    UMRAH_SECTIONS.findIndex((s) => s.id === activeSectionId)
  );
  const section: UmrahSection = UMRAH_SECTIONS[activeIndex] || UMRAH_SECTIONS[0];

  const handleSelectCard = (id: string) => {
    onSelectSection(id);
    const detailEl = document.getElementById('ritual-detail-panel');
    if (detailEl && window.innerWidth < 1024) {
      detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      onSelectSection(UMRAH_SECTIONS[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex < UMRAH_SECTIONS.length - 1) {
      onSelectSection(UMRAH_SECTIONS[activeIndex + 1].id);
    }
  };

  return (
    <section id="rituals" className="py-6 sm:py-10">
      {/* Header + Font Control */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            الدليل المتسلسل خطوة بخطوة · وفق الكتاب والسنة
          </p>
          <h1 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            مناسك العمرة خطوة بخطوة
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#5A655F] dark:text-[#9EB0A6]">
            اضغط على أي ركن من البطاقات المتسلسلة لعرض شرحه الكامل والأدلة الشرعية وقائمة التحقق الخاصة به.
          </p>
        </div>

        <div className="flex items-center gap-1.5 self-start rounded-lg border border-[#E4DDD0] bg-[#FFFFFF] p-1 dark:border-[#23382F] dark:bg-[#13221C]">
          <span className="inline-flex items-center gap-1 px-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>حجم الخط:</span>
          </span>
          {(
            [
              { id: 'normal', label: 'عادي' },
              { id: 'large', label: 'كبير' },
              { id: 'xlarge', label: 'مكبّر' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFontScale(opt.id)}
              className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                fontScale === opt.id
                  ? 'bg-[#114232] text-[#FAF8F4] dark:bg-[#1D6A50]'
                  : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sequential Pillar Cards Grid */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CORE_PILLAR_CARDS.map((card) => {
          const isActive = card.id === section.id;
          const matchingSec = UMRAH_SECTIONS.find((s) => s.id === card.id);
          const doneCount = matchingSec
            ? matchingSec.checklistItems.filter((c) => checkedItems[c.id]).length
            : 0;
          const totalCount = matchingSec ? matchingSec.checklistItems.length : 0;

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleSelectCard(card.id)}
              className={`flex min-h-[112px] flex-col justify-between rounded-2xl border p-4 text-right transition-colors ${
                isActive
                  ? 'border-[#114232] bg-[#114232] text-[#FAF8F4] dark:border-[#D4AF6A] dark:bg-[#174E3B]'
                  : 'border-[#E4DDD0] bg-[#FFFFFF] text-[#1A2420] hover:border-[#114232] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#F1EDE4] dark:hover:border-[#D4AF6A]'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2 text-xs">
                <span
                  className={`font-mono-num font-bold ${
                    isActive ? 'text-[#D4AF6A]' : 'text-[#9E7630] dark:text-[#D4AF6A]'
                  }`}
                >
                  {card.step} · {card.ruling}
                </span>
                <span
                  className={`font-mono-num ${
                    isActive ? 'text-[#E5E0D5]' : 'text-[#5A655F] dark:text-[#9EB0A6]'
                  }`}
                >
                  {doneCount}/{totalCount}
                </span>
              </div>

              <div className="mt-2">
                <h2 className="font-amiri text-xl font-bold">{card.title}</h2>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isActive ? 'text-[#E5E0D5]' : 'text-[#5A655F] dark:text-[#9EB0A6]'
                  }`}
                >
                  {card.brief}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full Index + Detailed Pillar View */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <aside className="lg:col-span-4 rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-4 dark:border-[#23382F] dark:bg-[#13221C]">
          <div className="mb-3 flex items-center justify-between border-b border-[#E4DDD0] pb-3 dark:border-[#23382F]">
            <span className="text-xs font-semibold text-[#114232] dark:text-[#D4AF6A]">
              فهرس الأبواب الكامل (١–١٠)
            </span>
            <span className="font-mono-num text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              {activeIndex + 1} / {UMRAH_SECTIONS.length}
            </span>
          </div>

          <nav aria-label="أقسام مناسك العمرة" className="space-y-1">
            {UMRAH_SECTIONS.map((item) => {
              const isActive = item.id === section.id;
              const completedCount = item.checklistItems.filter((c) => checkedItems[c.id]).length;
              const totalCount = item.checklistItems.length;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectCard(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-right transition-colors ${
                    isActive
                      ? 'bg-[#114232] text-[#FAF8F4] dark:bg-[#1D6A50]'
                      : 'text-[#1A2420] hover:bg-[#F2EFE9] dark:text-[#E5E0D5] dark:hover:bg-[#1A2F27]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono-num text-xs shrink-0 ${
                        isActive ? 'text-[#D4AF6A]' : 'text-[#9E7630] dark:text-[#D4AF6A]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="truncate text-sm font-medium">{item.shortTitle}</span>
                  </div>

                  <span
                    className={`font-mono-num text-[11px] shrink-0 ${
                      isActive ? 'text-[#D4AF6A]' : 'text-[#5A655F] dark:text-[#9EB0A6]'
                    }`}
                  >
                    {completedCount}/{totalCount}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Canvas */}
        <div id="ritual-detail-panel" className="lg:col-span-8 space-y-8 scroll-mt-20">
          <article className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#23382F] dark:bg-[#13221C]">
            {/* Chapter Kicker & Title */}
            <div className="border-b border-[#E4DDD0] pb-6 dark:border-[#23382F]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                  <span className="font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                    الباب {section.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{section.subtitle}</span>
                </div>

                {onOpenCounter && (section.id === 'tawaf' || section.id === 'sai') && (
                  <button
                    type="button"
                    onClick={() => onOpenCounter(section.id as 'tawaf' | 'sai')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#114232] px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#0C3125] whitespace-nowrap dark:bg-[#1D6A50] dark:hover:bg-[#16543F]"
                  >
                    <RotateCw className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>
                      {section.id === 'tawaf'
                        ? 'افتح عداد الطواف (٧ أشواط)'
                        : 'افتح عداد السعي (٧ أشواط)'}
                    </span>
                  </button>
                )}
              </div>

              <h3 className="mt-2 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                {section.title}
              </h3>

              <p className={`mt-3 text-[#1A2420] dark:text-[#E5E0D5] ${proseSizeClass}`}>
                {section.summary}
              </p>

              {section.quranVerse && (
                <div className="mt-5 rounded-xl bg-[#FAF8F4] px-5 py-4 text-center dark:bg-[#0C1713]">
                  <p className="font-amiri text-xl leading-loose text-[#114232] dark:text-[#D4AF6A]">
                    {section.quranVerse.ayah}
                  </p>
                  <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                    {section.quranVerse.surah}
                  </p>
                </div>
              )}
            </div>

            {/* Clarifying Images */}
            {section.image && (
              <div
                className={`mt-6 grid gap-4 ${
                  section.secondaryImage ? 'sm:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                <figure>
                  {!imgError[section.id] ? (
                    <img
                      src={section.image}
                      alt={section.imageCaption || section.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError((prev) => ({ ...prev, [section.id]: true }))}
                      className="h-60 w-full rounded-xl border border-[#E4DDD0] object-cover dark:border-[#23382F]"
                    />
                  ) : (
                    <div className="flex h-48 w-full flex-col items-center justify-center rounded-xl border border-[#E4DDD0] bg-[#F2EFE9] p-6 text-center dark:border-[#23382F] dark:bg-[#0C1713]">
                      <BookOpen className="h-8 w-8 text-[#9E7630]" aria-hidden="true" />
                      <p className="mt-2 font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
                        {section.title}
                      </p>
                    </div>
                  )}
                  {section.imageCaption && (
                    <figcaption className="mt-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                      {section.imageCaption}
                    </figcaption>
                  )}
                </figure>

                {section.secondaryImage && (
                  <figure>
                    {!imgError[`${section.id}-sec`] ? (
                      <img
                        src={section.secondaryImage}
                        alt={section.secondaryImageCaption || section.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgError((prev) => ({ ...prev, [`${section.id}-sec`]: true }))
                        }
                        className="h-60 w-full rounded-xl border border-[#E4DDD0] object-cover dark:border-[#23382F]"
                      />
                    ) : (
                      <div className="flex h-48 w-full flex-col items-center justify-center rounded-xl border border-[#E4DDD0] bg-[#F2EFE9] p-6 text-center dark:border-[#23382F] dark:bg-[#0C1713]">
                        <BookOpen className="h-8 w-8 text-[#9E7630]" aria-hidden="true" />
                      </div>
                    )}
                    {section.secondaryImageCaption && (
                      <figcaption className="mt-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                        {section.secondaryImageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            )}

            {/* Sub-steps */}
            <div className="mt-8 space-y-6">
              {section.steps.map((step, index) => (
                <div
                  key={step.id}
                  className={
                    index !== 0 ? 'border-t border-[#E4DDD0] pt-6 dark:border-[#23382F]' : ''
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-amiri text-xl font-bold text-[#1A2420] dark:text-[#F1EDE4]">
                      {index + 1}. {step.title}
                    </h4>
                    <span className="text-xs font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                      الحكم: {step.ruling}
                    </span>
                  </div>

                  <p className={`mt-2 text-[#38443E] dark:text-[#C5D1CA] ${proseSizeClass}`}>
                    {step.description}
                  </p>

                  {step.evidence && (
                    <div className="mt-3 rounded-xl bg-[#FAF8F4] px-4 py-3 text-sm dark:bg-[#0C1713]">
                      <p className="font-amiri text-base leading-relaxed text-[#114232] dark:text-[#D4AF6A]">
                        {step.evidence.text}
                      </p>
                      <p className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                        المصدر: {step.evidence.source}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Diagrams & Smart Miqat Finder */}
            {section.diagramType === 'miqat' && (
              <div className="mt-8 space-y-6">
                <MiqatFinder />
                <MiqatDiagram />
              </div>
            )}
            {section.diagramType === 'tawaf' && (
              <div className="mt-8 space-y-3">
                <TawafDiagram currentLap={1} />
              </div>
            )}
            {section.diagramType === 'sai' && (
              <div className="mt-8 space-y-3">
                <SaiDiagram currentLap={1} />
              </div>
            )}

            {/* Fiqh Differences Scholarly Panel */}
            {section.fiqhDifferences.length > 0 && (
              <div className="mt-8 border-t border-[#E4DDD0] pt-8 dark:border-[#23382F]">
                <div className="mb-4 flex items-center gap-2">
                  <Scale className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                  <h4 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                    مسائل فيها خلاف فقهي معتبر
                  </h4>
                </div>
                <p className="mb-4 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                  تُعرض الآراء الاجتهادية بأمانة علمية دون تقديم مسألة خلافية على أنها إجماع:
                </p>

                <div className="space-y-4">
                  {section.fiqhDifferences.map((diff, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] p-4 dark:border-[#23382F] dark:bg-[#0C1713]"
                    >
                      <h5 className="font-amiri text-lg font-bold text-[#1A2420] dark:text-[#F1EDE4]">
                        {diff.issue}
                      </h5>
                      <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-[#114232] dark:text-[#68C5A0]">
                            القول الأول / الجمهور:{' '}
                          </dt>
                          <dd className="inline text-[#38443E] dark:text-[#C5D1CA]">
                            {diff.majorityView}
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                            القول الآخر:{' '}
                          </dt>
                          <dd className="inline text-[#38443E] dark:text-[#C5D1CA]">
                            {diff.otherViews}
                          </dd>
                        </div>
                        <div className="border-t border-[#E4DDD0] pt-2 dark:border-[#23382F]">
                          <dt className="inline font-semibold text-[#1A2420] dark:text-[#F1EDE4]">
                            الخلاصة العملية:{' '}
                          </dt>
                          <dd className="inline text-[#38443E] dark:text-[#C5D1CA]">
                            {diff.practicalSummary}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section Checklist */}
            <div className="mt-8 border-t border-[#E4DDD0] pt-6 dark:border-[#23382F]">
              <h4 className="text-sm font-semibold text-[#114232] dark:text-[#D4AF6A]">
                قائمة التحقق لهذه المرحلة
              </h4>
              <div className="mt-3 space-y-2">
                {section.checklistItems.map((chk) => {
                  const checked = !!checkedItems[chk.id];
                  return (
                    <button
                      key={chk.id}
                      type="button"
                      onClick={() => onToggleCheck(chk.id)}
                      className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] px-4 py-3 text-right text-sm transition-colors hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#0C1713] dark:hover:bg-[#192D25]"
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 shrink-0 text-[#114232] dark:text-[#68C5A0]" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                      )}
                      <span
                        className={
                          checked
                            ? 'line-through text-[#5A655F] dark:text-[#7E9287]'
                            : 'text-[#1A2420] dark:text-[#F1EDE4]'
                        }
                      >
                        {chk.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter Pagination */}
            <div className="mt-8 flex items-center justify-between border-t border-[#E4DDD0] pt-5 dark:border-[#23382F]">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6CEBE] px-4 py-2 text-xs font-medium text-[#1A2420] transition-colors hover:bg-[#F2EFE9] disabled:opacity-40 whitespace-nowrap dark:border-[#23382F] dark:text-[#F1EDE4] dark:hover:bg-[#1C3229]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                <span>الباب السابق</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === UMRAH_SECTIONS.length - 1}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#114232] px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#0C3125] disabled:opacity-40 whitespace-nowrap dark:bg-[#1D6A50] dark:hover:bg-[#16543F]"
              >
                <span>الباب التالي</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
