import { useEffect, useState } from 'react';
import { Parallax } from '../lib/movimento';

const dias = [
  { curto: 'dom', nome: 'domingo' },
  { curto: 'seg', nome: 'segunda' },
  { curto: 'ter', nome: 'terça' },
  { curto: 'qua', nome: 'quarta' },
  { curto: 'qui', nome: 'quinta' },
  { curto: 'sex', nome: 'sexta' },
  { curto: 'sáb', nome: 'sábado' },
];
const ABRE = 8;
const FECHA = 22;

type Agora = { dia: number; hora: number; relogio: string };

/** Dia e hora no Rio, seja qual for o fuso de quem visita. */
function noRio(data = new Date()): Agora {
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(data);
  const ler = (t: string) => partes.find((p) => p.type === t)!.value;
  return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(ler('weekday')), hora: Number(ler('hour')) + Number(ler('minute')) / 60, relogio: `${Number(ler('hour'))}h${ler('minute')}` };
}

function recado({ dia, hora }: Agora) {
  if (dia !== 0 && hora >= ABRE && hora < FECHA) return 'Em horário de atendimento agora, até as 22h.';
  if (dia !== 0 && hora < ABRE) return 'O atendimento de hoje começa às 8h.';
  if (dia === 0 || dia === 6) return 'Domingo é dia de descanso. O atendimento volta na segunda, às 8h.';
  return 'O atendimento de hoje já encerrou. Volta amanhã, às 8h.';
}

const pct = (h: number) => `${(h / 24) * 100}%`;

export function Area() {
  const [agora, setAgora] = useState<Agora | null>(null);
  useEffect(() => {
    setAgora(noRio());
    const t = setInterval(() => setAgora(noRio()), 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="area" tabIndex={-1} className="relative isolate flex min-h-[50rem] flex-col justify-between overflow-hidden bg-[#8EA294] md:min-h-[min(52rem,100svh)]">
      <div className="absolute inset-x-0 -inset-y-10 -z-10">
        <Parallax forca={40} className="h-full">
          <picture>
            <source media="(max-width: 767px)" type="image/avif" srcSet="/img/rio-movel-480.avif 480w, /img/rio-movel-800.avif 800w" sizes="100vw" />
            <source media="(max-width: 767px)" type="image/webp" srcSet="/img/rio-movel-480.webp 480w, /img/rio-movel-800.webp 800w" sizes="100vw" />
            <source type="image/avif" srcSet="/img/rio-1200.avif 1200w, /img/rio-1920.avif 1920w, /img/rio-2560.avif 2560w" sizes="100vw" />
            <img
              src="/img/rio-1920.webp"
              srcSet="/img/rio-1200.webp 1200w, /img/rio-1920.webp 1920w, /img/rio-2560.webp 2560w"
              sizes="100vw"
              alt="Cristo Redentor e as montanhas da Floresta da Tijuca em névoa verde"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[60%_50%]"
            />
          </picture>
        </Parallax>
      </div>

      <div className="caixa pt-20 md:pt-28">
        <h2 className="titulo max-w-[11ch]">Tijuca e Rio de Janeiro</h2>
      </div>

      <div className="caixa pb-5 md:pb-10">
        <div className="grid gap-7 rounded-2xl bg-osso/95 px-6 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-14 md:px-9 md:py-8">
          <div>
            <p className="font-titulo text-[1.35rem] font-light leading-snug md:text-[1.5rem]">Segunda a sábado, das 8h às 22h</p>
            <p className="mt-1.5 min-h-[1.65rem] text-terra">{agora ? recado(agora) : ''}</p>
          </div>
          <div>
            <ul className="flex justify-between gap-1" aria-label="Dias de atendimento">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                const hoje = agora?.dia === d;
                return (
                  <li key={d} className={`grid h-9 min-w-9 place-items-center rounded-full px-2 text-[0.95rem] ${hoje ? 'bg-salvia-escura text-osso' : ''} ${d === 0 && !hoje ? 'text-terra line-through decoration-1' : ''}`}>
                    <span aria-hidden="true">{dias[d].curto}</span>
                    <span className="sr-only">
                      {dias[d].nome}
                      {d === 0 ? ', sem atendimento' : ''}
                      {hoje ? ', hoje' : ''}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="relative mt-4 h-9" aria-hidden="true">
              <span className="absolute inset-x-0 top-1.5 h-px bg-bege" />
              <span className="absolute top-1.5 h-[3px] -translate-y-px rounded-full bg-salvia-escura" style={{ left: pct(ABRE), right: pct(24 - FECHA) }} />
              <span className="absolute top-4 -translate-x-1/2 text-[0.9rem]" style={{ left: pct(ABRE) }}>8h</span>
              <span className="absolute top-4 -translate-x-1/2 text-[0.9rem]" style={{ left: pct(FECHA) }}>22h</span>
              {agora && (
                <span className="absolute top-1.5 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-osso bg-cafe" style={{ left: pct(agora.hora) }} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
