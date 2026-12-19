import React from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldAlert,
  HelpCircle,
  UserCheck,
  Users,
} from 'lucide-react';
import { EMERGENCY_CASES } from '../data/emergencyCases';
import { MIQATS, MAKKAH_RESIDENTS_NOTE } from '../data/miqatData';
import { MiqatFinder } from './MiqatFinder';
import { QiblaFinder } from './QiblaFinder';
import { PackingChecklist } from './PackingChecklist';
import { MiqatDiagram } from './RitualDiagrams';
import { MistakesAndFaqSection } from './MistakesAndFaqSection';
import type { GuidanceTab } from './HomeScreen';

interface GuidanceScreenProps {
  activeTab: GuidanceTab;
  onTabChange: (tab: GuidanceTab) => void;
}

const PROHIBITION_GROUPS = [
  {
    id: 'all',
    title: 'محظورات تشمل الرجال والنساء',
    icon: ShieldAlert,
    items: [
      'إزالة الشعر من الرأس أو سائر البدن بالحلق أو القص أو النتف.',
      'تقليم الأظافر من اليدين أو القدمين (إلا إن انكسر ظفر وآذاه فيزيل المؤذي فقط).',
      'استعمال الطيب والعطور في البدن أو الثياب بعد عقد نية الإحرام.',
      'قتل صيد البر الوحشي أو الإعانة على صيده.',
      'عقد النكاح لنفسه أو لغيره، أو الجماع ومقدماته بشهوة.',
    ],
  },
  {
    id: 'men',
    title: 'محظورات خاصة بالرجال فقط',
    icon: UserCheck,
    items: [
      'لبس المخيط المفصّل على هيئة الجسم أو العضو كالقميص والسروال والجوارب والخفين.',
      'تغطية الرأس بملاصق كالعمامة والطاقية والقبعة، أما الاستظلال بالمظلة وسقف السيارة فجائز.',
    ],
  },
  {
    id: 'women',
    title: 'محظورات خاصة بالنساء فقط',
    icon: Users,
    items: [
      'لبس النقاب (البرقع المفصّل على الوجه بفتحتين للعينين).',
      'لبس القفازين في اليدين، ولها أن تسدل خمارها على وجهها عند مرور الرجال الأجانب دون نقاب.',
    ],
  },
];

const PERMITTED_ITEMS = [
  'الاغتسال بالماء وتبديل الإزار والرداء متى اتسخا.',
  'استخدام الصابون والمناديل غير المعطرة.',
  'لبس الساعة والنظارة الطبية وحزام حفظ النفقة وسماعة الهاتف.',
  'حمل المظلة الشمسية وحمل الحقائب على الكتف.',
  'تغطية الجسد باللحاف أثناء النوم مع كشف الرأس للرجل.',
];

const HARAMAIN_CONTACTS = [
  {
    number: '1966',
    title: 'العناية بالضيوف وخدمات الحرمين الشريفين',
    detail: 'للاستفسارات الميدانية والإبلاغ عن المفقودات وطلب المساعدة داخل المسجد الحرام.',
  },
  {
    number: '997',
    title: 'الإسعاف والطوارئ الطبية (الهلال الأحمر)',
    detail: 'عند الإجهاد الحراري أو حالات الإعياء المفاجئة في المطاف أو المسعى.',
  },
  {
    number: '911',
    title: 'مركز العمليات الأمنية الموحد',
    detail: 'للبلاغات والطوارئ العامة في منطقة مكة المكرمة.',
  },
];

