import { m, useReducedMotion } from 'framer-motion';
import { passos } from '../lib/conteudo';

const tecidos = ['#EDE6DB', '#E4DAC9', '#DDE2D5', '#C9D1BE'];

/** As quatro etapas penduradas num varão: chegam amontoadas num canto e se espaçam. */
export function ComoFunciona() {
  const calmo = useReducedMotion();
  return (
    <section id="como-funciona" tabIndex={-1} className="overflow-hidden py-20 md:py-32">
      <div className="caixa">
        <h2 className="titulo">Como funciona</h2>
        <p className="mt-5 max-w-[32rem] text-lg text-terra">Quatro etapas, do primeiro contato à entrega.</p>
      </div>

      <div className="relative mt-12 md:mt-16">
        {/* o varão fica parado; no celular, as peças deslizam por ele */}
        <div className="absolute inset-x-0 top-2 h-[7px] bg-gradient-to-b from-[#C9B697] to-[#A48E6E]" aria-hidden="true" />
        <m.ol
          className="trilho-passos caixa relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-0 scroll-px-5 sm:scroll-px-8 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible"
          tabIndex={0}
          aria-label="Etapas do trabalho"
          initial="junto"
          whileInView="solto"
          viewport={{ once: true, amount: 0.35 }}
        >
          {passos.map((p, i) => (
            <m.li
              key={p.titulo}
              data-torto
              className="w-[17rem] shrink-0 snap-start sm:w-[19rem] lg:w-auto"
              style={{ transformOrigin: '50% 0' }}
              variants={{
                junto: { transform: `translateX(${-i * 58}%) rotate(${[3, -4, 5, -3][i]}deg)` },
                solto: { transform: 'translateX(0%) rotate(0deg)', transition: calmo ? { duration: 0 } : { type: 'spring', duration: 1.5, bounce: 0.22, delay: (3 - i) * 0.07 } },
              }}
            >
              <div className="peca-passo flex h-full flex-col">
                <svg viewBox="0 0 300 108" className="block w-full shrink-0" aria-hidden="true">
                  <path d="M150 62V44C150 34 163 33 163 18A13 13 0 1 0 137 18" fill="none" stroke="#6B5D4D" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M112 72Q150 46 188 72L150 84Z" fill="#B99A72" />
                  <path d="M108 66Q150 96 192 66L214 70Q276 82 300 108.500H0Q24 82 86 70Z" fill={tecidos[i]} />
                </svg>
                <div className="flex min-h-[17rem] flex-1 flex-col rounded-b-[3px] px-7 pb-10 pt-3" style={{ background: tecidos[i] }}>
                  <span className="font-titulo text-[3.4rem] font-extralight leading-none">{i + 1}</span>
                  <h3 className="titulo-menor mt-6">{p.titulo}</h3>
                  <p className="mt-2 text-[1.02rem] leading-relaxed">{p.texto}</p>
                </div>
                <div className="-mt-4 border-t border-dashed border-cafe/25" aria-hidden="true" />
              </div>
            </m.li>
          ))}
        </m.ol>
      </div>
    </section>
  );
}
