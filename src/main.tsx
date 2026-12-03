import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import 'katex/dist/katex.min.css';
import './index.css';
import './lib/firebase';

const isCapacitorNative = Boolean(
  typeof window !== 'undefined' && (window as any).Capacitor?.isNativePlatform?.()
);

if (isCapacitorNative && 'serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  Promise.all([
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister()))),
    'caches' in window
      ? caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      : Promise.resolve([]),
  ])
    .then(([unregResults]) => {
      const unregisteredAny = Array.isArray(unregResults) && unregResults.some(Boolean);
      if ((hadController || unregisteredAny) && !sessionStorage.getItem('rp_sw_cleared')) {
        sessionStorage.setItem('rp_sw_cleared', '1');
        window.location.reload();
      }
    })
    .catch(() => {});
}

(window as any).__rpBooted = true;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

if (
  !isCapacitorNative &&
  'serviceWorker' in navigator &&
  window.location.protocol === 'https:'
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
