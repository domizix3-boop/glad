import { m, useReducedMotion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { MENSAGEM_PADRAO, TELEFONE_FMT, whatsapp } from '../lib/conteudo';
import { WhatsApp } from './Icones';

/** Fecho: as portas do começo reaparecem e se abrem para o mesmo armário, agora todo no lugar. */
export function Contato() {
  const calmo = useReducedMotion();
  const [armario, setArmario] = useState<ReactNode>(null);

  useEffect(() => {
    let vivo = true;
    void Promise.all([import('./Armario'), import('../lib/armario')]).then(([{ Armario }, { JANELA_FINAL }]) => {
      if (vivo) setArmario(<Armario nome="fim" vista={JANELA_FINAL} so={[4, 5]} className="armario" />);
    });
    return () => {
      vivo = false;
    };
  }, []);

  const porta = (lado: -1 | 1) => ({
    variants: { fechada: { transform: 'translateX(0%)' }, aberta: { transform: `translateX(${lado * 101}%)` } },
    transition: calmo ? { duration: 0 } : { duration: 1.4, delay: 0.3, ease: [0.77, 0, 0.175, 1] as const },
  });

  return (
    <section id="contato" tabIndex={-1} className="overflow-hidden pt-20 md:pt-32">
      <div className="caixa grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
        <div className="lg:self-center lg:pb-32">
          <h2 className="titulo max-w-[13ch] lg:!text-[4.2rem] xl:!text-[5rem] lg:!leading-[1.08]">Um espaço leve começa com uma conversa</h2>
          <p className="mt-7 text-lg text-terra md:mt-9">Atendimento personalizado, com vagas limitadas por mês.</p>
          <a
            href={whatsapp(MENSAGEM_PADRAO)}
            target="_blank"
            rel="noopener"
            className="botao botao-salvia mt-9 w-full !justify-start gap-5 !rounded-2xl px-6 py-6 text-left sm:w-auto sm:gap-7 sm:px-9 sm:py-8 md:mt-12"
          >
            <WhatsApp className="h-10 w-10 sm:h-12 sm:w-12" />
            <span>
              <span className="block text-[1.1rem] sm:text-[1.2rem]">Fale com a Gladys</span>
              <span className="mt-0.5 block whitespace-nowrap font-titulo text-[1.45rem] font-light leading-tight sm:text-[2.1rem]">{TELEFONE_FMT}</span>
            </span>
          </a>
        </div>
        {/* em pé sobre o rodapé, que faz de piso */}
        <m.div
          className="so-com-js relative mx-auto aspect-[480/548] w-full max-w-[24rem] overflow-hidden lg:max-w-none"
          initial="fechada"
          whileInView="aberta"
          viewport={{ once: true, amount: 0.5 }}
        >
          {armario}
          <m.i data-porta {...porta(-1)} className="absolute inset-y-0 left-0 w-1/2 border-r border-areia bg-linho" aria-hidden="true">
            <span className="absolute inset-4 rounded-sm border border-areia" />
            <span className="absolute right-[0.4rem] top-1/2 h-16 w-[3px] -translate-y-1/2 rounded-full bg-salvia-escura" />
          </m.i>
          <m.i data-porta {...porta(1)} className="absolute inset-y-0 right-0 w-1/2 bg-linho" aria-hidden="true">
            <span className="absolute inset-4 rounded-sm border border-areia" />
            <span className="absolute left-[0.4rem] top-1/2 h-16 w-[3px] -translate-y-1/2 rounded-full bg-salvia-escura" />
          </m.i>
        </m.div>
      </div>
    </section>
  );
}
