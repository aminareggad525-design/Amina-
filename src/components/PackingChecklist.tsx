import React, { useEffect, useState } from 'react';
import { Briefcase, CheckSquare, RotateCcw, Square } from 'lucide-react';

interface PackingItem {
  id: string;
  category: 'الإحرام' | 'النظافة' | 'العبادة والتنقل';
  label: string;
  note: string;
}

const PACKING_ITEMS: PackingItem[] = [
  {
    id: 'pk-1',
    category: 'الإحرام',
    label: 'إزار ورداء (عدد ٢ احتياطًا)',
    note: 'للرجال، مع حزام لتثبيت الإزار وحفظ النقود والهاتف.',
  },
  {
    id: 'pk-2',
    category: 'الإحرام',
    label: 'ملابس واسعة ساترة مريحة للمشي',
    note: 'للنساء دون زينة ظاهرة أو نقاب مخيط أو قفازين.',
  },
  {
    id: 'pk-3',
    category: 'الإحرام',
    label: 'نعال أو صندل يظهر الكعبين والأصابع',
    note: 'مناسب للمشي الطويل في المطاف والمسعى.',
  },
  {
    id: 'pk-4',
    category: 'النظافة',
    label: 'صابون وغسول ومزيل عرق خالٍ تمامًا من العطر',
    note: 'ضروري أثناء الإحرام لتجنب محظور الطيب.',
  },
  {
    id: 'pk-5',
    category: 'النظافة',
    label: 'مقص صغير للتقصير (يُحمل في حقيبة الشحن بالطائرة)',
    note: 'أو الحلق لدى محلات الحلاقة المعتمدة قرب المروة.',
  },
  {
    id: 'pk-6',
    category: 'العبادة والتنقل',
    label: 'حقيبة قماشية خفيفة لحمل النعال داخل المسجد الحرام',
    note: 'تمنع ضياع الحذاء وتبقي يديك متفرغتين للدعاء.',
  },
  {
    id: 'pk-7',
    category: 'العبادة والتنقل',
    label: 'شاحن متنقل (Power Bank) ومظلة شمسية',
    note: 'مهمة عند الخروج وقت الظهيرة ومتابعة العدّاد.',
  },
  {
    id: 'pk-8',
    category: 'العبادة والتنقل',
    label: 'تثبيت تطبيق «دليل أمينة للعمرة» مسبقًا للعمل دون إنترنت',
    note: 'لتصفح الأذكار وعداد الأشواط دون الحاجة لشبكة.',
  },
];

export const PackingChecklist: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = localStorage.getItem('umrah_packing_bag');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('umrah_packing_bag', JSON.stringify(checked));
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => {
    setChecked({});
  };

  const doneCount = PACKING_ITEMS.filter((i) => checked[i.id]).length;

  return (
    <div className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="flex flex-col gap-3 border-b border-[#E4DDD0] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#23382F]">
        <div className="flex items-center gap-2.5">
          <Briefcase className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
          <div>
            <h2 className="font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
              حقيبة المعتمر قبل السفر
            </h2>
            <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              قائمة عملية لأهم المستلزمات الضرورية تُحفظ تلقائيًا على جهازك
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-num text-sm font-bold text-[#114232] dark:text-[#D4AF6A]">
            {doneCount} / {PACKING_ITEMS.length}
          </span>
          <button
            type="button"
            onClick={resetAll}
            disabled={doneCount === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#5A655F] hover:bg-[#F2EFE9] disabled:opacity-40 dark:border-[#23382F] dark:text-[#9EB0A6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>تفريغ</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {PACKING_ITEMS.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`flex min-h-[64px] items-start gap-3 rounded-xl border p-4 text-right transition-colors ${
                isChecked
                  ? 'border-[#114232]/30 bg-[#FAF8F4] dark:border-[#23382F] dark:bg-[#0C1713]'
                  : 'border-[#E4DDD0] bg-[#FFFFFF] hover:bg-[#FAF8F4] dark:border-[#23382F] dark:bg-[#13221C] dark:hover:bg-[#182B24]'
              }`}
            >
              {isChecked ? (
                <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#114232] dark:text-[#68C5A0]" aria-hidden="true" />
              ) : (
                <Square className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
              )}
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isChecked
                      ? 'line-through text-[#5A655F] dark:text-[#7E9287]'
                      : 'text-[#1A2420] dark:text-[#F1EDE4]'
                  }`}
                >
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                  {item.category} · {item.note}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
