import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Torto = { x?: number; y?: number; giro?: number };

/**
 * O gesto da página inteira: o que entra na tela chega torto e se endireita.
 * Nada fica invisível à espera; a peça já está lá, só fora do lugar.
 */
export function Endireitar({ children, x = 0, y = 24, giro = 2, atraso = 0, className }: Torto & { children: ReactNode; atraso?: number; className?: string }) {
  const calmo = useReducedMotion();
  return (
    <m.div
      data-torto
      className={className}
      initial={{ transform: `translate(${x}px, ${y}px) rotate(${giro}deg)` }}
      whileInView={{ transform: 'translate(0px, 0px) rotate(0deg)' }}
      viewport={{ once: true, amount: 0.3 }}
      transition={calmo ? { duration: 0 } : { duration: 1.1, delay: atraso, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </m.div>
  );
}

/** Profundidade leve: o conteúdo anda um pouco mais devagar (ou mais rápido) que a página. Só em telas largas. */
export function Parallax({ children, forca = 28, className = '' }: { children: ReactNode; forca?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [forca, -forca]);
  return (
    <m.div ref={ref} style={{ y }} className={`parallax ${className}`}>
      {children}
    </m.div>
  );
}
