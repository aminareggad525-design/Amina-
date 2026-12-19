import React, { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import {
  PROJECT_DOCUMENT_SUBTITLE,
  PROJECT_DOCUMENT_TITLE,
  PROJECT_SECTIONS,
  generateCopyableProjectMarkdown,
} from '../data/projectDocument';
import { copyToClipboard } from '../utils/arabicText';

export const ProjectBlueprintView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    const text = generateCopyableProjectMarkdown();
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="project-blueprint" className="scroll-mt-24 border-t border-[#E4DDD0] py-12 dark:border-[#23382F]">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            التصور المعماري والمحتوى الكامل للتطبيق · قابل للنسخ والاستخدام المباشر
          </p>
          <h2 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            {PROJECT_DOCUMENT_TITLE}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            {PROJECT_DOCUMENT_SUBTITLE}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-2 rounded-lg bg-[#114232] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#0C3125] whitespace-nowrap shrink-0 dark:bg-[#1D6A50] dark:hover:bg-[#16543F]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>تم نسخ الوثيقة كاملة</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>نسخ وثيقة المشروع كاملة</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#1A2420] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap shrink-0 dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#F1EDE4] dark:hover:bg-[#1B3128]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>طباعة الوثيقة</span>
          </button>
        </div>
      </div>

      {/* Editorial Document Grid */}
      <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#23382F] dark:bg-[#13221C]">
        <div className="mx-auto max-w-4xl space-y-10">
          {PROJECT_SECTIONS.map((sec, idx) => (
            <div
              key={sec.id}
              className={
                idx !== 0 ? 'border-t border-[#E4DDD0] pt-8 dark:border-[#23382F]' : ''
              }
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono-num text-sm font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3 className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                  {sec.title}
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-[15px] leading-[1.85] text-[#1A2420] dark:text-[#E5E0D5]">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E7630] dark:bg-[#D4AF6A]" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
