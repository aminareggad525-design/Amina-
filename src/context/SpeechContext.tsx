import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface SpeechContextValue {
  activeId: string | null;
  isSupported: boolean;
  rate: number;
  setRate: (rate: number) => void;
  speechNotice: string | null;
  speak: (id: string, text: string) => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

export const SpeechProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);
  const [rate, setRate] = useState<number>(0.9);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setSpeechNotice('المتصفح الحالي لا يدعم النطق الصوتي المدمج.');
        return;
      }

      if (activeId === id) {
        stop();
        return;
      }

      window.speechSynthesis.cancel();
      setSpeechNotice(null);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = rate;
      utterance.pitch = 1;

      const availableVoices =
        voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const arabicVoice =
        availableVoices.find((v) => v.lang.toLowerCase().startsWith('ar-sa')) ||
        availableVoices.find((v) => v.lang.toLowerCase().startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      utterance.onend = () => {
        setActiveId((current) => (current === id ? null : current));
      };

      utterance.onerror = () => {
        setActiveId((current) => (current === id ? null : current));
        setSpeechNotice('تعذر تشغيل النطق الصوتي العربي على هذا الجهاز؛ يُرجى التحقق من أصوات النظام.');
      };

      setActiveId(id);
      window.speechSynthesis.speak(utterance);
    },
    [activeId, rate, stop]
  );

  return (
    <SpeechContext.Provider
      value={{
        activeId,
        isSupported,
        rate,
        setRate,
        speechNotice,
        speak,
        stop,
      }}
    >
      {children}
    </SpeechContext.Provider>
  );
};

export function useSpeechContext() {
  const ctx = useContext(SpeechContext);
  if (!ctx) {
    throw new Error('useSpeechContext must be used within a SpeechProvider');
  }
  return ctx;
}
