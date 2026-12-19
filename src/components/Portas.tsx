import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { irPara, ligarPortas } from '../lib/rolagem';

const curva = [0.77, 0, 0.175, 1] as const;
const folha = (lado: -1 | 1) => ({
  fora: { transform: `translateX(${lado * 101}%)` },
  fecha: { transform: 'translateX(0%)', transition: { duration: 0.42, ease: curva } },
  abre: { transform: `translateX(${lado * 101}%)`, transition: { duration: 0.6, delay: 0.05, ease: curva } },
});

/** Duas portas de armário: abrem a página (CSS puro) e, nos links do menu, se fecham, trocam de seção e se abrem. */
export function Portas() {
  const [destino, setDestino] = useState<string | null>(null);
  useEffect(() => ligarPortas(setDestino), []);

  const aoFechar = () => {
    if (destino) irPara(destino);
    setDestino(null);
  };

  return (
    <>
      <div className="abertura" aria-hidden="true">
        <i className="porta" />
        <i className="porta" />
      </div>
      <AnimatePresence>
        {destino && (
          <m.div key="portas" data-portas aria-hidden="true" className="fixed inset-0 z-50 flex" initial="fora" animate="fecha" exit="abre">
            <m.i className="porta" variants={folha(-1)} />
            <m.i className="porta" variants={folha(1)} onAnimationComplete={(estado) => estado === 'fecha' && aoFechar()} />
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
