import '@fontsource/trirong/latin-200.css';
import '@fontsource/trirong/latin-300.css';
import '@fontsource-variable/albert-sans/wght.css';
import 'lenis/dist/lenis.css';
import './index.css';
import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const raiz = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML já vem pronto (scripts/prerender.mjs) e o React só o liga.
// Dentro de startTransition ele faz isso em fatias curtas, sem travar a tela.
if (raiz.firstElementChild) startTransition(() => void hydrateRoot(raiz, app));
else createRoot(raiz).render(app);
