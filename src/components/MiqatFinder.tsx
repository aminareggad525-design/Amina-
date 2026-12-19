import React, { useState } from 'react';
import { Navigation, Plane, Car } from 'lucide-react';
import { MIQATS, MAKKAH_RESIDENTS_NOTE } from '../data/miqatData';

interface OriginOption {
  id: string;
  label: string;
  miqatId: string;
}

const ORIGINS: OriginOption[] = [
  { id: 'madinah', label: 'المدينة المنورة وشمال المملكة', miqatId: 'dhul-hulaifah' },
  { id: 'egypt-levant-west', label: 'مصر، الشام، المغرب، أوروبا والأمريكتين', miqatId: 'al-juhfah' },
  { id: 'riyadh-gulf-east', label: 'الرياض، دول الخليج، وشرق آسيا', miqatId: 'qarn-al-manazil' },
  { id: 'yemen-south', label: 'اليمن وجنوب الجزيرة العربية', miqatId: 'yalamlam' },
  { id: 'iraq-northeast', label: 'العراق، إيران، وشمال شرق العالم الإسلامي', miqatId: 'dhat-irq' },
  { id: 'makkah', label: 'داخل مكة المكرمة حاليًا', miqatId: 'makkah-hill' },
];

export const MiqatFinder: React.FC = () => {
  const [originId, setOriginId] = useState<string>('madinah');
  const [travelMode, setTravelMode] = useState<'air' | 'land'>('air');

  const selectedOrigin = ORIGINS.find((o) => o.id === originId) || ORIGINS[0];
  const miqat = MIQATS.find((m) => m.id === selectedOrigin.miqatId);

  return (
    <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="flex flex-col gap-3 border-b border-[#E4DDD0] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#23382F]">
        <div className="flex items-center gap-2">
          <Navigation className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
          <h4 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
            محدّد الميقات الذكي حسب جهة سفرك
          </h4>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-[#F2EFE9] p-1 dark:bg-[#0C1713]">
          <button
            type="button"
            onClick={() => setTravelMode('air')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              travelMode === 'air'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] dark:text-[#9EB0A6]'
            }`}
          >
            <Plane className="h-3.5 w-3.5" aria-hidden="true" />
            <span>سفر جوًا</span>
          </button>
          <button
            type="button"
            onClick={() => setTravelMode('land')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              travelMode === 'land'
                ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                : 'text-[#5A655F] dark:text-[#9EB0A6]'
            }`}
          >
            <Car className="h-3.5 w-3.5" aria-hidden="true" />
            <span>سفر برًا</span>
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="origin-select" className="block text-xs font-medium text-[#5A655F] dark:text-[#9EB0A6]">
          اختر جهة قدومك إلى مكة المكرمة:
        </label>
        <select
          id="origin-select"
          value={originId}
          onChange={(e) => setOriginId(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[#D6CEBE] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1A2420] focus:border-[#114232] focus:outline-none dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#F1EDE4]"
        >
          {ORIGINS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 rounded-lg border border-[#E4DDD0] bg-[#FAF8F4] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
        {miqat ? (
          <div className="space-y-2 text-sm leading-relaxed">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                ميقاتك: {miqat.name} ({miqat.modernName})
              </p>
              <span className="font-mono-num text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                يبعد نحو {miqat.distanceKm} كم عن مكة
              </span>
            </div>
            <p className="text-xs text-[#38443E] dark:text-[#C5D1CA]">{miqat.notes}</p>
            <p className="border-t border-[#E4DDD0] pt-2 text-xs font-medium text-[#114232] dark:border-[#23382F] dark:text-[#68C5A0]">
              {travelMode === 'air'
                ? 'تنبيه السفر جوًا: ارتدِ ملابس الإحرام في المطار أو الطائرة قبل الإقلاع، وعند إعلان قائد الطائرة عن محاذاة الميقات انوِ العمرة ولبِّ فورًا ولا تؤخر النية إلى الهبوط في مطار جدة.'
                : 'تنبيه السفر برًا: اغتسل وتطيب والبس ثياب الإحرام في محطة الميقات، ثم انوِ الدخول في العمرة وابدأ التلبية عند المغادرة نحو مكة.'}
            </p>
          </div>
        ) : (
          <div className="space-y-1.5 text-sm leading-relaxed">
            <p className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
              {MAKKAH_RESIDENTS_NOTE.title}
            </p>
            <p className="text-xs leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
              {MAKKAH_RESIDENTS_NOTE.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