export const GuidanceScreen: React.FC<GuidanceScreenProps> = ({ activeTab, onTabChange }) => {
  return (
    <section className="py-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            الفقه الميسّر والمواقيت والقبلة والإرشاد الميداني
          </p>
          <h1 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            الإرشادات والمحظورات والمواقيت
          </h1>
        </div>

        {/* Segmented Sub-navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-xl bg-[#F2EFE9] p-1 dark:bg-[#13221C]">
          <button
            type="button"
            onClick={() => onTabChange('prohibitions')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'prohibitions'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
            }`}
          >
            المحظورات
          </button>
          <button
            type="button"
            onClick={() => onTabChange('mawaqit')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'mawaqit'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
            }`}
          >
            المواقيت والقبلة
          </button>
          <button
            type="button"
            onClick={() => onTabChange('bag')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bag'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
            }`}
          >
            حقيبة المعتمر
          </button>
          <button
            type="button"
            onClick={() => onTabChange('faq')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'faq'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
            }`}
          >
            الطوارئ والفتاوى
          </button>
        </div>
      </div>

      {/* Tab 1: Prohibitions */}
      {activeTab === 'prohibitions' && (
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-3">
            {PROHIBITION_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <article
                  key={group.id}
                  className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]"
                >
                  <div className="flex items-center gap-2.5 border-b border-[#E4DDD0] pb-3 dark:border-[#23382F]">
                    <Icon className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                    <h2 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                      {group.title}
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                    {group.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono-num text-xs font-bold text-[#9E7630] dark:text-[#D4AF6A] mt-1">
                          {idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-7 rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
              <div className="flex items-center gap-2 border-b border-[#E4DDD0] pb-3 dark:border-[#23382F]">
                <CheckCircle2 className="h-5 w-5 text-[#114232] dark:text-[#68C5A0]" aria-hidden="true" />
                <h2 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                  أمور مباحة يظنها بعض المعتمرين محظورة
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                {PERMITTED_ITEMS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#114232] dark:text-[#68C5A0]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 rounded-2xl border border-[#E4DDD0] bg-[#FAF8F4] p-6 dark:border-[#23382F] dark:bg-[#0C1713]">
              <h2 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                حكم من ارتكب محظورًا ناسيًا أو جاهلًا
              </h2>
              <p className="mt-3 text-sm leading-[1.9] text-[#38443E] dark:text-[#C5D1CA]">
                من لبس المخيط أو تغطى رأسه أو تطيّب ناسيًا أو جاهلًا بالحكم: فلا إثم عليه ولا فدية على القول الراجح، ويجب عليه المبادرة بإزالة المحظور فور تذكره أو علمه (كخلع القميص أو غسل الطيب).
              </p>
              <p className="mt-3 border-t border-[#E4DDD0] pt-3 text-xs text-[#5A655F] dark:border-[#23382F] dark:text-[#9EB0A6]">
                قال الله تعالى: ﴿رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا﴾.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Mawaqit & Qibla */}
      {activeTab === 'mawaqit' && (
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <MiqatFinder />
            </div>
            <div className="lg:col-span-6">
              <QiblaFinder />
            </div>
          </div>

          <MiqatDiagram />

          <div>
            <h2 className="mb-4 font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
              المواقيت المكانية الخمسة
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MIQATS.map((m) => (
                <article
                  key={m.id}
                  className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]"
                >
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DDD0] pb-2.5 dark:border-[#23382F]">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                      <h3 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                        {m.name}
                      </h3>
                    </div>
                    <span className="font-mono-num text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                      {m.distanceKm} كم
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[#1A2420] dark:text-[#F1EDE4]">
                    {m.modernName} · {m.direction}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                    {m.forTravelersFrom}
                  </p>
                  <p className="mt-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">{m.notes}</p>
                </article>
              ))}

              <article className="rounded-2xl border border-[#E4DDD0] bg-[#FAF8F4] p-5 dark:border-[#23382F] dark:bg-[#0C1713]">
                <h3 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                  {MAKKAH_RESIDENTS_NOTE.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                  {MAKKAH_RESIDENTS_NOTE.description}
                </p>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Pilgrim Packing Bag */}
      {activeTab === 'bag' && <PackingChecklist />}

      {/* Tab 4: Emergency Cases, Haramain Services & FAQs */}
      {activeTab === 'faq' && (
        <div className="space-y-10">
          {/* Haramain Service Numbers */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5 text-[#114232] dark:text-[#D4AF6A]" aria-hidden="true" />
              <h2 className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                أرقام الخدمات والطوارئ داخل الحرمين
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {HARAMAIN_CONTACTS.map((c) => (
                <a
                  key={c.number}
                  href={`tel:${c.number}`}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#114232] dark:border-[#23382F] dark:bg-[#13221C] dark:hover:border-[#D4AF6A]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-num text-2xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                      {c.number}
                    </span>
                    <span className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
                      اتصال مباشر
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#1A2420] dark:text-[#F1EDE4]">
                    {c.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
                    {c.detail}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Emergency Fiqh Situations */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <AlertOctagon className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
              <h2 className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                إرشادات مختصرة للحالات الطارئة
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {EMERGENCY_CASES.map((em) => (
                <article
                  key={em.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]"
                >
                  <div>
                    <div className="flex items-start gap-2">
                      <HelpCircle className="mt-1 h-4 w-4 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                      <h3 className="font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
                        {em.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#5A655F] dark:text-[#9EB0A6]">
                      الموقف: {em.situation}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1A2420] dark:text-[#E5E0D5]">
                      <strong className="text-[#114232] dark:text-[#68C5A0]">الحل الشرعي: </strong>
                      {em.action}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[#E4DDD0] pt-2.5 text-xs text-[#5A655F] dark:border-[#23382F] dark:text-[#9EB0A6]">
                    {em.rulingNote}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <MistakesAndFaqSection />
        </div>
      )}
    </section>
  );
};
