import React, { useEffect, useState } from 'react';
import { Compass, MapPin, Maximize2, X } from 'lucide-react';

interface LandmarkCard {
  id: string;
  city: 'makkah' | 'madinah';
  cityLabel: string;
  title: string;
  subtitle: string;
  image: string;
  explanation: string;
  keyPoints: string[];
}

const LANDMARKS: LandmarkCard[] = [
  {
    id: 'kaaba-landmarks',
    city: 'makkah',
    cityLabel: 'مكة المكرمة',
    title: 'معالم الكعبة المشرفة والمطاف',
    subtitle: 'توضيح بصري لمواضع البدء والانتهاء في الطواف',
    image: '/src/assets/images/makkah_kaaba_landmarks_1797522501053.jpg',
    explanation:
      'يُظهر المشهد النهاري للمطاف أبرز المعالم التي يحتاج المعتمر لمعرفتها قبل الطواف: الجدار نصف الدائري (حِجر إسماعيل) الذي يجب الطواف من خارجه، والمقصورة الذهبية لمقام إبراهيم حيث يُسن التوجه نحوه لصلاة ركعتي الطواف، وركن الحجر الأسود الذي تبدأ وتنتهي عنده كل دورة.',
    keyPoints: [
      'حجر إسماعيل: جزء من البيت، فيُطاف من خارج جداره لا من داخله.',
      'الحجر الأسود: نقطة بداية الشوط ونهايته؛ يُستلم أو يُشار إليه بالتكبير.',
      'مقام إبراهيم: موضع يُتخذ قبلة لصلاة ركعتي الطواف في أي مكان متيسر من المسجد.',
    ],
  },
  {
    id: 'ihram-idtiba',
    city: 'makkah',
    cityLabel: 'مكة المكرمة · صفة الإحرام',
    title: 'توضيح لباس الإحرام وصفة الاضطباع للرجل',
    subtitle: 'التمييز العملي بين هيئة الإحرام المعتادة وهيئة الاضطباع في الطواف',
    image: '/src/assets/images/ihram_visual_diagram_1797522502788.jpg',
    explanation:
      'تُوضح الصورة الترتيب الصحيح للرداء والإزار غير المخيطين للرجل، وكيفية تطبيق سنة «الاضطباع» بجعل وسط الرداء تحت الإبط الأيمن وطرفيه على الكتف الأيسر أثناء أشواط الطواف السبعة فقط، مع ارتداء نعلين يكشفان الكعبين.',
    keyPoints: [
      'في الإحرام والسعي والصلاة: يغطي الرجل كلا كتفيه بالرداء.',
      'في الطواف فقط: يكشف الرجل كتفه الأيمن (الاضطباع) ثم يغطيه فور انتهاء الطواف.',
      'النعل: يُلبس ما يظهر منه ظاهر القدم والكعبان.',
    ],
  },
  {
    id: 'safa-marwa-gallery',
    city: 'makkah',
    cityLabel: 'مكة المكرمة · المسعى',
    title: 'المسعى الشريف بين الصفا والمروة والعلمان الأخضران',
    subtitle: 'توضيح مسار السعي ومنطقة الهرولة للرجال',
    image: '/src/assets/images/safa_marwa_masaa_1797521606200.jpg',
    explanation:
      'يمتد المسعى بين جبلي الصفا والمروة في أروقة فسيحة متعددة الطوابق، وتُميَّز منطقة «بطن الوادي» في السقف والعمودين بإضاءة خضراء واضحة تنبّه الرجال إلى موضع الهرولة (الإسراع المعتدل دون إيذاء) في كل شوط من الأشواط السبعة.',
    keyPoints: [
      'البداية من الصفا، والذهاب للمروة شوط، والعودة للصفا شوط.',
      'الضوء الأخضر يحدد بداية ونهاية موضع الهرولة للرجال فقط.',
      'تمشي المرأة مشيتها المعتادة في جميع المسعى.',
    ],
  },
  {
    id: 'zamzam-gallery',
    city: 'makkah',
    cityLabel: 'مكة المكرمة · زمزم',
    title: 'ماء زمزم المبارك بعد ركعتي الطواف',
    subtitle: 'الشرب والتضلع والدعاء اقتداءً بهدي النبي ﷺ',
    image: '/src/assets/images/zamzam_well_hospitality_1797522503425.jpg',
    explanation:
      'بعد أداء ركعتي الطواف يُستحب التوجه لشرب ماء زمزم المتاح عبر حافظات مخصصة في أرجاء المسجد الحرام، والتضلع منه مع استحضار النية الصالحة والدعاء بما يفتح الله على المعتمر من خيري الدنيا والآخرة.',
    keyPoints: [
      'الشرب ثلاثًا جالسًا أو قائمًا حسب التيسير، والتنفس خارج الإناء.',
      'الاستكثار من الدعاء الصادق؛ لحديث: «ماء زمزم لما شُرب له».',
    ],
  },
  {
    id: 'madinah-nabawi',
    city: 'madinah',
    cityLabel: 'المدينة المنورة',
    title: 'المسجد النبوي الشريف والقبة الخضراء',
    subtitle: 'آداب زيارة المدينة المنورة والصلاة في الحرم النبوي',
    image: '/src/assets/images/madinah_masjid_nabawi_1797522501264.jpg',
    explanation:
      'يشد المسلم رحاله إلى المسجد النبوي الشريف في المدينة المنورة طلبًا للأجر العظيم؛ فالصلاة فيه خير من ألف صلاة فيما سواه إلا المسجد الحرام. وتُسن زيارة المدينة قبل العمرة أو بعدها دون أن تكون شرطًا في صحة العمرة.',
    keyPoints: [
      'السلام على النبي ﷺ وصاحبيه أبي بكر وعمر رضي الله عنهما بأدب وخفض صوت.',
      'الالتزام بالتصريح المخصص لزيارة الروضة الشريفة عبر تطبيق «نسك».',
      'زيارة مسجد قباء متطهرًا والصلاة فيه ركعتين يعدل أجر عمرة.',
    ],
  },
  {
    id: 'madinah-rawdah',
    city: 'madinah',
    cityLabel: 'المدينة المنورة · الحرم النبوي',
    title: 'أروقة المسجد النبوي والروضة الشريفة',
    subtitle: 'سكينة العبادة والذكر بين المنبر والحجرة النبوية',
    image: '/src/assets/images/madinah_rawdah_interior_1797522503145.jpg',
    explanation:
      'قال النبي ﷺ: «ما بين بيتي ومنبري روضة من رياض الجنة». يُستحب الإكثار من الصلاة والدعاء وتلاوة القرآن في أرجاء المسجد النبوي بوقار وسكينة، وتجنب الزحام أو التمسح بالأعمدة والشبابيك.',
    keyPoints: [
      'تُزار مقبرة البقيع وشهداء أحد للسلام عليهم والدعاء لهم بالرحمة والمغفرة.',
      'الاشتغال بالصلاة على النبي ﷺ والذكر المشروع في عموم المسجد.',
    ],
  },
];

