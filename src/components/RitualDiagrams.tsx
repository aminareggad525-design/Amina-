import React, { useState } from 'react';
import { MIQATS } from '../data/miqatData';

interface TawafDiagramProps {
  currentLap?: number;
}

export const TawafDiagram: React.FC<TawafDiagramProps> = ({ currentLap = 1 }) => {
  const isRamalLap = currentLap >= 1 && currentLap <= 3;

  return (
    <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <h4 className="font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
            مخطط الطواف حول الكعبة المشرفة
          </h4>
          <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            اتجاه الطواف عكس عقارب الساعة · البدء والختام عند خط الحجر الأسود
          </p>
        </div>
        <span className="font-mono-num text-xs font-medium text-[#114232] dark:text-[#D4AF6A]">
          الشوط {currentLap} / 7
        </span>
      </div>

      <div className="relative mx-auto max-w-sm">
        <svg viewBox="0 0 360 320" className="w-full h-auto" role="img" aria-label="مخطط توضيحي لمسار الطواف حول الكعبة المشرفة">
          {/* Outer Mataf rings */}
          <circle cx="180" cy="160" r="126" fill="none" stroke="#E4DDD0" strokeWidth="1.5" strokeDasharray="5 5" className="dark:stroke-[#2A4238]" />
          <circle cx="180" cy="160" r="96" fill="none" stroke={isRamalLap ? '#9E7630' : '#114232'} strokeWidth="2.5" strokeDasharray="8 4" className="transition-colors duration-300" />

          {/* Hijr Ismail (semi-circle on north/top-left) */}
          <path
            d="M 136 122 A 44 40 0 0 1 224 122"
            fill="none"
            stroke="#9E7630"
            strokeWidth="4"
          />
          <text x="180" y="96" textAnchor="middle" className="fill-[#6E5220] dark:fill-[#D4AF6A] text-[11px] font-medium">
            حِجر إسماعيل (الطواف من خارجه)
          </text>

          {/* Kaaba */}
          <rect x="148" y="130" width="64" height="64" rx="3" fill="#18201C" stroke="#D4AF6A" strokeWidth="2" />
          <rect x="148" y="144" width="64" height="8" fill="#D4AF6A" opacity="0.85" />
          <text x="180" y="172" textAnchor="middle" className="fill-[#FAF8F4] text-[11px] font-bold">
            الكعبة
          </text>

          {/* Black Stone (bottom-right corner of Kaaba) */}
          <circle cx="212" cy="194" r="7" fill="#114232" stroke="#D4AF6A" strokeWidth="2" />
          <line x1="212" y1="194" x2="318" y2="275" stroke="#114232" strokeWidth="2" strokeDasharray="4 3" className="dark:stroke-[#3A9D78]" />
          <text x="275" y="294" textAnchor="middle" className="fill-[#114232] dark:fill-[#68C5A0] text-[11px] font-bold">
            بداية الشوط (الحجر الأسود)
          </text>

          {/* Rukn al-Yamani (bottom-left corner) */}
          <circle cx="148" cy="194" r="5" fill="#9E7630" />
          <text x="84" y="218" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px]">
            الركن اليماني
          </text>

          {/* Maqam Ibrahim */}
          <circle cx="256" cy="176" r="8" fill="#FAF8F4" stroke="#9E7630" strokeWidth="2" />
          <text x="284" y="160" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px]">
            مقام إبراهيم
          </text>

          {/* Counter-clockwise direction arrows computed cleanly on r=96 around (180,160) */}
          <path d="M 274.5 143 A 96 96 0 0 0 212.8 69.8" fill="none" stroke="#114232" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" className="dark:stroke-[#68C5A0]" />
          <path d="M 85.5 177 A 96 96 0 0 0 147.2 250.2" fill="none" stroke="#114232" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" className="dark:stroke-[#68C5A0]" />

          <defs>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
            </marker>
          </defs>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DDD0] pt-3 text-xs text-[#5A655F] dark:border-[#23382F] dark:text-[#9EB0A6]">
        <span>{isRamalLap ? 'سنة للرجل في هذا الشوط: الرمل (الإسراع المعتدل)' : 'الأشواط ٤–٧: المشي بسكينة ووقار'}</span>
        <span>الاضطباع للرجال طوال الأشواط السبعة</span>
      </div>
    </div>
  );
};

interface SaiDiagramProps {
  currentLap?: number;
}

