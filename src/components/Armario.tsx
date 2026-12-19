import { forwardRef, memo, type CSSProperties } from 'react';
import { INTEIRO, PECAS, PRATELEIRAS, VAROES, modulos, type Peca } from '../lib/armario';

const SOMBRA = 'rgb(62 44 26 / 0.13)';
const LUZ = 'rgb(255 255 255 / 0.28)';
const METAL = '#8B7C69';

function Desenho({ p }: { p: Peca }) {
  const m = p.l / 2;
  const { a, cor } = p;
  switch (p.tipo) {
    case 'cabide': {
      const escuro = parseInt(cor.slice(1, 3), 16) < 150;
      const traco = escuro ? 'rgb(255 255 255 / 0.2)' : SOMBRA;
      return (
        <>
          <path d="M-3.8 1.4A4.3 4.3 0 1 1 3.4 2.2Q1 4.8 0 10" fill="none" stroke={METAL} strokeWidth="1.5" strokeLinecap="round" />
          <path d={`M${-m * 0.3} 9.5H${m * 0.3}C${m * 0.5} 14 ${m * 0.94} 20 ${m * 0.95} 42L${m * 1.06} ${a - 4}Q${m * 0.55} ${a + 3} 0 ${a - 1}T${-m * 1.06} ${a - 3}L${-m * 0.95} 42C${-m * 0.94} 20 ${-m * 0.5} 14 ${-m * 0.3} 9.5Z`} fill={cor} />
          <path d={`M${m * 0.3} 9.5C${m * 0.5} 14 ${m * 0.94} 20 ${m * 0.95} 42L${m * 1.06} ${a - 4}Q${m * 0.8} ${a} ${m * 0.56} ${a}L${m * 0.5} 44C${m * 0.5} 28 ${m * 0.42} 18 ${m * 0.1} 9.5Z`} fill={SOMBRA} />
          {/* manga, com punho */}
          <path d={`M${-m * 0.66} 33C${-m * 0.6} 20 ${m * 0.2} 18 ${m * 0.34} 33L${m * 0.26} ${a * 0.62}H${-m * 0.56}Z`} fill={cor} stroke={traco} strokeWidth="1" />
          <path d={`M${-m * 0.57} ${a * 0.62 - 7}H${m * 0.27}`} stroke={traco} strokeWidth="1" />
          {/* gola e dobra do tecido */}
          <path d={`M${-m * 0.34} 8H${m * 0.34}L${m * 0.24} 14.5H${-m * 0.24}Z`} fill={cor} stroke={traco} strokeWidth="0.9" />
          <path d={`M${-m * 0.2} ${a * 0.62 + 4}L${-m * 0.3} ${a - 3}`} stroke={traco} strokeWidth="1" strokeLinecap="round" />
        </>
      );
    }
    case 'calca':
      return (
        <>
          <path d="M-3.8 1.4A4.3 4.3 0 1 1 3.4 2.2Q1 4.8 0 14" fill="none" stroke={METAL} strokeWidth="1.5" strokeLinecap="round" />
          <path d={`M${-m} 19Q${-m} 12 0 12T${m} 19V${a}H${-m}Z`} fill={cor} />
          <path d={`M${m * 0.1} 12.5Q${m} 13 ${m} 19V${a}H${m * 0.1}Z`} fill={SOMBRA} />
          <path d={`M${-m} ${a - 16}H${m * 0.1}`} stroke={SOMBRA} strokeWidth="1" />
        </>
      );
    case 'dobrado':
      return (
        <>
          {/* manga que escapa da pilha enquanto ela está bagunçada */}
          {p.extra === 1 && <path className="sobra" d={`M${m - 30} 0C${m - 20} 4 ${m - 22} 22 ${m - 25} 33L${m - 11} 36C${m - 7} 22 ${m - 4} 8 ${m - 8} 0Z`} fill={cor} stroke={SOMBRA} strokeWidth="1" />}
          {p.extra === 2 && <path className="sobra" d={`M${-m + 8} 0C${-m + 5} 10 ${-m + 8} 18 ${-m + 4} 27L${-m + 18} 30C${-m + 22} 18 ${-m + 24} 8 ${-m + 30} 0Z`} fill={cor} stroke={SOMBRA} strokeWidth="1" />}
          <rect x={-m} y={-a / 2} width={p.l} height={a - 0.9} rx={5.6} fill={cor} />
          <path d={`M${-m + 5} 1.2H${m - 3}`} stroke={SOMBRA} strokeWidth="1.2" strokeLinecap="round" />
          <path d={`M${-m + 6} ${-a / 2 + 1.8}H${m - 7}`} stroke={LUZ} strokeWidth="1.2" strokeLinecap="round" />
        </>
      );
    case 'caixa':
      return (
        <>
          <rect x={-m} y={-a} width={p.l} height={a} rx="1.5" fill={cor} />
          <rect x={-m} y={-a + 15} width={p.l} height="4" fill={SOMBRA} />
          <rect x={-m - 2} y={-a - 1} width={p.l + 4} height="16" rx="1.5" fill={cor} />
          <rect x={-m - 2} y={-a - 1} width={p.l + 4} height="16" rx="1.5" fill={LUZ} />
          <rect x="-11" y={-a + 24} width="22" height="12" rx="1" fill="#FBF8F1" stroke={METAL} strokeWidth="0.9" />
        </>
      );
    case 'livro':
      return (
        <>
          <rect x={-m} y={-a} width={p.l} height={a} rx="1.2" fill={cor} />
          <path d={`M${-m} ${-a + 9}H${m}M${-m} ${-a + 12}H${m}M${-m} -9H${m}`} stroke={LUZ} strokeWidth="1.1" />
          <rect x={m - 3} y={-a} width="3" height={a} fill={SOMBRA} />
        </>
      );
    case 'sapato':
      return (
        <>
          <path d="M-21-1.5V-13Q-20-18-14.5-16.8Q-9-13.5-3.5-14.5Q1-11.5 8-9.2Q20-7.5 22.8-3V-1.5Z" fill={cor} />
          <path d="M-19-13.5Q-18-17-14.5-16.2Q-9-13-4.2-14Q-9-10.5-19-13.5Z" fill="rgb(40 28 18 / 0.35)" />
          <path d="M-21-2.6H23Q23 0 21 0H-20Q-21 0-21-1Z" fill="rgb(40 28 18 / 0.45)" />
        </>
      );
    case 'bolsa':
      return (
        <>
          <path d={`M${-p.l * 0.2} ${-a * 0.62}C${-p.l * 0.2} ${-a * 1.14} ${p.l * 0.2} ${-a * 1.14} ${p.l * 0.2} ${-a * 0.62}`} fill="none" stroke={cor} strokeWidth="3.2" />
          <path d={`M${-m + 7} ${-a * 0.64}H${m - 7}L${m} -4Q${m} 0 ${m - 4} 0H${-m + 4}Q${-m} 0 ${-m} -4Z`} fill={cor} />
          <path d={`M${-m + 7} ${-a * 0.64}H${m - 7}L${m - 11} ${-a * 0.34}Q0 ${-a * 0.2} ${-m + 11} ${-a * 0.34}Z`} fill={SOMBRA} />
          <rect x="-4" y={-a * 0.35} width="8" height="5" rx="1.5" fill="#E8D3A6" />
        </>
      );
    case 'cesto':
      return (
        <>
          <path className="sobra" d={`M${-m + 8} ${-a + 3}C${-m + 12} ${-a - 20} ${-6} ${-a - 8} 4 ${-a - 18}C${14} ${-a - 26} ${m - 14} ${-a - 14} ${m - 8} ${-a + 3}C${m + 8} ${-a + 16} ${m + 2} ${-a + 26} ${m - 8} ${-a + 24}L${m - 18} ${-a + 4}Z`} fill="#F3ECE0" />
          <path d={`M${-m} ${-a}H${m}L${m - 7} -3Q${m - 8} 0 ${m - 11} 0H${-m + 11}Q${-m + 8} 0 ${-m + 7} -3Z`} fill={cor} />
          <path d={[0.24, 0.42, 0.6, 0.78].map((f) => `M${-m + 7 * f} ${-a + a * f}H${m - 7 * f}`).join('')} stroke={SOMBRA} strokeWidth="1.4" />
          <path d={Array.from({ length: 9 }, (_, i) => `M${-m + 12 + i * ((p.l - 24) / 8)} ${-a + 8}V-4`).join('')} stroke={LUZ} strokeWidth="1.2" strokeDasharray="5 5" />
          <rect x={-m - 1.5} y={-a - 1} width={p.l + 3} height="7" rx="3" fill={cor} />
          <rect x={-m - 1.5} y={-a - 1} width={p.l + 3} height="7" rx="3" fill={LUZ} />
        </>
      );
    case 'vaso':
      return (
        <>
          <g className="ramo">
            <path d="M0-42C-2-62-9-72-15-88M0-42C2-60 8-68 13-82M-5-62C-12-66-17-66-22-65" fill="none" stroke="#6E7D62" strokeWidth="1.5" strokeLinecap="round" />
            {[[-15, -88, -24], [-9, -76, 50], [-11.5, -80, -62], [13, -82, 22], [8, -70, -40], [10, -75, 70], [-22, -65, -80], [-15, -66, 20], [3, -58, 60], [-2, -56, -58]].map(([x, y, r]) => (
              <path key={`${x}${y}`} d="M0 0C-4-4-4-11 0-15C4-11 4-4 0 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={x > 4 ? '#8C9A7F' : '#6E7D62'} />
            ))}
          </g>
          <path d="M-6-46H6C6-40 17-36 17-21C17-8 10 0 6 0H-6C-10 0-17-8-17-21C-17-36-6-40-6-46Z" fill={cor} />
          <path d="M1-46H6C6-40 17-36 17-21C17-8 10 0 6 0H1C9-8 10-32 1-46Z" fill={SOMBRA} />
        </>
      );
    case 'gaveta':
      return (
        <>
          <path className="sobra" d={p.extra === 1 ? 'M30 2C34-12 58-10 66-3C80-14 92-6 94 4L90 20C82 12 76 24 66 14C54 22 44 12 38 18Z' : 'M-84 2C-78-9-60-8-52 1C-46 12-56 22-64 14C-72 20-80 12-84 2Z'} fill={p.extra === 1 ? '#C3CCB5' : '#E6D5C3'} />
          <rect x={-m} y="0" width={p.l} height={a} rx="2" fill={cor} />
          <path d={`M${-m} 1H${m}`} stroke={LUZ} strokeWidth="2" />
          <rect x={-m} y={a - 3} width={p.l} height="3" rx="1.5" fill={SOMBRA} />
          <rect x="-20" y={a / 2 - 2} width="40" height="4" rx="2" fill="#6B5743" />
        </>
      );
  }
}

