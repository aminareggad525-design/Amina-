import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Smartphone,
  Square,
  Sun,
  Volume2,
  VolumeX,
  ArrowLeft,
} from 'lucide-react';
import { TawafDiagram, SaiDiagram } from './RitualDiagrams';
import { useArabicSpeech } from '../hooks/useArabicSpeech';

interface FieldCompanionProps {
  mode: 'tawaf' | 'sai';
  onModeChange: (mode: 'tawaf' | 'sai') => void;
  tawafLap: number;
  setTawafLap: React.Dispatch<React.SetStateAction<number>>;
  saiLap: number;
  setSaiLap: React.Dispatch<React.SetStateAction<number>>;
  onOpenRitualSection?: (sectionId: string) => void;
}

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: string, listener: () => void) => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playCalmChime(isComplete: boolean) {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, start: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };

    if (isComplete) {
      playTone(523.25, now, 0.25);
      playTone(659.25, now + 0.14, 0.28);
      playTone(783.99, now + 0.28, 0.45);
    } else {
      playTone(587.33, now, 0.18);
    }

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Audio playback blocked or unavailable
  }
}

function triggerHaptic(isComplete: boolean) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate(isComplete ? [120, 60, 120, 60, 200] : [70, 40, 70]);
  }
}

export const FieldCompanion: React.FC<FieldCompanionProps> = ({
  mode,
  onModeChange,
  tawafLap,
  setTawafLap,
  saiLap,
  setSaiLap,
  onOpenRitualSection,
}) => {
  const [vibrationEnabled, setVibrationEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('umrah_vibration') !== '0';
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('umrah_chime') !== '0';
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    return localStorage.getItem('umrah_notifications') === '1' && Notification.permission === 'granted';
  });

  // Wake lock state (keeps screen awake during Tawaf & Sa'i)
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);

  // Elapsed stopwatch state
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [lapTimes, setLapTimes] = useState<Record<number, number>>({});

  const [reminderStatus, setReminderStatus] = useState<string | null>(null);
  const [pulseFeedback, setPulseFeedback] = useState<boolean>(false);

  const { activeId, speak, stop } = useArabicSpeech();

  useEffect(() => {
    localStorage.setItem('umrah_vibration', vibrationEnabled ? '1' : '0');
  }, [vibrationEnabled]);

  useEffect(() => {
    localStorage.setItem('umrah_chime', soundEnabled ? '1' : '0');
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem('umrah_notifications', notificationsEnabled ? '1' : '0');
  }, [notificationsEnabled]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  // Release wake lock on unmount
  useEffect(() => {
    return () => {
      if (wakeLockRef.current && !wakeLockRef.current.released) {
        wakeLockRef.current.release().catch(() => {});
      }
    };
  }, []);

  const toggleWakeLock = async () => {
    const nav = navigator as unknown as {
      wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
    };

    if (!nav.wakeLock) {
      setReminderStatus('المتصفح الحالي لا يدعم إبقاء الشاشة مضاءة تلقائيًا.');
      return;
    }

    if (wakeLockActive && wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch {
        // Ignore release errors
      }
      wakeLockRef.current = null;
      setWakeLockActive(false);
      setReminderStatus('تم إيقاف وضع إبقاء الشاشة مضاءة.');
      return;
    }

    try {
      const sentinel = await nav.wakeLock.request('screen');
      wakeLockRef.current = sentinel;
      setWakeLockActive(true);
      setReminderStatus('الشاشة ستبقى مضاءة أثناء الطواف والسعي.');
      sentinel.addEventListener?.('release', () => {
        setWakeLockActive(false);
      });
    } catch {
      setReminderStatus('تعذر تفعيل إبقاء الشاشة مضاءة على هذا المتصفح.');
    }
  };

  const currentLap = mode === 'tawaf' ? tawafLap : saiLap;
  const setCurrentLap = mode === 'tawaf' ? setTawafLap : setSaiLap;

  const sendLapNotification = (nextLap: number) => {
    if (!notificationsEnabled || typeof window === 'undefined' || !('Notification' in window)) {
      return;
    }
    if (Notification.permission !== 'granted') return;

    if (mode === 'tawaf') {
      if (nextLap === 3) {
        new Notification('دليل أمينة للعمرة — الطواف', {
          body: 'أتممت الأشواط الثلاثة الأولى؛ في الأشواط ٤ إلى ٧ امشِ بسكينة ووقار دون رمل.',
          icon: '/pwa-192x192.png',
        });
      } else if (nextLap === 7) {
        new Notification('دليل أمينة للعمرة — تم الطواف', {
          body: 'اكتملت أشواط الطواف السبعة. غطِّ كتفك الأيمن وصلِّ ركعتي الطواف واشرب من ماء زمزم.',
          icon: '/pwa-192x192.png',
        });
      }
    } else if (nextLap === 7) {
      new Notification('دليل أمينة للعمرة — تم السعي', {
        body: 'اكتملت أشواط السعي السبعة عند المروة. انتقل الآن إلى الحلق أو التقصير لإتمام التحلل.',
        icon: '/pwa-192x192.png',
      });
    }
  };

  const triggerLapFeedback = (nextLap: number) => {
    const isComplete = nextLap === 7;
    if (vibrationEnabled) {
      triggerHaptic(isComplete);
    }
    if (soundEnabled) {
      playCalmChime(isComplete);
    }
    setPulseFeedback(true);
    setTimeout(() => setPulseFeedback(false), 320);

    if (nextLap === 1 && !timerRunning && elapsedSeconds === 0) {
      setTimerRunning(true);
    }
    if (isComplete) {
      setTimerRunning(false);
    }

    setLapTimes((prev) => ({
      ...prev,
      [nextLap]: elapsedSeconds,
    }));

    if (isComplete) {
      setReminderStatus(
        mode === 'tawaf'
          ? 'تم إتمام ٧ أشواط للطواف بحمد الله. غطِّ كتفك الأيمن وصلِّ ركعتي الطواف.'
          : 'تم إتمام ٧ أشواط للسعي بحمد الله عند المروة. انتقل للحلق أو التقصير.'
      );
    } else {
      setReminderStatus(`تم تسجيل الشوط ${nextLap} من ٧.`);
    }
    sendLapNotification(nextLap);
  };

  const incrementLap = () => {
    if (currentLap >= 7) return;
    const next = currentLap + 1;
    setCurrentLap(next);
    triggerLapFeedback(next);
  };

  const decrementLap = () => {
    if (currentLap <= 0) return;
    setCurrentLap(currentLap - 1);
    setReminderStatus(null);
  };

  const resetLap = () => {
    setCurrentLap(0);
    setElapsedSeconds(0);
    setTimerRunning(false);
    setLapTimes({});
    setReminderStatus(null);
  };

  const toggleNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setReminderStatus('المتصفح لا يدعم إشعارات التنبيه.');
      return;
    }

    if (notificationsEnabled) {
      setNotificationsEnabled(false);
      setReminderStatus('تم إيقاف إشعارات النظام.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationsEnabled(true);
      setReminderStatus('تم تفعيل الإشعارات عند إتمام الشوط الثالث والسابع.');
    } else {
      setReminderStatus('لم يُسمح بالإشعارات في إعدادات المتصفح.');
    }
  };

  const contextualDua =
    mode === 'tawaf'
      ? currentLap === 0
        ? {
            id: 'ctx-tawaf-start',
            title: 'عند بداية كل شوط (الحجر الأسود)',
            text: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ.',
            note: 'استقبل الحجر الأسود وأشر إليه بيدك اليمنى دون تقبيلها.',
          }
        : {
            id: 'ctx-tawaf-corners',
            title: 'الدعاء بين الركن اليماني والحجر الأسود',
            text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
            note:
              currentLap <= 3
                ? 'الشوط ١–٣: يُسن الرمل (الإسراع المعتدل) للرجل عند التيسر.'
                : 'الشوط ٤–٧: امشِ بسكينة ووقار وأكثر من الدعاء والذكر.',
          }
      : currentLap === 0
      ? {
          id: 'ctx-sai-start',
          title: 'عند الصعود على الصفا في أول شوط',
          text: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ، نَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ. اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.',
          note: 'اقرأ الآية في أول شوط فقط، ثم استقبل القبلة وكبر وادعُ ثلاثًا.',
        }
      : {
          id: 'ctx-sai-mid',
          title: 'الذكر المأثور أثناء السعي',
          text: 'رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ.',
          note:
            currentLap % 2 === 1
              ? `الشوط ${currentLap}: من الصفا إلى المروة (أسرع بين العلمين الأخضرين للرجال).`
              : `الشوط ${currentLap}: من المروة إلى الصفا (ادعُ الله بما شئت).`,
        };

  const ringRadius = 74;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const progressRatio = currentLap / 7;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);

  return (
    <section id="companion" className="py-6 sm:py-10">
      {/* Header + Feedback Controls */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
            عدّاد الأشواط الذكي · حفظ تلقائي دون إنترنت
          </p>
          <h1 className="mt-1 font-amiri text-3xl font-bold text-[#114232] dark:text-[#F1EDE4]">
            عداد الطواف والسعي التفاعلي
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleWakeLock}
            aria-pressed={wakeLockActive}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              wakeLockActive
                ? 'border-[#9E7630] bg-[#9E7630] text-[#FAF8F4]'
                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#1A2420] hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#F1EDE4]'
            }`}
          >
            <Sun className="h-4 w-4" aria-hidden="true" />
            <span>{wakeLockActive ? 'الشاشة مضاءة' : 'إبقاء الشاشة مضاءة'}</span>
          </button>

          <button
            type="button"
            onClick={() => setVibrationEnabled((v) => !v)}
            aria-pressed={vibrationEnabled}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              vibrationEnabled
                ? 'border-[#114232] bg-[#114232] text-[#FAF8F4] dark:border-[#1D6A50] dark:bg-[#1D6A50]'
                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#5A655F] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#9EB0A6]'
            }`}
          >
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            <span>{vibrationEnabled ? 'الاهتزاز مفعل' : 'الاهتزاز متوقف'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-pressed={soundEnabled}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              soundEnabled
                ? 'border-[#114232] bg-[#114232] text-[#FAF8F4] dark:border-[#1D6A50] dark:bg-[#1D6A50]'
                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#5A655F] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#9EB0A6]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'النغمة مفعلة' : 'النغمة صامتة'}</span>
          </button>

          <button
            type="button"
            onClick={toggleNotifications}
            aria-pressed={notificationsEnabled}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#1A2420] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#F1EDE4] dark:hover:bg-[#1B3128]"
          >
            {notificationsEnabled ? (
              <Bell className="h-4 w-4 text-[#114232] dark:text-[#68C5A0]" aria-hidden="true" />
            ) : (
              <BellOff className="h-4 w-4 text-[#5A655F]" aria-hidden="true" />
            )}
            <span>{notificationsEnabled ? 'التنبيهات مفعّلة' : 'تنبيهات النظام'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        {/* Main Counter Card */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
          <div>
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#F2EFE9] p-1 dark:bg-[#0C1713]">
              <button
                type="button"
                onClick={() => {
                  stop();
                  onModeChange('tawaf');
                  setReminderStatus(null);
                  setLapTimes({});
                }}
                className={`min-h-[44px] rounded-lg py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  mode === 'tawaf'
                    ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                    : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
                }`}
              >
                عداد الطواف (٧)
              </button>
              <button
                type="button"
                onClick={() => {
                  stop();
                  onModeChange('sai');
                  setReminderStatus(null);
                  setLapTimes({});
                }}
                className={`min-h-[44px] rounded-lg py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  mode === 'sai'
                    ? 'bg-[#FFFFFF] text-[#114232] shadow-sm dark:bg-[#1D6A50] dark:text-[#FAF8F4]'
                    : 'text-[#5A655F] hover:text-[#1A2420] dark:text-[#9EB0A6] dark:hover:text-[#F1EDE4]'
                }`}
              >
                عداد السعي (٧)
              </button>
            </div>

            {/* Stopwatch Strip */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E4DDD0] bg-[#FAF8F4] px-4 py-2.5 dark:border-[#23382F] dark:bg-[#0C1713]">
              <div className="flex items-center gap-2 text-xs text-[#5A655F] dark:text-[#9EB0A6]">
                <Clock className="h-4 w-4 text-[#9E7630] dark:text-[#D4AF6A]" aria-hidden="true" />
                <span>الزمن المنقضي</span>
                <span className="font-mono-num text-sm font-bold text-[#114232] dark:text-[#F1EDE4]">
                  {formatDuration(elapsedSeconds)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'إيقاف المؤقت مؤقتًا' : 'تشغيل المؤقت'}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#114232] hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#D4AF6A]"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>إيقاف</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>مؤقت</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Center Lap Ring */}
            <div className="mt-5 flex flex-col items-center justify-center">
              <p className="text-xs font-medium text-[#5A655F] dark:text-[#9EB0A6]">
                {mode === 'tawaf'
                  ? 'الأشواط المنجزة حول الكعبة المشرفة'
                  : 'الأشواط المنجزة بين الصفا والمروة'}
              </p>

              <div
                className={`relative mt-3 flex h-44 w-44 items-center justify-center transition-transform duration-200 ${
                  pulseFeedback ? 'scale-[1.04]' : 'scale-100'
                }`}
              >
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 176 176" aria-hidden="true">
                  <circle
                    cx="88"
                    cy="88"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    className="text-[#EBE6DF] dark:text-[#23382F]"
                  />
                  <circle
                    cx="88"
                    cy="88"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={strokeDashoffset}
                    className="text-[#114232] transition-[stroke-dashoffset] duration-300 dark:text-[#D4AF6A]"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-medium text-[#9E7630] dark:text-[#D4AF6A]">
                    الشوط
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono-num text-6xl font-bold text-[#114232] dark:text-[#F1EDE4]">
                      {currentLap}
                    </span>
                    <span className="font-mono-num text-lg text-[#5A655F] dark:text-[#9EB0A6]">
                      / 7
                    </span>
                  </div>
                </div>
              </div>

              {/* 7 Interactive Lap Buttons */}
              <div className="mt-4 grid w-full max-w-xs grid-cols-7 gap-1.5" aria-label="تحديد رقم الشوط">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setCurrentLap(n);
                      triggerLapFeedback(n);
                    }}
                    aria-label={`الشوط ${n}`}
                    className={`min-h-[40px] rounded-lg font-mono-num text-xs font-semibold transition-colors ${
                      n <= currentLap
                        ? 'bg-[#114232] text-[#FAF8F4] dark:bg-[#D4AF6A] dark:text-[#0C1713]'
                        : 'bg-[#F2EFE9] text-[#5A655F] hover:bg-[#E4DDD0] dark:bg-[#0C1713] dark:text-[#9EB0A6]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Big Ergonomic Add Button + Undo + Reset */}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={incrementLap}
                disabled={currentLap >= 7}
                className="flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl bg-[#114232] px-6 py-4 text-lg font-bold text-[#FAF8F4] shadow-sm transition-transform active:scale-[0.98] hover:bg-[#0C3125] disabled:opacity-50 dark:bg-[#1D6A50] dark:hover:bg-[#16543F]"
              >
                <Plus className="h-6 w-6" aria-hidden="true" />
                <span>
                  {currentLap === 0
                    ? 'بدء وتسجيل الشوط الأول'
                    : currentLap >= 7
                    ? 'اكتملت الأشواط السبعة بحمد الله'
                    : `إتمام الشوط ${currentLap + 1}`}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={decrementLap}
                  disabled={currentLap <= 0}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-[#1A2420] transition-colors hover:bg-[#EBE6DF] disabled:opacity-40 dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#F1EDE4] dark:hover:bg-[#1A2F27]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                  <span>تراجع شوط</span>
                </button>

                <button
                  type="button"
                  onClick={resetLap}
                  disabled={currentLap === 0 && elapsedSeconds === 0}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D6CEBE] bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-[#5A655F] transition-colors hover:bg-[#EBE6DF] hover:text-[#1A2420] disabled:opacity-40 dark:border-[#23382F] dark:bg-[#0C1713] dark:text-[#9EB0A6] dark:hover:bg-[#1A2F27]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>إعادة ضبط العداد</span>
                </button>
              </div>
            </div>

            {reminderStatus && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl bg-[#F2EFE9] px-4 py-2.5 text-center text-xs font-medium text-[#114232] dark:bg-[#0C1713] dark:text-[#D4AF6A]"
              >
                {reminderStatus}
              </p>
            )}
          </div>

          {/* Short Suitable Dua Box */}
          <div className="mt-6 rounded-2xl border border-[#E4DDD0] bg-[#FAF8F4] p-4 dark:border-[#23382F] dark:bg-[#0C1713]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                  {contextualDua.title}
                </p>
                <p className="mt-1.5 font-amiri text-xl leading-[1.9] text-[#114232] dark:text-[#F1EDE4]">
                  {contextualDua.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => speak(contextualDua.id, contextualDua.text)}
                aria-label={activeId === contextualDua.id ? 'إيقاف الصوت' : 'استماع للدعاء'}
                className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                  activeId === contextualDua.id
                    ? 'bg-[#9E7630] text-[#FAF8F4]'
                    : 'bg-[#FFFFFF] text-[#114232] border border-[#E4DDD0] hover:bg-[#F2EFE9] dark:border-[#23382F] dark:bg-[#13221C] dark:text-[#D4AF6A]'
                }`}
              >
                {activeId === contextualDua.id ? (
                  <Square className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <p className="mt-2 border-t border-[#E4DDD0] pt-2 text-xs text-[#5A655F] dark:border-[#23382F] dark:text-[#9EB0A6]">
              {contextualDua.note}
            </p>
          </div>
        </div>

        {/* Visual Interactive Diagram + Lap Log + Next Step Guidance */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {mode === 'tawaf' ? (
            <TawafDiagram currentLap={Math.max(1, currentLap)} />
          ) : (
            <SaiDiagram currentLap={Math.max(1, currentLap)} />
          )}

          {Object.keys(lapTimes).length > 0 && (
            <div className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-5 dark:border-[#23382F] dark:bg-[#13221C]">
              <p className="text-xs font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                سجل توقيت الأشواط المسجلة
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#38443E] dark:text-[#C5D1CA]">
                {Object.entries(lapTimes).map(([lapNum, sec]) => (
                  <span key={lapNum} className="font-mono-num">
                    الشوط {lapNum}: <strong className="text-[#114232] dark:text-[#D4AF6A]">{formatDuration(sec)}</strong>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Completion / Next Step Card */}
          <div className="rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-6 dark:border-[#23382F] dark:bg-[#13221C]">
            {currentLap >= 7 ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-[#114232] dark:text-[#68C5A0]">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-amiri text-xl font-bold">
                      {mode === 'tawaf'
                        ? 'تمت أشواط الطواف السبعة بحمد الله'
                        : 'تمت أشواط السعي السبعة بحمد الله'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A655F] dark:text-[#9EB0A6]">
                      {mode === 'tawaf'
                        ? 'غطِّ كتفك الأيمن الآن، ثم صلِّ ركعتي الطواف خلف مقام إبراهيم أو في أي موضع مناسب، واشرب من ماء زمزم، وبعدها ابدأ السعي.'
                        : 'اكتمل السعي عند المروة. انتقل الآن إلى الحلق أو التقصير لإتمام التحلل من العمرة.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {mode === 'tawaf' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onModeChange('sai')}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#114232] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] hover:bg-[#0C3125] dark:bg-[#1D6A50]"
                      >
                        <span>الانتقال إلى عداد السعي</span>
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {onOpenRitualSection && (
                        <button
                          type="button"
                          onClick={() => onOpenRitualSection('prayer-zamzam')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6CEBE] px-4 py-2.5 text-xs font-medium text-[#114232] hover:bg-[#F2EFE9] dark:border-[#23382F] dark:text-[#D4AF6A]"
                        >
                          <span>صفة ركعتي الطواف وزمزم</span>
                        </button>
                      )}
                    </>
                  ) : (
                    onOpenRitualSection && (
                      <button
                        type="button"
                        onClick={() => onOpenRitualSection('halq-taqsir')}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#114232] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] hover:bg-[#0C3125] dark:bg-[#1D6A50]"
                      >
                        <span>خطوة الحلق أو التقصير</span>
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#9E7630] dark:text-[#D4AF6A]">
                  تنبيه عملي أثناء النسك
                </p>
                <p className="text-sm leading-relaxed text-[#38443E] dark:text-[#C5D1CA]">
                  {mode === 'tawaf'
                    ? 'احرص على الطواف من خارج حجر إسماعيل، وتكفي الإشارة للحجر الأسود باليد اليمنى دون مزاحمة. إذا أقيمت الصلاة فتوقف وصلِّ ثم أكمل نفس الشوط.'
                    : 'تبدأ الأشواط الفردية (١، ٣، ٥، ٧) من الصفا وتنتهي بالمروة، والأشواط الزوجية (٢، ٤، ٦) من المروة إلى الصفا، ولا يُشترط الوضوء لصحة السعي.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
