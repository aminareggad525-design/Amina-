import React, { useMemo, useState } from 'react';
import { Compass, LocateFixed } from 'lucide-react';

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

interface CityCoords {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

const OFFLINE_CITIES: CityCoords[] = [
  { id: 'madinah', name: 'المدينة المنورة', lat: 24.4672, lng: 39.6111 },
  { id: 'jeddah', name: 'جدة', lat: 21.5433, lng: 39.1728 },
  { id: 'riyadh', name: 'الرياض', lat: 24.7136, lng: 46.6753 },
  { id: 'cairo', name: 'القاهرة', lat: 30.0444, lng: 31.2357 },
  { id: 'amman', name: 'عمّان', lat: 31.9539, lng: 35.9106 },
  { id: 'casablanca', name: 'الدار البيضاء', lat: 33.5731, lng: -7.5898 },
  { id: 'istanbul', name: 'إسطنبول', lat: 41.0082, lng: 28.9784 },
  { id: 'dubai', name: 'دبي', lat: 25.2048, lng: 55.2708 },
  { id: 'jakarta', name: 'جاكرتا', lat: -6.2088, lng: 106.8456 },
  { id: 'london', name: 'لندن', lat: 51.5072, lng: -0.1276 },
];

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function computeQiblaBearing(lat: number, lng: number): number {
  const phi1 = toRad(lat);
  const phi2 = toRad(KAABA_LAT);
  const dLambda = toRad(KAABA_LNG - lng);
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const bearing = (toDeg(Math.atan2(y, x)) + 360) % 360;
  return Math.round(bearing);
}

function computeDistanceKm(lat: number, lng: number): number {
  const R = 6371;
  const dLat = toRad(KAABA_LAT - lat);
  const dLng = toRad(KAABA_LNG - lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat)) *
      Math.cos(toRad(KAABA_LAT)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function cardinalLabel(deg: number): string {
  if (deg >= 337.5 || deg < 22.5) return 'الشمال';
  if (deg < 67.5) return 'الشمال الشرقي';
  if (deg < 112.5) return 'الشرق';
  if (deg < 157.5) return 'الجنوب الشرقي';
  if (deg < 202.5) return 'الجنوب';
  if (deg < 247.5) return 'الجنوب الغربي';
  if (deg < 292.5) return 'الغرب';
  return 'الشمال الغربي';
}

export const QiblaFinder: React.FC = () => {
  const [selectedCityId, setSelectedCityId] = useState<string>('madinah');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [loadingGps, setLoadingGps] = useState(false);

  const activeCoords = useMemo(() => {
    if (gpsCoords) return { name: 'موقعك الحالي (GPS)', ...gpsCoords };
    const city = OFFLINE_CITIES.find((c) => c.id === selectedCityId) || OFFLINE_CITIES[0];
    return city;
  }, [gpsCoords, selectedCityId]);

  const bearing = useMemo(
    () => computeQiblaBearing(activeCoords.lat, activeCoords.lng),
    [activeCoords.lat, activeCoords.lng]
  );
  const distanceKm = useMemo(
    () => computeDistanceKm(activeCoords.lat, activeCoords.lng),
    [activeCoords.lat, activeCoords.lng]
  );

  const requestGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('المتصفح لا يدعم تحديد الموقع؛ يمكنك اختيار المدينة من القائمة.');
      return;
    }

    setLoadingGps(true);
    setGpsStatus(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLoadingGps(false);
        setGpsStatus('تم حساب اتجاه القبلة بدقة حسب موقعك الحالي.');
      },
      () => {
        setLoadingGps(false);
        setGpsStatus('تعذر الوصول إلى الموقع؛ يمكنك استخدام القائمة الجاهزة دون إنترنت.');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  return (
    <div className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="flex flex-col gap-3 border-b border-[#E4DDD0] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#23382F]">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
          <h3 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
            حاسبة اتجاه القبلة والمسافة إلى مكة
          </h3>
        </div>

        <button
          type="button"
          onClick={requestGps}
          disabled={loadingGps}
          className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#114232] hover:bg-[#F2EFE9] disabled:opacity-50 dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#D4AF6A]"
        >
          <LocateFixed className="h-4 w-4" aria-hidden="true" />
          <span>{loadingGps ? 'جاري التحديد...' : 'تحديد موقعي الحالي'}</span>
        </button>
      </div>

      <div className="mt-4 grid gap-5 sm:grid-cols-12 items-center">
        <div className="sm:col-span-7 space-y-3">
          <div>
            <label htmlFor="qibla-city-select" className="block text-xs font-medium text-[#5A655F] dark:text-[#9EB0A6]">
              أو اختر مدينة للحساب الفوري دون إنترنت:
            </label>
            <select
              id="qibla-city-select"
              value={selectedCityId}
              onChange={(e) => {
                setGpsCoords(null);
                setGpsStatus(null);
                setSelectedCityId(e.target.value);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1A2420] focus:border-[#114232] focus:outline-none dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#F1EDE4]"
            >
              {OFFLINE_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
            <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
              نقطة الحساب: <strong className="text-[#1A2420] dark:text-[#F1EDE4]">{activeCoords.name}</strong>
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">زاوية القبلة</p>
                <p className="font-mono-num text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                  {bearing}°
                </p>
                <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
                  نحو {cardinalLabel(bearing)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">البعد عن الكعبة</p>
                <p className="font-mono-num text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                  {distanceKm} كم
                </p>
                <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">خط مستقيم</p>
              </div>
            </div>
          </div>

          {gpsStatus && (
            <p className="text-xs text-[#114232] dark:text-[#D4AF6A]">{gpsStatus}</p>
          )}
        </div>

        {/* SVG Compass Dial */}
        <div className="sm:col-span-5 flex justify-center">
          <svg
            viewBox="0 0 180 180"
            className="h-44 w-44"
            role="img"
            aria-label={`مؤشر اتجاه القبلة بزاوية ${bearing} درجة`}
          >
            <circle cx="90" cy="90" r="78" fill="none" stroke="#E4DDD0" strokeWidth="2" className="dark:stroke-[#23382F]" />
            <circle cx="90" cy="90" r="64" fill="none" stroke="#D6CEBE" strokeWidth="1" strokeDasharray="3 4" className="dark:stroke-[#2A4238]" />
            <text x="90" y="24" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px] font-bold">ش</text>
            <text x="90" y="164" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px]">ج</text>
            <text x="158" y="94" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px]">ق</text>
            <text x="22" y="94" textAnchor="middle" className="fill-[#5A655F] dark:fill-[#9EB0A6] text-[10px]">غ</text>

            {/* Qibla Needle rotated to exact bearing */}
            <g transform={`rotate(${bearing} 90 90)`}>
              <line x1="90" y1="90" x2="90" y2="34" stroke="#114232" strokeWidth="3.5" strokeLinecap="round" className="dark:stroke-[#D4AF6A]" />
              <polygon points="90,26 83,42 97,42" fill="#9E7630" />
              <circle cx="90" cy="90" r="6" fill="#114232" stroke="#D4AF6A" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
