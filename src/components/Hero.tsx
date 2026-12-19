import { m, useScroll, useTransform } from 'framer-motion';
import { AVALIACOES, MENSAGEM_PADRAO, NOTA, whatsapp } from '../lib/conteudo';
import { Estrela, WhatsApp } from './Icones';

const larga = (ext: string) => `/img/topo-1200.${ext} 1200w, /img/topo-1920.${ext} 1920w, /img/topo-2560.${ext} 2560w`;
const estreita = (ext: string) => `/img/topo-movel-480.${ext} 480w, /img/topo-movel-800.${ext} 800w, /img/topo-movel-1080.${ext} 1080w`;

/** Celular e tablet em pé usam a foto vertical (o mesmo critério está nos preloads do index.html). */
const ESTREITA = '(max-width: 767px), (max-width: 1023px) and (orientation: portrait)';

const dados = [
  { rotulo: 'Onde', valor: 'Tijuca e Rio de Janeiro' },
  { rotulo: 'Quando', valor: 'Segunda a sábado, 8h às 22h' },
  { rotulo: 'Quem', valor: 'Gladys e equipe própria' },
];

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 120]);

  return (
    <section id="inicio" tabIndex={-1} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#E9E4DE]">
      <m.div style={{ y }} className="parallax absolute inset-0 -z-10">
        <picture>
          <source media={ESTREITA} type="image/avif" srcSet={estreita('avif')} sizes="100vw" />
          <source media={ESTREITA} type="image/webp" srcSet={estreita('webp')} sizes="100vw" />
          <source type="image/avif" srcSet={larga('avif')} sizes="100vw" />
          <img
            src="/img/topo-1920.webp"
            srcSet={larga('webp')}
            sizes="100vw"
            alt="Arara com roupas em tons de areia e terracota, diante de uma parede clara"
            {...{ fetchpriority: 'high' }}
            className="h-full w-full object-cover object-[50%_0%] md:object-[50%_40%] lg:object-[50%_30%]"
          />
        </picture>
      </m.div>

      <div className="topo-texto caixa flex-1 pb-10 pt-24 md:pt-[clamp(6.5rem,15svh,9.5rem)]">
        <div className="md:mx-auto md:w-fit">
          <h1 className="text-[clamp(2.9rem,14.4vw,3.9rem)] leading-[1.08] md:text-[clamp(3.6rem,6.5vw,7.2rem)]" style={{ fontWeight: 200 }}>
            <span className="entra-a block">
              Organize <br className="md:hidden" />
              seu espaço.
            </span>{' '}
            <span className="entra-b block pl-[0.62em] md:pl-[1.75em]">
              Reencontre <br className="md:hidden" />
              sua leveza.
            </span>
          </h1>
          <p className="entra-c mt-5 max-w-[21rem] text-[1.06rem] md:ml-[clamp(6.5rem,11.55vw,12.8rem)] md:mt-6 md:max-w-[27rem] md:text-lg">
            Organização residencial de alto padrão na Tijuca e no Rio de Janeiro, com equipe especializada.
          </p>
        </div>
      </div>

      <div className="entra-c bg-osso/90 md:bg-osso/85 md:backdrop-blur-md">
        <div className="grid md:grid-cols-4 md:text-[0.95rem] lg:grid-cols-[1.06fr_1.3fr_1.08fr_1fr_1.2fr] xl:text-[1.0625rem]">
          {dados.map((d) => (
            <div key={d.rotulo} className="hidden flex-col justify-center border-r border-cafe/[0.14] px-4 py-5 md:flex lg:whitespace-nowrap lg:px-3.5 xl:px-6 2xl:px-8">
              <span className="text-[0.9rem] text-terra">{d.rotulo}</span>
              <span className="leading-snug">{d.valor}</span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 whitespace-nowrap px-5 py-4 md:flex-col md:items-start md:justify-center md:gap-0 md:px-4 md:py-5 lg:px-3.5 xl:px-6 2xl:px-8">
            <span className="text-[0.9rem] text-terra">No Google</span>
            <span className="flex items-center gap-1.5 leading-snug">
              {NOTA}
              <Estrela className="h-4 w-4 text-salvia-escura" />
              <span className="sr-only">estrelas,</span> {AVALIACOES}
            </span>
          </div>
          <a
            href={whatsapp(MENSAGEM_PADRAO)}
            target="_blank"
            rel="noopener"
            className="botao botao-salvia min-h-[4.25rem] !rounded-none text-[1.06rem] md:col-span-4 lg:col-span-1 lg:min-h-[6rem] lg:px-4"
          >
            <WhatsApp className="h-[1.35rem] w-[1.35rem]" /> Fale com a Gladys
          </a>
        </div>
      </div>
    </section>
  );
}
