import Check from 'lucide-react/dist/esm/icons/check';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down';
import Plus from 'lucide-react/dist/esm/icons/plus';
import { useRef, useState } from 'react';
import { ambientes, horarios, whatsapp, type Ambiente } from '../lib/conteudo';
import { Endireitar } from '../lib/movimento';
import { Foto } from './Foto';
import { WhatsApp } from './Icones';

/** Junta o que a pessoa escolheu numa mensagem pronta para o WhatsApp. */
function montarMensagem(escolhidos: Ambiente[], bairro: string, horario: string) {
  const partes = ['Oi, Gladys! Vi o seu site e quero organizar a minha casa.'];
  if (escolhidos.length) partes.push(`Por onde quero começar: ${escolhidos.map((a) => a.titulo).join('; ')}.`);
  if (bairro.trim()) partes.push(`Bairro: ${bairro.trim()}.`);
  if (horario) partes.push(`Melhor horário para conversar: ${horario.toLowerCase()}.`);
  return partes.join('\n');
}

function Cartao({ a, marcado, alternar, deitado }: { a: Ambiente; marcado: boolean; alternar: () => void; deitado?: boolean }) {
  return (
    <article
      className={`group relative flex h-full items-stretch gap-4 rounded-2xl p-2.5 transition-[background-color,box-shadow] duration-200 md:p-3 ${deitado ? 'md:min-h-[15rem] md:gap-6' : 'md:flex-col-reverse md:justify-between md:gap-0'} ${
        marcado ? 'bg-salvia-clara shadow-[inset_0_0_0_1.5px_#4D5A45]' : 'bg-osso'
      }`}
    >
      <div className={`moldura relative w-[5.75rem] shrink-0 self-stretch ${deitado ? 'md:w-[38%] lg:w-[46%]' : 'md:aspect-[5/4] md:w-full md:self-auto'}`}>
        <Foto
          nome={a.foto}
          alt={a.alt}
          sizes={deitado ? '(min-width: 768px) 24vw, 110px' : '(min-width: 768px) 32vw, 110px'}
          className="absolute inset-0"
        />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col justify-center py-2 pr-12 ${deitado ? 'md:py-4 md:pr-3' : 'md:flex-none md:justify-start md:px-3 md:pb-5 md:pt-3'}`}>
        <div>
          <h3 id={`amb-${a.id}`} className="titulo-menor">
            {a.titulo}
          </h3>
          <p className="mt-1.5 text-[0.98rem] leading-normal text-terra md:mt-2">{a.texto}</p>
        </div>
      </div>
      {/* o cartão inteiro marca e desmarca */}
      <input
        type="checkbox"
        checked={marcado}
        onChange={alternar}
        aria-labelledby={`amb-${a.id}`}
        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none rounded-2xl"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute grid h-11 w-11 place-items-center rounded-full transition-[background-color,color,transform] duration-200 ease-saida peer-active:scale-90 max-md:right-2.5 max-md:top-1/2 max-md:-translate-y-1/2 md:bottom-6 md:left-6 ${
          marcado ? 'bg-salvia-escura text-osso' : 'bg-linho text-cafe group-hover:bg-areia md:bg-osso'
        }`}
      >
        {marcado ? <Check size={20} strokeWidth={1.8} /> : <Plus size={20} strokeWidth={1.6} />}
      </span>
    </article>
  );
}

const torcoes = [
  { giro: -1.8, x: -10, y: 34 },
  { giro: 1.5, x: 8, y: 52 },
  { giro: 2.2, x: 14, y: 30 },
  { giro: 1.3, x: -12, y: 40 },
  { giro: -1.6, x: 12, y: 30 },
];

export function Ambientes() {
  const [marcados, setMarcados] = useState<string[]>([]);
  const [bairro, setBairro] = useState('');
  const [horario, setHorario] = useState('');
  const [surge, setSurge] = useState(false);
  const barra = useRef<HTMLDivElement>(null);
  const escolhidos = ambientes.filter((a) => marcados.includes(a.id));
  const alternar = (id: string) => {
    // na primeira escolha a barra passa a acompanhar a tela: se ainda estava lá embaixo, sobe deslizando
    if (!marcados.length) setSurge((barra.current?.getBoundingClientRect().top ?? 0) > innerHeight - 60);
    setMarcados((l) => (l.includes(id) ? l.filter((i) => i !== id) : [...l, id]));
  };

  return (
    <section id="ambientes" tabIndex={-1} className="bg-linho py-20 md:py-28">
      <div className="caixa">
        <div className="grid gap-5 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
          <h2 className="titulo">Escolha por onde começar</h2>
          <p className="max-w-[30rem] text-lg text-terra md:justify-self-end md:pb-2">
            Marque um ou mais ambientes. No fim, a lista segue pronta para a Gladys e a conversa já começa pelo que importa.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 md:mt-14 md:grid-cols-6 md:gap-5">
          {ambientes.map((a, i) => (
            <li key={a.id} className={i < 3 ? 'md:col-span-2' : 'md:col-span-3'}>
              <Endireitar {...torcoes[i]} atraso={i < 3 ? i * 0.07 : (i - 3) * 0.07} className="h-full">
                <Cartao a={a} marcado={marcados.includes(a.id)} alternar={() => alternar(a.id)} deitado={i >= 3} />
              </Endireitar>
            </li>
          ))}
        </ul>

        <div
          ref={barra}
          className={`z-20 mt-5 overflow-hidden rounded-2xl bg-osso shadow-[0_18px_40px_-24px_rgb(45_39_34/0.5)] ${marcados.length ? `lg:sticky lg:bottom-5 ${surge ? 'barra-surge' : ''}` : ''}`}
        >
          <div className="grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
            <div className="flex flex-col justify-center border-b border-areia px-5 py-4 lg:border-b-0 lg:border-r lg:px-7">
              <span className="text-[0.9rem] text-terra">Ambientes</span>
              <output className="flex min-h-8 items-center leading-snug" aria-live="polite">
                {escolhidos.length ? escolhidos.map((a) => a.titulo).join(', ') : 'Marque nos cartões acima'}
              </output>
            </div>
            <label className="flex flex-col justify-center border-b border-areia px-5 py-3 lg:border-b-0 lg:border-r lg:px-7">
              <span className="text-[0.9rem] text-terra">Bairro</span>
              <input
                type="text"
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                placeholder="Ex.: Tijuca"
                autoComplete="address-level3"
                maxLength={60}
                className="min-h-8 w-full bg-transparent placeholder:text-terra focus:outline-none"
              />
            </label>
            <label className="relative flex flex-col justify-center border-b border-areia px-5 py-3 lg:border-b-0 lg:px-7">
              <span className="text-[0.9rem] text-terra">Melhor horário</span>
              <select value={horario} onChange={(e) => setHorario(e.target.value)} className="min-h-8 w-full cursor-pointer appearance-none bg-transparent pr-7 focus:outline-none">
                <option value="">Escolha</option>
                {horarios.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
              <ChevronDown size={18} strokeWidth={1.6} aria-hidden="true" className="pointer-events-none absolute bottom-[1.15rem] right-5 text-terra lg:right-6" />
            </label>
            <a href={whatsapp(montarMensagem(escolhidos, bairro, horario))} target="_blank" rel="noopener" className="botao botao-salvia m-2.5 min-h-[3.75rem] lg:px-8">
              <WhatsApp /> Enviar para a Gladys
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
