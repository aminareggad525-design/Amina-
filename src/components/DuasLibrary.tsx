import React, { useEffect, useState } from 'react';
import { Volume2, Square, Copy, Check, Type, Bookmark } from 'lucide-react';
import { DUAS_LIST, DuaCategory, DuaItem } from '../data/duasData';
import { useArabicSpeech } from '../hooks/useArabicSpeech';
import { copyToClipboard } from '../utils/arabicText';

type FilterValue = 'all' | 'favorites' | DuaCategory | 'halq_general';

export const DuasLibrary: React.FC = () => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = localStorage.getItem('umrah_favorite_duas');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge' | 'huge'>(() => {
    if (typeof window === 'undefined') return 'large';
    const saved = localStorage.getItem('umrah_dua_font_scale');
    if (saved === 'normal' || saved === 'large' || saved === 'xlarge' || saved === 'huge') {
      return saved;
    }
    return 'large';
  });

  const { activeId, rate, setRate, speechNotice, speak } = useArabicSpeech();

  useEffect(() => {
    localStorage.setItem('umrah_dua_font_scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem('umrah_favorite_duas', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const favoriteCount = DUAS_LIST.filter((d) => favorites[d.id]).length;

  const duaTextClass =
    fontScale === 'huge'
      ? 'text-3xl leading-[2.1]'
      : fontScale === 'xlarge'
      ? 'text-2xl leading-[2.05]'
      : fontScale === 'large'
      ? 'text-xl leading-[2]'
      : 'text-lg leading-[1.9]';

  const filtered =
    filter === 'all'
      ? DUAS_LIST
      : filter === 'favorites'
      ? DUAS_LIST.filter((d) => favorites[d.id])
      : filter === 'halq_general'
      ? DUAS_LIST.filter((d) => d.category === 'halq' || d.category === 'general')
      : DUAS_LIST.filter((d) => d.category === filter);

  const handleCopy = async (dua: DuaItem) => {
    const ok = await copyToClipboard(`${dua.title}\n${dua.arabicText}\n(${dua.source})`);
    if (ok) {
      setCopiedId(dua.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <section id="duas" className="py-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            مقسمة حسب كل ركن · مقروءة ومسموعة مع حفظ المفضلة
          </p>
          <h1 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            مكتبة الأدعية والأذكار الصحيحة
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            جوامع الأذكار الثابتة في الكتاب والسنة لكل ركن من أركان العمرة، مع إمكانية تكبير الخط والاستماع الصوتي وحفظ الأدعية المفضلة.
          </p>
        </div>

        {/* Font Size + Audio Speed Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-1 dark:border-[#23382F] dark:bg-[#13221C]">
            <span className="inline-flex items-center gap-1 px-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              <Type className="h-3.5 w-3.5" aria-hidden="true" />
              <span>الخط:</span>
            </span>
            {(
              [
                { id: 'normal', label: 'عادي' },
                { id: 'large', label: 'كبير' },
                { id: 'xlarge', label: 'مكبّر' },
                { id: 'huge', label: 'ضخم' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontScale(opt.id)}
                className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  fontScale === opt.id
                    ? 'bg-[#114232] text-[#FAF8F4] dark:bg-[#1D6A50]'
                    : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] px-2.5 py-1.5 text-xs dark:border-[#23382F] dark:bg-[#13221C]">
            <span className="text-[#5A655F] dark:text-[#9EB0A6]">سرعة الصوت:</span>
            {[0.75, 0.9, 1.0].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`font-mono-num min-h-[32px] rounded-lg px-2 py-1 text-xs transition-colors ${
                  rate === r
                    ? 'bg-[#114232] text-[#FAF8F4] dark:bg-[#D4AF6A] dark:text-[#0C1713]'
                    : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6]'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-6 overflow-x-auto pb-1">
        <div className="inline-flex min-w-full sm:min-w-0 items-center gap-1 rounded-xl bg-[#F2EFE9] p-1 dark:bg-[#13221C]">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'favorites', label: `المفضلة (${favoriteCount})` },
              { id: 'ihram', label: 'الإحرام' },
              { id: 'tawaf', label: 'الطواف' },
              { id: 'zamzam', label: 'زمزم' },
              { id: 'sai', label: 'السعي' },
              { id: 'halq_general', label: 'التحلل وجوامع' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] flex-1 sm:flex-initial rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                  : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {speechNotice && (
        <p className="mb-4 rounded-xl border border-[#E4DDD0] bg-[#F2EFE9] px-4 py-2.5 text-xs text-[#6E5220] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#D4AF6A]">
          {speechNotice}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-8 text-center dark:border-[#23382F] dark:bg-[#13221C]">
          <Bookmark className="mx-auto h-8 w-8 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
          <p className="mt-3 font-amiri text-xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            لا توجد أدعية محفوظة في المفضلة بعد
          </p>
          <p className="mt-1 text-sm text-[#5A655F] dark:text-[#9EB0A6]">
            اضغط على أيقونة الحفظ في أي دعاء لتثبيته هنا والرجوع إليه سريعًا أثناء الطواف والسعي.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#114232] px-5 py-2 text-xs font-semibold text-[#FAF8F4] dark:bg-[#1D6A50]"
          >
            عرض جميع الأذكار
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((dua) => {
            const isPlaying = activeId === dua.id;
            const isFav = !!favorites[dua.id];
            return (
              <article
                key={dua.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#9E7630] dark:text-[#D4AF6A]">
                        <span className="font-semibold">{dua.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5A655F] dark:text-[#9EB0A6]">{dua.occasion}</span>
                      </div>
                      <h2 className="mt-1 font-amiri text-2xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                        {dua.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speak(dua.id, dua.arabicText)}
                        aria-label={isPlaying ? `إيقاف قراءة ${dua.title}` : `استماع إلى ${dua.title}`}
                        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                          isPlaying
                            ? 'bg-[#9E7630] text-[#FAF8F4]'
                            : 'bg-[#F2EFE9] text-[#114232] hover:bg-[#E4DDD0] dark:bg-[#0C1713] dark:text-[#D4AF6A] dark:hover:bg-[#1C3229]'
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>إيقاف</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                            <span>استماع</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(dua.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? `إزالة ${dua.title} من المفضلة` : `حفظ ${dua.title} في المفضلة`}
                        className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors ${
                          isFav
                            ? 'border-[#9E7630] bg-[#FAF8F4] text-[#9E7630] dark:border-[#D4AF6A] dark:bg-[#0C1713] dark:text-[#D4AF6A]'
                            : 'border-[#E4DDD0] text-[#5A655F] hover:bg-[#F2EFE9] hover:text-[#114232] dark:border-[#23382F] dark:text-[#9EB0A6] dark:hover:bg-[#1C3229]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(dua)}
                        aria-label={`نسخ ${dua.title}`}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E4DDD0] text-[#5A655F] transition-colors hover:bg-[#F2EFE9] hover:text-[#114232] dark:border-[#23382F] dark:text-[#9EB0A6] dark:hover:bg-[#1C3229]"
                      >
                        {copiedId === dua.id ? (
                          <Check className="h-4 w-4 text-[#114232] dark:text-[#68C5A0]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <blockquote
                    className={`mt-4 rounded-xl bg-[#FAF8F4] px-5 py-4 font-amiri text-[#1A2420] dark:bg-[#0C1713] dark:text-[#F1EDE4] ${duaTextClass}`}
                  >
                    {dua.arabicText}
                  </blockquote>
                </div>

                <div className="mt-4 space-y-1 border-t border-[#E4DDD0] pt-3 text-xs dark:border-[#23382F]">
                  <p className="font-medium text-[#114232] dark:text-[#68C5A0]">
                    التخريج: {dua.source}
                  </p>
                  <p className="text-[#5A655F] dark:text-[#9EB0A6]">{dua.authenticityNote}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
