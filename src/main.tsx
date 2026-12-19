import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

if (typeof console !== 'undefined') {
  console.log(
    '%c《瞿門秘笈》%c 天下武功，唯快不破；學測數學，唯準不敗。\n試試在搜尋框輸入「華山論劍」、「九陰真經」或「小李飛刀」，或連點左上角「瞿門」印章五下。',
    'background:#9e2a2b;color:#faf7f0;padding:2px 6px;border-radius:2px;font-weight:bold;',
    'color:#c8a664;font-weight:500;'
  );
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // ignore registration errors
    });
  });
}
