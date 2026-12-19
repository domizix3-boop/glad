import Plus from 'lucide-react/dist/esm/icons/plus';
import { useState } from 'react';
import { AVALIACOES, NOTA, depoimentos } from '../lib/conteudo';
import { Endireitar } from '../lib/movimento';
import { Estrela } from './Icones';

// do tecido mais claro ao mais encorpado, como uma pilha bem dobrada
const tecidos = ['#F8F5EF', '#EDE6DB', '#E2D8C8', '#D5C7B1', '#C6B49B'];
const torcoes = [
  { x: -16, giro: -1.1 },
  { x: 20, giro: 0.8 },
  { x: -10, giro: 1.2 },
  { x: 24, giro: -0.9 },
  { x: -18, giro: 0.6 },
];

export function Depoimentos() {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <section id="depoimentos" tabIndex={-1} className="overflow-hidden bg-salvia py-20 md:py-32">
      <div className="caixa grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="titulo">Quem já reencontrou a leveza</h2>
          {/* selo em forma de etiqueta costurada */}
          <p className="etiqueta mt-9 inline-flex items-center gap-4 whitespace-nowrap bg-osso py-3.5">
            <span className="font-titulo text-[2.3rem] font-light leading-none">{NOTA}</span>
            <span className="leading-snug">
              <span className="flex gap-0.5 text-salvia-escura">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Estrela key={i} />
                ))}
              </span>
              no Google, {AVALIACOES}
            </span>
          </p>
        </div>

        <div>
          <ul className="relative">
            {depoimentos.map((d, i) => {
              const sim = aberto === i;
              return (
                <li key={d.destaque}>
                  <Endireitar {...torcoes[i]} y={0} atraso={i * 0.05}>
                    <div className={`dobra ${i < 4 ? 'mb-[3px]' : ''}`} style={{ background: tecidos[i] }}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={sim}
                          aria-controls={`dep-${i}`}
                          onClick={() => setAberto(sim ? null : i)}
                          className="flex min-h-[4.75rem] w-full items-center justify-between gap-5 py-4 pl-7 pr-5 text-left text-[1.2rem] leading-snug md:min-h-[5.5rem] md:pl-11 md:pr-8 md:text-[1.6rem]"
                        >
                          {d.destaque}
                          <Plus size={24} strokeWidth={1.3} aria-hidden="true" className={`shrink-0 transition-transform duration-300 ease-saida ${sim ? 'rotate-45' : ''}`} />
                        </button>
                      </h3>
                      <div id={`dep-${i}`} data-dobra className={`grid transition-[grid-template-rows,visibility] duration-[420ms] ease-saida ${sim ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
                        <blockquote className="overflow-hidden">
                          <p className="max-w-[44rem] px-7 pb-9 text-[1.1rem] leading-[1.7] md:px-11 md:pb-11 md:text-[1.2rem]">“{d.texto}”</p>
                        </blockquote>
                      </div>
                    </div>
                  </Endireitar>
                </li>
              );
            })}
          </ul>
          {/* a prateleira onde a pilha descansa */}
          <div className="-mx-3 h-3 rounded-[2px] bg-gradient-to-b from-[#D2B48D] to-[#B08E63] shadow-[0_22px_24px_-16px_rgb(45_39_34/0.55)] md:-mx-6" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
