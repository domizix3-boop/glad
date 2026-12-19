import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import Barras from 'lucide-react/dist/esm/icons/menu';
import X from 'lucide-react/dist/esm/icons/x';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { MENSAGEM_PADRAO, menu, whatsapp } from '../lib/conteudo';
import { irPara, navegar, travarRolagem } from '../lib/rolagem';
import { WhatsApp } from './Icones';

const correr = [0.77, 0, 0.175, 1] as const;

export function Menu() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const calmo = useReducedMotion();

  useEffect(() => {
    const sentinela = document.getElementById('topo-sentinela');
    if (!sentinela) return;
    const o = new IntersectionObserver(([e]) => setRolou(!e.isIntersecting));
    o.observe(sentinela);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    travarRolagem(true);
    const atras = [document.getElementById('conteudo'), document.querySelector('footer')];
    atras.forEach((el) => el?.setAttribute('inert', ''));
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botao.current?.focus();
    };
    const larga = matchMedia('(min-width: 1024px)');
    const fechar = () => larga.matches && setAberto(false);
    addEventListener('keydown', esc);
    larga.addEventListener('change', fechar);
    return () => {
      travarRolagem(false);
      atras.forEach((el) => el?.removeAttribute('inert'));
      removeEventListener('keydown', esc);
      larga.removeEventListener('change', fechar);
    };
  }, [aberto]);

  const ir = (e: MouseEvent, id: string) => {
    if (!aberto) return navegar(e, id);
    // no celular as portas já estão fechadas (são o menu): troca de seção atrás delas e abre
    e.preventDefault();
    travarRolagem(false);
    document.getElementById('conteudo')?.removeAttribute('inert');
    irPara(id);
    setAberto(false);
  };

  const porta = (lado: -1 | 1) => ({
    initial: { transform: `translateX(${lado * 100}%)` },
    animate: { transform: 'translateX(0%)' },
    exit: { transform: `translateX(${lado * 100}%)`, transition: { duration: calmo ? 0 : 0.34, ease: correr, delay: calmo ? 0 : 0.06 } },
    transition: { duration: calmo ? 0 : 0.46, ease: correr },
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <AnimatePresence>
        {aberto && (
          <div key="menu" id="menu-movel" className="fixed inset-0 lg:hidden">
            {/* as portas do armário se fecham e viram o menu */}
            <m.i {...porta(-1)} className="absolute inset-y-0 left-0 w-1/2 border-r border-areia bg-linho" aria-hidden="true" />
            <m.i {...porta(1)} className="absolute inset-y-0 right-0 w-1/2 border-l border-osso bg-linho" aria-hidden="true" />
            <m.div
              className="caixa relative flex h-full flex-col justify-between pb-8 pt-28"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: calmo ? 0 : 0.3, duration: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <ul>
                {menu.map((i, n) => (
                  <m.li
                    key={i.id}
                    className="origin-left border-b border-areia"
                    initial={calmo ? false : { transform: `translateY(${10 + n * 4}px) rotate(${n % 2 ? -2 : 2.4}deg)` }}
                    animate={{ transform: 'translateY(0px) rotate(0deg)' }}
                    transition={{ delay: 0.3 + n * 0.05, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <a href={`#${i.id}`} onClick={(e) => ir(e, i.id)} className="flex min-h-[4rem] items-center font-titulo text-[1.7rem] font-light">
                      {i.nome}
                    </a>
                  </m.li>
                ))}
              </ul>
              <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className="botao botao-salvia w-full">
                <WhatsApp /> Fale com a Gladys
              </a>
            </m.div>
          </div>
        )}
      </AnimatePresence>

      <div className={`relative transition-[background-color,box-shadow] duration-300 ${rolou && !aberto ? 'bg-osso shadow-[0_1px_0_#DDD1BF]' : ''}`}>
        <nav aria-label="Principal" className={`caixa flex items-center justify-between gap-6 whitespace-nowrap transition-[height] duration-300 ease-saida ${rolou ? 'h-16' : 'h-16 lg:h-24'}`}>
          <a href="#inicio" onClick={(e) => ir(e, 'inicio')} className="flex min-h-11 flex-col justify-center leading-none">
            <span className="font-titulo text-[1.35rem]">Gladys Postachian</span>
            <span className="mt-1 text-[0.8125rem] text-terra">Personal Organizer</span>
          </a>
          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {menu.map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  onClick={(e) => ir(e, i.id)}
                  className="relative inline-flex min-h-11 items-center text-[0.97rem] after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-saida hover:after:scale-x-100"
                >
                  {i.nome}
                </a>
              </li>
            ))}
          </ul>
          <button
            ref={botao}
            type="button"
            className="-mr-2 grid h-12 w-12 place-items-center rounded-lg transition-transform duration-150 active:scale-95 lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={26} strokeWidth={1.4} aria-hidden="true" /> : <Barras size={26} strokeWidth={1.4} aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
