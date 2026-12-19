import { useEffect, useState } from 'react';
import { MENSAGEM_PADRAO, whatsapp } from '../lib/conteudo';
import { WhatsApp } from './Icones';

/** Botão fixo do WhatsApp: some no topo, nos ambientes e no contato, onde já há um. */
export function BotaoFixo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const naTela = new Set<Element>();
    const o = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) naTela.add(e.target);
        else naTela.delete(e.target);
      }
      setVisivel(naTela.size === 0);
    });
    for (const id of ['inicio', 'ambientes', 'contato']) {
      const el = document.getElementById(id);
      if (el) o.observe(el);
    }
    return () => o.disconnect();
  }, []);

  return (
    <a
      href={whatsapp(MENSAGEM_PADRAO)}
      target="_blank"
      rel="noopener"
      aria-label="Fale com a Gladys no WhatsApp"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      className={`fixed bottom-4 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-salvia-escura text-osso shadow-[0_12px_24px_-10px_rgb(45_39_34/0.7)] transition-[transform,opacity,visibility] duration-300 ease-saida active:scale-95 sm:bottom-6 sm:right-6 ${
        visivel ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <WhatsApp className="h-7 w-7" />
    </a>
  );
}
