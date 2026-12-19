import { Suspense, type ReactNode } from 'react';

/**
 * Liga cada seção só quando ela está perto da tela.
 *
 * O HTML já vem pronto do build. Aqui o React espera o primeiro sinal de uso e a seção ficar a menos
 * de 600px da tela para ligar eventos e animações: o celular não gasta processador no começo com o
 * que ainda não se vê.
 *
 * Atenção: nada acima destas seções pode ter estado que mude (ver App.tsx). Se o pai renderizar de novo
 * antes da hora, o React joga fora o HTML pronto e a seção some até ser refeita.
 */
const SINAIS = ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown', 'resize'];
const primeiroUso = new Promise<void>((ok) => {
  if (typeof window === 'undefined') return;
  const usar = () => {
    SINAIS.forEach((s) => removeEventListener(s, usar));
    ok();
  };
  if (scrollY > 0) usar(); // recarregou no meio da página ou abriu com #secao
  else SINAIS.forEach((s) => addEventListener(s, usar, { passive: true }));
});

const prontas = new Set<string>();
const esperas = new Map<string, Promise<void>>();

function aproximar(id: string) {
  let espera = esperas.get(id);
  if (!espera) {
    const ligar = new Promise<void>((resolver) => {
      const el = document.getElementById(id);
      if (!el) return resolver(); // desenvolvimento: ainda não há HTML pronto
      const o = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          resolver();
        },
        { rootMargin: '600px 0px' },
      );
      void primeiroUso.then(() => o.observe(el));
    });
    espera = ligar.then(() => void prontas.add(id));
    esperas.set(id, espera);
  }
  return espera;
}

function Portao({ id, children }: { id: string; children: ReactNode }) {
  if (typeof window !== 'undefined' && !prontas.has(id)) throw aproximar(id);
  return <>{children}</>;
}

/** `id` é o mesmo id do elemento principal da seção. */
export function AoChegarPerto({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Portao id={id}>{children}</Portao>
    </Suspense>
  );
}
