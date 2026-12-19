import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, RefreshCw, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuideModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuideModal]);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className={
          compact
            ? 'inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#114232] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#114232] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap shrink-0 dark:border-[#D4AF6A] dark:bg-[#13221C] dark:text-[#D4AF6A] dark:hover:bg-[#1A2F27]'
            : 'inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#114232] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#114232] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114232] dark:border-[#D4AF6A] dark:bg-[#13221C] dark:text-[#D4AF6A] dark:hover:bg-[#1A2F27]'
        }
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>
          {compact
            ? 'تثبيت'
            : isInstallable
            ? 'تثبيت التطبيق على الهاتف'
            : 'تنزيل التطبيق على الهاتف'}
        </span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E4DDD0] bg-[#FAF8F4] p-6 shadow-xl dark:border-[#23382F] dark:bg-[#13221C]">
            <div className="flex items-center justify-between gap-4 border-b border-[#E4DDD0] pb-3 dark:border-[#23382F]">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-[#114232] dark:text-[#D4AF6A]" aria-hidden="true" />
                <h3 id="pwa-install-title" className="font-amiri text-xl font-bold text-[#114232] dark:text-[#D4AF6A]">
                  تثبيت «دليل أمينة للعمرة» على الهاتف
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg p-1.5 text-[#5A655F] hover:bg-[#EBE6DF] dark:text-[#9EB0A6] dark:hover:bg-[#1E352C]"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#1A2420] dark:text-[#F1EDE4]">
              {isIOS ? (
                <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
                  <p className="font-semibold text-[#114232] dark:text-[#D4AF6A]">
                    خطوات التثبيت على هواتف iPhone و iPad (متصفح Safari):
                  </p>
                  <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                    <li>١. اضغط على زر <strong>المشاركة (Share)</strong> أسفل شاشة Safari.</li>
                    <li>٢. مرّر للأسفل واختر <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong>.</li>
                    <li>٣. اضغط <strong>إضافة (Add)</strong> ليظهر التطبيق بأيقونته المستقلة.</li>
                  </ol>
                </div>
              ) : (
                <>
                  <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
                    <p className="font-semibold text-[#114232] dark:text-[#D4AF6A]">
                      على هواتف Android (Chrome أو Edge):
                    </p>
                    <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                      <li>١. افتح رابط التطبيق مباشرة في متصفح الهاتف.</li>
                      <li>٢. اضغط على قائمة الخيارات (⋮) أعلى الشاشة ثم اختر <strong>تثبيت التطبيق</strong> أو <strong>الإضافة إلى الشاشة الرئيسية</strong>.</li>
                    </ol>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
                    <p className="font-semibold text-[#114232] dark:text-[#D4AF6A]">
                      على هواتف iPhone و iPad (Safari):
                    </p>
                    <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                      <li>١. اضغط على زر <strong>المشاركة</strong> في متصفح Safari.</li>
                      <li>٢. اختر <strong>إضافة إلى الشاشة الرئيسية</strong> ثم اضغط <strong>إضافة</strong>.</li>
                    </ol>
                  </div>
                </>
              )}

              <p className="text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                التطبيق مهيّأ بتقنية تطبيقات الويب التقدمية (PWA) ويعمل بالكامل مع العدادات والأذكار بعد التثبيت دون اتصال بالإنترنت.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#114232] py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#0C3125] dark:bg-[#1D6A50]"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const PWAStatusBanner: React.FC = () => {
  const { isInstalled, isOfflineReady } = usePWAInstall();

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#23382F] dark:bg-[#13221C]">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#114232] dark:bg-[#0C1713] dark:text-[#D4AF6A]">
          <Smartphone className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-amiri text-xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            {isInstalled ? 'التطبيق مثبّت ويعمل كتطبيق هاتف مستقل' : 'ثبّت «دليل أمينة للعمرة» على شاشة هاتفك'}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
            {isOfflineReady
              ? 'جميع المناسك والأذكار والعدادات محفوظة محليًا وتعمل دون إنترنت.'
              : 'افتحه بلمسة واحدة من الشاشة الرئيسية واستخدمه في الحرم دون الحاجة إلى إنترنت.'}
          </p>
        </div>
      </div>

      {!isInstalled && (
        <div className="shrink-0">
          <PWAInstallButton />
        </div>
      )}
    </div>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [offlineReadyBanner, setOfflineReadyBanner] = useState(false);
  const [needRefresh, setNeedRefresh] = useState(false);

  useEffect(() => {
    const handleReady = () => {
      setOfflineReadyBanner(true);
      setTimeout(() => setOfflineReadyBanner(false), 4500);
    };

    const handleRefresh = () => {
      setNeedRefresh(true);
    };

    window.addEventListener('pwa:offline-ready', handleReady);
    window.addEventListener('pwa:need-refresh', handleRefresh);
    return () => {
      window.removeEventListener('pwa:offline-ready', handleReady);
      window.removeEventListener('pwa:need-refresh', handleRefresh);
    };
  }, []);

  if (needRefresh) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-20 md:bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-[#D4AF6A] bg-[#114232] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] shadow-lg"
      >
        <RefreshCw className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
        <span>يتوفر تحديث جديد للتطبيق</span>
        <button
          type="button"
          onClick={() => {
            if (window.__pwaUpdateSW) {
              window.__pwaUpdateSW(true);
            } else {
              window.location.reload();
            }
          }}
          className="rounded-lg bg-[#D4AF6A] px-2.5 py-1 text-xs font-bold text-[#0C1713] hover:opacity-90"
        >
          تحديث الآن
        </button>
      </div>
    );
  }

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-20 md:bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-[#9E7630] bg-[#114232] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] shadow-lg"
      >
        <WifiOff className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
        <span>وضع عدم الاتصال — جميع المناسك والأذكار متاحة محليًا</span>
      </div>
    );
  }

  if (offlineReadyBanner) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-20 md:bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#114232] shadow-lg dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#D4AF6A]"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>تم حفظ التطبيق محليًا للعمل دون إنترنت</span>
      </div>
    );
  }

  return null;
};
