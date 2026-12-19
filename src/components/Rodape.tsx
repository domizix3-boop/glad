import { MENSAGEM_PADRAO, TELEFONE_FMT, menu, whatsapp } from '../lib/conteudo';
import { navegar } from '../lib/rolagem';

export function Rodape() {
  return (
    <footer id="rodape" className="escuro bg-cafe pb-10 pt-16 text-osso max-sm:pb-28 md:pt-24">
      <div className="caixa">
        <div className="grid gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)]">
          <div>
            <p className="font-titulo text-[2rem] font-extralight leading-tight md:text-[2.9rem]">Gladys Postachian</p>
            <p className="mt-1 text-lg text-bege">Personal Organizer</p>
          </div>
          <address className="not-italic">
            <p>Tijuca, Rio de Janeiro - RJ</p>
            <p>Segunda a sábado, 8h às 22h</p>
            <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className="link mt-3 inline-flex min-h-11 items-center decoration-terra">
              WhatsApp {TELEFONE_FMT}
            </a>
          </address>
          <nav aria-label="Rodapé" className="md:-mt-2">
            <ul>
              {menu.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} onClick={(e) => navegar(e, i.id)} className="link inline-flex min-h-11 items-center decoration-transparent">
                    {i.nome}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-14 border-t border-osso/15 pt-6 text-[0.95rem] text-bege">© 2026 Gladys Postachian. Imagens ilustrativas.</p>
      </div>
    </footer>
  );
}