const mover = ({ x, y, r, ex, ey }: Peca['certo']) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${ex},${ey})`;

type Props = { className?: string; vista?: { x: number; largura: number }; so?: number[]; nome?: string };
const TODOS = [1, 2, 3, 4, 5];

/**
 * Armário aberto visto de frente. Cada peça vai do lugar torto (--t) ao certo (--c) quando ganha a classe "ok".
 * `vista` e `so` mostram apenas alguns módulos; `nome` separa os degradês quando há dois armários na página.
 */
export const Armario = memo(
  forwardRef<SVGSVGElement, Props>(function Armario({ className, vista = INTEIRO, so = TODOS, nome = 'a' }, ref) {
    const tem = (m: number) => so.includes(m);
    const cor = (id: string) => `url(#${nome}-${id})`;
    return (
      <svg ref={ref} viewBox={`${vista.x} 4 ${vista.largura} 548`} className={className} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${nome}-fundo`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#CDBBA0" />
            <stop offset="1" stopColor="#DACBB4" />
          </linearGradient>
          <linearGradient id={`${nome}-vao`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4A3522" stopOpacity="0.3" />
            <stop offset="1" stopColor="#4A3522" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${nome}-clarao`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF6E0" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFF6E0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${nome}-madeira`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#C6A67D" />
            <stop offset="0.5" stopColor="#D2B48D" />
            <stop offset="1" stopColor="#C09F75" />
          </linearGradient>
        </defs>

        {modulos.filter((m) => tem(m.n)).map(({ n, dentro, fim }) => (
          <g key={n} className={`m${n}`}>
            <rect x={dentro - 4} y="10" width={fim - dentro + 8} height="530" fill={cor('fundo')} />
            <rect className="luz" x={dentro} y="14" width={fim - dentro} height="150" fill={cor('clarao')} />
            <rect x={dentro} y="14" width={fim - dentro} height="22" fill={cor('vao')} />
          </g>
        ))}
        {PRATELEIRAS.filter((p) => tem(p.modulo)).map(({ modulo, y }) => {
          const { dentro, fim } = modulos[modulo - 1];
          return (
            <g key={`${modulo}-${y}`} className={`m${modulo}`}>
              <rect x={dentro} y={y + 6} width={fim - dentro} height="26" fill={cor('vao')} />
              <rect x={dentro} y={y} width={fim - dentro} height="6" fill={cor('madeira')} />
              <path d={`M${dentro} ${y + 0.6}H${fim}`} stroke="rgb(255 255 255 / 0.4)" strokeWidth="1.2" />
            </g>
          );
        })}
        {VAROES.filter((v) => tem(v.modulo)).map(({ modulo, y }) => {
          const { dentro, fim } = modulos[modulo - 1];
          return <path key={`${modulo}-${y}`} className={`m${modulo}`} d={`M${dentro} ${y}H${fim}`} stroke="#A39480" strokeWidth="4.5" />;
        })}

        {/* laterais, tampo e base; as peças passam por cima, como roupa que escapa da porta */}
        <path d="M12 4H1188V14H12ZM12 534H1188V552H12Z" fill={cor('madeira')} />
        <path d="M12 534H1188V537H12Z" fill="rgb(255 255 255 / 0.35)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} className={`d${i}`}>
            <rect x={12 + i * 232} y="4" width="16" height="548" fill={cor('madeira')} />
            <path d={`M${27.4 + i * 232} 14V534`} stroke="rgb(62 44 26 / 0.2)" strokeWidth="1.2" />
          </g>
        ))}

        {PECAS.filter((p) => tem(p.modulo)).map((p, i) => (
          <g
            key={p.id}
            data-peca={p.gatilho}
            className={`peca ok m${p.modulo} ${p.tipo === 'cabide' || p.tipo === 'calca' ? 'pende' : ''}`}
            style={{ '--c': mover(p.certo), '--t': mover(p.torto), transitionDuration: `${680 + ((i * 97) % 380)}ms`, transitionDelay: `${(i * 53) % 170}ms` } as CSSProperties}
          >
            <Desenho p={p} />
          </g>
        ))}
      </svg>
    );
  }),
);