export const MakkahMadinahGallery: React.FC = () => {
  const [cityFilter, setCityFilter] = useState<'all' | 'makkah' | 'madinah'>('all');
  const [lightboxItem, setLightboxItem] = useState<LandmarkCard | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const visibleLandmarks =
    cityFilter === 'all' ? LANDMARKS : LANDMARKS.filter((l) => l.city === cityFilter);

  return (
    <section id="makkah-madinah" className="scroll-mt-24 border-t border-[#E4DDD0] py-12 dark:border-[#23382F]">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            الدليل البصري للمشاعر والحرمين الشريفين
          </p>
          <h2 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            صور ومعالم مكة المكرمة والمدينة المنورة
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            شروحات مصورة لمواضع المناسك في الحرم المكي، إلى جانب صور المسجد النبوي وآداب زيارة المدينة المنورة على هدي السنة.
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-[#F2EFE9] p-1 dark:bg-[#13221C]">
          {(
            [
              { id: 'all', label: 'مكة والمدينة' },
              { id: 'makkah', label: 'مكة المكرمة' },
              { id: 'madinah', label: 'المدينة المنورة' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCityFilter(tab.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                cityFilter === tab.id
                  ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                  : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleLandmarks.map((card) => (
          <article
            key={card.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] dark:border-[#23382F] dark:bg-[#13221C]"
          >
            <div className="relative h-60 w-full overflow-hidden bg-[#F2EFE9] dark:bg-[#0C1713]">
              {!failedImages[card.id] ? (
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-8 w-8 text-[#9E7630]" aria-hidden="true" />
                  <p className="mt-2 font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
                    {card.title}
                  </p>
                </div>
              )}
              {!failedImages[card.id] && (
                <button
                  type="button"
                  onClick={() => setLightboxItem(card)}
                  aria-label={`تكبير صورة ${card.title}`}
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0C1713]/75 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] backdrop-blur-sm transition-colors hover:bg-[#114232]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>تكبير الصورة</span>
                </button>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#9E7630] dark:text-[#D4AF6A]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{card.cityLabel}</span>
                </div>

                <h3 className="mt-1.5 font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                  {card.subtitle}
                </p>

                <p className="mt-3 text-sm leading-[1.85] text-[#38443E] dark:text-[#C5D1CA]">
                  {card.explanation}
                </p>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-[#E4DDD0] pt-4 text-xs leading-relaxed text-[#1A2420] dark:border-[#23382F] dark:text-[#E5E0D5]">
                {card.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal for Closer Inspection */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-[#23382F] bg-[#FAF8F4] dark:bg-[#13221C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E4DDD0] px-5 py-3.5 dark:border-[#23382F]">
              <h3 id="lightbox-title" className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                {lightboxItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="إغلاق الصورة"
                className="rounded-lg p-1.5 text-[#5A655F] hover:bg-[#EBE6DF] dark:text-[#9EB0A6] dark:hover:bg-[#1E352C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] w-full object-contain bg-[#0C1713]"
            />
            <div className="p-5 text-sm leading-relaxed text-[#1A2420] dark:text-[#E5E0D5]">
              {lightboxItem.explanation}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
