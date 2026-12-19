import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, HelpCircle } from 'lucide-react';
import { COMMON_MISTAKES, FAQ_ITEMS, FaqItem } from '../data/faqAndMistakes';

export const MistakesAndFaqSection: React.FC = () => {
  const [faqCategory, setFaqCategory] = useState<'الكل' | FaqItem['category']>('الكل');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    faqCategory === 'الكل' ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === faqCategory);

  return (
    <section id="mistakes-qa" className="scroll-mt-24 border-t border-[#E4DDD0] py-12 dark:border-[#23382F]">
      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Common Mistakes Column */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            التنبيه والتصويب بالرفق والحكمة
          </p>
          <h2 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            الأخطاء الشائعة وتصحيحها
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            مقارنة عملية بين ممارسات يظنها بعض المعتمرين من السنة وبين الهدي النبوي الصحيح.
          </p>

          <div className="mt-6 space-y-4">
            {COMMON_MISTAKES.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]"
              >
                <div className="text-xs font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                  المرحلة: {item.stage}
                </div>
                <div className="mt-2 flex items-start gap-2.5 text-sm font-medium text-[#8C2D19] dark:text-[#F2A08D]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>الخطأ: {item.mistake}</span>
                </div>
                <div className="mt-3 flex items-start gap-2.5 border-t border-[#E4DDD0] pt-3 text-sm leading-relaxed text-[#114232] dark:border-[#23382F] dark:text-[#68C5A0]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-[#1A2420] dark:text-[#E5E0D5]">
                    <strong className="text-[#114232] dark:text-[#68C5A0]">الصواب: </strong>
                    {item.correction}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Q&A Column */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            فتاوى وأحكام عملية ميسرة
          </p>
          <h2 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            أسئلة وأجوبة عن مناسك العمرة
          </h2>

          {/* Filter Tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-1 rounded-lg bg-[#F2EFE9] p-1 dark:bg-[#13221C]">
            {(['الكل', 'أحكام عامة', 'الإحرام', 'الطواف والسعي', 'المرأة والمريض'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    faqCategory === cat
                      ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                      : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="mt-6 space-y-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] dark:border-[#23382F] dark:bg-[#13221C]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-right"
                  >
                    <div className="flex items-start gap-2.5">
                      <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                      <div>
                        <span className="text-sm font-semibold text-[#1A2420] dark:text-[#F1EDE4]">
                          {faq.question}
                        </span>
                        <div className="mt-1 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                          <span>{faq.category}</span>
                          {faq.hasDispute && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="text-[#9E7630] dark:text-[#D4AF6A]">
                                مسألة خلافية موثقة
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5A655F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#E4DDD0] px-5 py-4 text-sm leading-[1.85] text-[#38443E] dark:border-[#23382F] dark:text-[#C5D1CA]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
