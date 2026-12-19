import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __deferredPWAInstallPrompt?: Event | null;
    __pwaUpdateSW?: (reloadPage?: boolean) => Promise<void>;
  }
}

window.addEventListener('beforeinstallprompt', (e: Event) => {
  e.preventDefault();
  window.__deferredPWAInstallPrompt = e;
  window.dispatchEvent(new CustomEvent('pwa:prompt-available'));
});

if ('serviceWorker' in navigator) {
  const updateSW = registerSW({
    immediate: true,
    onOfflineReady() {
      window.dispatchEvent(new CustomEvent('pwa:offline-ready'));
    },
    onNeedRefresh() {
      window.dispatchEvent(new CustomEvent('pwa:need-refresh'));
    },
  });
  window.__pwaUpdateSW = updateSW;
}

createRoot(document.getElementById('root')!).render(<App />);