export const SaiDiagram: React.FC<SaiDiagramProps> = ({ currentLap = 1 }) => {
  const isOdd = currentLap % 2 === 1;

  return (
    <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <h4 className="font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
            مخطط السعي بين الصفا والمروة
          </h4>
          <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            ٧ أشواط · الفردية من الصفا إلى المروة والزوجية من المروة إلى الصفا
          </p>
        </div>
        <span className="font-mono-num text-xs font-medium text-[#114232] dark:text-[#D4AF6A]">
          الشوط {currentLap} / 7
        </span>
      </div>

      <svg viewBox="0 0 420 170" className="w-full h-auto" role="img" aria-label="مخطط توضيحي لمسار السعي بين الصفا والمروة">
        {/* Track lanes */}
        <rect x="44" y="48" width="332" height="72" rx="12" fill="#F2EFE9" stroke="#E4DDD0" strokeWidth="1.5" className="dark:fill-[#0C1713] dark:stroke-[#23382F]" />
        {/* Green lights zone */}
        <rect x="165" y="48" width="88" height="72" fill="#10B981" opacity="0.16" />
        <line x1="165" y1="44" x2="165" y2="124" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="253" y1="44" x2="253" y2="124" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
        <text x="209" y="34" textAnchor="middle" className="fill-[#047857] dark:fill-[#68C5A0] text-[10px] font-bold">
          العلمان الأخضران (الهرولة للرجال)
        </text>

        {/* Safa (Right in RTL) */}
        <circle cx="376" cy="84" r="26" fill="#114232" />
        <text x="376" y="88" textAnchor="middle" className="fill-[#FAF8F4] text-xs font-bold">
          الصفا
        </text>

        {/* Marwa (Left in RTL) */}
        <circle cx="44" cy="84" r="26" fill="#9E7630" />
        <text x="44" y="88" textAnchor="middle" className="fill-[#FAF8F4] text-xs font-bold">
          المروة
        </text>

        {/* Active direction path */}
        {isOdd ? (
          <path d="M 335 72 L 90 72" stroke="#114232" strokeWidth="3" markerEnd="url(#sai-arrow)" className="dark:stroke-[#68C5A0]" />
        ) : (
          <path d="M 85 96 L 330 96" stroke="#9E7630" strokeWidth="3" markerEnd="url(#sai-arrow-gold)" />
        )}

        <text x="210" y="146" textAnchor="middle" className="fill-[#1A2420] dark:fill-[#F1EDE4] text-xs font-medium">
          {isOdd
            ? `الاتجاه الحالي (الشوط ${currentLap}): من الصفا إلى المروة`
            : `الاتجاه الحالي (الشوط ${currentLap}): من المروة إلى الصفا`}
        </text>

        <defs>
          <marker id="sai-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
          </marker>
          <marker id="sai-arrow-gold" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
          </marker>
        </defs>
      </svg>
    </div>
  );
};

export const MiqatDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState(MIQATS[0].id);
  const selected = MIQATS.find((m) => m.id === selectedId) || MIQATS[0];

  const positions: Record<string, { cx: number; cy: number }> = {
    'dhul-hulaifah': { cx: 180, cy: 36 },
    'al-juhfah': { cx: 68, cy: 88 },
    'dhat-irq': { cx: 292, cy: 84 },
    'qarn-al-manazil': { cx: 306, cy: 174 },
    'yalamlam': { cx: 162, cy: 242 },
  };

  return (
    <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="mb-3">
        <h4 className="font-amiri text-lg font-bold text-[#114232] dark:text-[#D4AF6A]">
          خريطة المواقيت المكانية الخمسة التفاعلية
        </h4>
        <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
          اضغط على أي ميقات لعرض اتجاهه ومسافته التقريبية إلى مكة المكرمة
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 items-center">
        <svg viewBox="0 0 360 280" className="w-full h-auto" role="img" aria-label="خريطة تخطيطية للمواقيت الخمسة حول مكة المكرمة">
          {/* Sacred boundary ring */}
          <circle cx="180" cy="148" r="96" fill="none" stroke="#E4DDD0" strokeWidth="1.5" strokeDasharray="5 5" className="dark:stroke-[#23382F]" />
          <circle cx="180" cy="148" r="40" fill="#114232" opacity="0.08" stroke="#114232" strokeWidth="1.2" />

          {/* Makkah Center */}
          <rect x="169" y="137" width="22" height="22" rx="2" fill="#18201C" stroke="#D4AF6A" strokeWidth="1.5" />
          <text x="180" y="176" textAnchor="middle" className="fill-[#114232] dark:fill-[#D4AF6A] text-[11px] font-bold">
            مكة المكرمة
          </text>

          {MIQATS.map((m) => {
            const pos = positions[m.id];
            const active = m.id === selected.id;
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId(m.id)}
              >
                <line
                  x1={pos.cx}
                  y1={pos.cy}
                  x2="180"
                  y2="148"
                  stroke={active ? '#9E7630' : '#D6CEBE'}
                  strokeWidth={active ? '2' : '1'}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r={active ? 12 : 9}
                  fill={active ? '#114232' : '#FAF8F4'}
                  stroke={active ? '#D4AF6A' : '#114232'}
                  strokeWidth="2"
                />
                <text
                  x={pos.cx}
                  y={pos.cy > 200 ? pos.cy + 24 : pos.cy - 16}
                  textAnchor="middle"
                  className={`text-[11px] font-bold ${
                    active ? 'fill-[#114232] dark:fill-[#D4AF6A]' : 'fill-[#5A655F] dark:fill-[#9EB0A6]'
                  }`}
                >
                  {m.name}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="space-y-3 rounded-lg border border-[#E4DDD0] bg-[#FAF8F4] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DDD0] pb-2 dark:border-[#23382F]">
            <h5 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
              {selected.name}
            </h5>
            <span className="font-mono-num text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              نحو {selected.distanceKm} كم من مكة
            </span>
          </div>
          <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
            المسمى المعاصر: <strong className="text-[#1A2420] dark:text-[#F1EDE4]">{selected.modernName}</strong> · {selected.direction}
          </p>
          <p className="text-sm leading-relaxed text-[#1A2420] dark:text-[#F1EDE4]">
            {selected.forTravelersFrom}
          </p>
          <p className="text-xs leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            {selected.notes}
          </p>
        </div>
      </div>
    </div>
  );
};
