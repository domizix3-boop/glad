import type Lenis from 'lenis';
import type { MouseEvent } from 'react';

let lenis: Lenis | null = null;
export const calmo = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const travada = () => document.documentElement.style.overflow === 'hidden';

/** Prepara o scroll suave, que só é baixado no primeiro uso do mouse (no toque, a rolagem do aparelho já é suave). */
export function ligarRolagemSuave() {
  const eventos = ['pointermove', 'wheel'] as const;
  let vivo = true;
  const ligar = async (e: Event) => {
    if (e instanceof PointerEvent && e.pointerType !== 'mouse') return;
    soltar();
    if (calmo()) return;
    const { default: Lenis } = await import('lenis');
    if (!vivo) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    if (travada()) lenis.stop();
  };
  const soltar = () => eventos.forEach((n) => removeEventListener(n, ligar));
  eventos.forEach((n) => addEventListener(n, ligar, { passive: true }));
  return () => {
    vivo = false;
    soltar();
    lenis?.destroy();
    lenis = null;
  };
}

export function travarRolagem(travar: boolean) {
  if (travar) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = travar ? 'hidden' : '';
}

// o Lenis ignora scroll-padding: sem este desconto o título pararia atrás do menu fixo
const folga = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

function chegar(alvo: HTMLElement) {
  history.replaceState(null, '', `#${alvo.id}`);
  alvo.focus({ preventScroll: true });
}

/** Salta para uma seção, sem mostrar o caminho: quem faz a transição são as portas. */
export function irPara(id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true, offset: -folga() });
  else alvo.scrollIntoView();
  chegar(alvo);
}

/** Desliza até uma seção vizinha. */
export function deslizar(e: MouseEvent, id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  e.preventDefault();
  if (e.detail === 0 || calmo()) return irPara(id);
  if (lenis) lenis.scrollTo(alvo, { offset: -folga(), duration: 1.3 });
  else alvo.scrollIntoView({ behavior: 'smooth' });
  chegar(alvo);
}

let fecharPortas: ((id: string) => void) | null = null;

/** As portas se apresentam aqui; a partir daí os links do menu passam por elas. */
export function ligarPortas(f: (id: string) => void) {
  fecharPortas = f;
  return () => {
    fecharPortas = null;
  };
}

/** Com o mouse ou o dedo há transição; com o teclado (detail 0) ou movimento reduzido, vai direto. */
export function navegar(e: MouseEvent, id: string) {
  e.preventDefault();
  if (!fecharPortas || e.detail === 0 || calmo()) irPara(id);
  else fecharPortas(id);
}
