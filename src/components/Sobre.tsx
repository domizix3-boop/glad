import { deslizar } from '../lib/rolagem';
import { Endireitar, Parallax } from '../lib/movimento';
import { Foto } from './Foto';

export function Sobre() {
  return (
    <section id="sobre" tabIndex={-1} className="overflow-hidden pb-24 pt-20 md:pb-36 md:pt-28">
      <div className="caixa grid gap-14 xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] xl:gap-20">
        <div className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 xl:block xl:pt-16">
          <h2 className="titulo">Quem entra na sua casa</h2>
          <div>
          <p className="mt-8 font-titulo md:mt-2 xl:mt-8 text-[1.4rem] font-light leading-[1.5] lg:text-[1.55rem]">
            Gladys Postachian é referência em organização residencial no Rio de Janeiro e está à frente de uma equipe dedicada.
          </p>
          <p className="mt-6 max-w-[32rem] text-terra">
            O trabalho equilibra técnica impecável e sensibilidade. Cada projeto respeita a identidade e a intimidade de quem mora ali. Nada de padrão genérico: a casa continua com a sua cara, só que leve.
          </p>
          <a href="#como-funciona" onClick={(e) => deslizar(e, 'como-funciona')} className="link mt-8 inline-flex min-h-11 items-center">
            Veja como funciona
          </a>
          </div>
        </div>

        {/* três fotos desencontradas, que se endireitam ao entrar */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-[1.4fr_1fr_1fr] md:items-start lg:gap-5">
          <Parallax forca={14} className="col-span-2 md:col-span-1">
            <Endireitar giro={-2.6} x={-14} y={30} className="moldura aspect-[5/4] md:aspect-[4/6.4]">
              <Foto nome="cama" alt="Quarto claro com cama de madeira e roupa de cama branca" sizes="(min-width: 1280px) 22vw, (min-width: 768px) 40vw, 100vw" />
            </Endireitar>
          </Parallax>
          <Parallax forca={44} className="md:mt-[13.5rem] lg:mt-[18rem] xl:mt-[16.5rem]">
            <Endireitar giro={3.4} x={10} y={44} atraso={0.08} className="moldura aspect-[4/5] md:aspect-[4/5.7]">
              <Foto nome="cabides" alt="Camisetas verde-sálvia alinhadas em cabides de madeira" sizes="(min-width: 1280px) 16vw, (min-width: 768px) 28vw, 50vw" />
            </Endireitar>
          </Parallax>
          <Parallax forca={26} className="md:mt-12">
            <Endireitar giro={-3} x={18} y={30} atraso={0.16} className="moldura aspect-[4/5] md:aspect-[4/5.7]">
              <Foto nome="vaso" alt="Vaso claro sobre um bloco de pedra, com um ramo verde ao lado" sizes="(min-width: 1280px) 16vw, (min-width: 768px) 28vw, 50vw" />
            </Endireitar>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
