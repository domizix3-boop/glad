import { animate } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent, type RefAttributes } from 'react';
import { calmo } from '../lib/rolagem';

type Janela = { x: number; largura: number };
type Geometria = { INTEIRO: Janela; JANELA_MOVEL: Janela };
type Desenho = ComponentType<{ className?: string } & RefAttributes<SVGSVGElement>>;

const INICIO = 98;
/** Onde a linha para sozinha: um lado pronto, o outro à espera de quem visita. */
const convite = () => (noCelular() ? 50 : 40);
const noCelular = () => matchMedia('(max-width: 767px)').matches;

/** O armário que se arruma: à esquerda da linha, o antes; à direita, o depois. */
export function AntesDepois() {
  const palco = useRef<HTMLDivElement>(null);
  const desenho = useRef<SVGSVGElement>(null);
  const linha = useRef<HTMLDivElement>(null);
  const feito = useRef<HTMLDivElement>(null);
  const alcance = useRef<HTMLInputElement>(null);
  const pecas = useRef<{ el: Element; gatilho: number }[]>([]);
  const geo = useRef<Geometria | null>(null);
  const roteiro = useRef<{ stop: () => void } | null>(null);
  const posicao = useRef(0);
  const [Armario, setArmario] = useState<Desenho | null>(null);
  const [usou, setUsou] = useState(false);

  /** Põe a linha em p (0 a 100, da esquerda) e arruma tudo o que fica à direita dela. */
  const mover = useCallback((p: number) => {
    const g = geo.current;
    const largura = palco.current?.clientWidth ?? 0;
    if (!g || !largura) return;
    p = Math.min(100, Math.max(0, p));
    posicao.current = p;
    const vista = noCelular() ? g.JANELA_MOVEL : g.INTEIRO;
    const x = vista.x + (vista.largura * p) / 100;
    if (linha.current) linha.current.style.transform = `translateX(${(largura * p) / 100}px)`;
    if (feito.current) feito.current.style.transform = `scaleX(${1 - p / 100})`;
    for (const { el, gatilho } of pecas.current) el.classList.toggle('ok', gatilho >= x);
    desenho.current?.style.setProperty('--luz', String(1 - p / 100));
    if (alcance.current) {
      alcance.current.value = String(Math.round(p));
      alcance.current.setAttribute('aria-valuetext', `${100 - Math.round(p)}% arrumado`);
    }
  }, []);

  // o desenho é grande: só é baixado quando a seção se aproxima
  useEffect(() => {
    let vivo = true;
    void Promise.all([import('./Armario'), import('../lib/armario')]).then(([c, g]) => {
      if (!vivo) return;
      geo.current = g;
      setArmario(() => c.Armario as Desenho);
    });
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    const svg = desenho.current;
    const alvo = palco.current;
    if (!Armario || !svg || !alvo) return;
    pecas.current = [...svg.querySelectorAll('[data-peca]')].map((el) => ({ el, gatilho: Number(el.getAttribute('data-peca')) }));
    svg.classList.add('sem-transicao');
    mover(calmo() ? 50 : INICIO);
    void svg.getBoundingClientRect();
    svg.classList.remove('sem-transicao');

    const aoMudarTamanho = () => mover(posicao.current);
    addEventListener('resize', aoMudarTamanho);
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        if (calmo()) return;
        roteiro.current = animate(INICIO, convite(), { duration: 3.2, delay: 0.5, ease: [0.5, 0, 0.2, 1], onUpdate: mover });
      },
      { threshold: 0.55 },
    );
    o.observe(alvo);
    return () => {
      o.disconnect();
      roteiro.current?.stop();
      removeEventListener('resize', aoMudarTamanho);
    };
  }, [Armario, mover]);

  const assumir = () => {
    roteiro.current?.stop();
    setUsou(true);
  };
  const seguir = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mover(((e.clientX - r.left) / r.width) * 100);
  };
  const aoTocar = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    assumir();
    seguir(e);
  };
  const teclado = (e: KeyboardEvent<HTMLInputElement>) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) assumir();
  };

  return (
    <section id="antes-depois" tabIndex={-1} className="relative overflow-hidden bg-linho pt-24 md:pt-32">
      <div className="caixa">
        <h2 className="titulo mx-auto w-fit text-center md:text-left">
          <span className="block">Agora existe um antes</span>
          <span className="block md:pl-[2.6em]">e um depois.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-center text-lg text-terra">
          É o que conta quem já viveu essa mudança. Arraste a linha e arrume você também.
        </p>

        <div className="mt-14 flex items-start justify-between gap-6 md:mt-16">
          <p className="max-w-[10rem] md:max-w-none">
            <span className="block font-titulo text-2xl md:text-3xl">Antes</span>
            <span className="text-terra">um sentimento de estagnação</span>
          </p>
          <p className="max-w-[10rem] text-right md:max-w-none">
            <span className="block font-titulo text-2xl md:text-3xl">Depois</span>
            <span className="text-terra">a vida fluindo novamente</span>
          </p>
        </div>

        <div className="so-com-js relative mt-3">
          <input
            ref={alcance}
            type="range"
            min={0}
            max={100}
            step={5}
            defaultValue={0}
            aria-label="Linha entre o antes e o depois do armário"
            aria-valuetext="100% arrumado"
            className="alcance sr-only"
            onKeyDown={teclado}
            onChange={(e) => mover(Number(e.target.value))}
          />
          <div
            ref={palco}
            className="palco relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={aoTocar}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && seguir(e)}
          >
            <div className="relative h-16">
              <div className="pontilhado absolute inset-x-0 top-1/2" />
              <div ref={feito} className="absolute inset-x-0 top-1/2 h-[3px] origin-right -translate-y-1/2 bg-salvia-escura" />
            </div>
            <div className="janela-armario">{Armario && <Armario ref={desenho} className="armario armario-inteiro" />}</div>
            <div ref={linha} className="pointer-events-none absolute inset-y-0 left-0 w-0">
              <span className="absolute bottom-0 left-0 top-8 w-0.5 -translate-x-1/2 bg-osso shadow-[0_0_0_0.5px_rgb(77_90_69/0.45)]" />
              <span className={`alvo absolute left-0 top-8 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-salvia-escura bg-osso ${usou ? '' : 'alvo-chama'}`}>
                <span className="h-3 w-3 rounded-full bg-salvia-escura" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="piso h-14 md:h-20" />
    </section>
  );
}
