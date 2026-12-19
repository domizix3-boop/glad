/**
 * O armário da seção "antes e depois": cada peça tem dois lugares, o bagunçado e o arrumado.
 * Tudo é calculado aqui, sempre igual (sorteio com semente fixa), para o HTML do build e o do navegador coincidirem.
 * Coordenadas do desenho: 1200 x 556. Cinco módulos de 232 de largura.
 */

/** Parte visível do desenho: de uma lateral à outra. */
export const INTEIRO = { x: 12, largura: 1176 };
/** Altura do piso interno do armário. */
const CHAO = 534;
/** No celular só aparecem os módulos 2 e 3, inteiros. */
export const JANELA_MOVEL = { x: 244, largura: 480 };
/** No fim da página reaparecem os módulos 4 e 5, já prontos. */
export const JANELA_FINAL = { x: 708, largura: 480 };

type Lugar = { x: number; y: number; r: number; ex: number; ey: number };
export type Peca = {
  id: string;
  tipo: 'cabide' | 'dobrado' | 'caixa' | 'livro' | 'sapato' | 'bolsa' | 'cesto' | 'vaso' | 'gaveta' | 'calca';
  cor: string;
  /** largura e altura do desenho da peça */
  l: number;
  a: number;
  certo: Lugar;
  torto: Lugar;
  /** onde a linha precisa passar para a peça se arrumar */
  gatilho: number;
  modulo: 1 | 2 | 3 | 4 | 5;
  extra?: number;
};

function sorteio(semente: number) {
  let s = semente;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const acaso = sorteio(20261219);
const entre = (a: number, b: number) => a + (b - a) * acaso();
const sinal = () => (acaso() < 0.5 ? -1 : 1);
const n1 = (v: number) => Math.round(v * 10) / 10;
const lugar = (x: number, y: number, r = 0, ex = 1, ey = ex): Lugar => ({ x: n1(x), y: n1(y), r: n1(r), ex, ey });

/** Troca a ordem de uma lista sem deixar quase ninguém no próprio lugar. */
function embaralhar(total: number) {
  const ordem = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(acaso() * (i + 1));
    [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
  }
  return ordem;
}

// Do mais claro ao mais escuro: é a ordem em que as roupas ficam quando tudo está no lugar.
const TONS_A = ['#FBF8F1', '#F0E9DC', '#E3D7C3', '#D2C0A4', '#BFA685', '#A98A68', '#8A6C50', '#5E4A39'];
const TONS_B = ['#F7F3EA', '#E9E2D3', '#D9DDCC', '#C3CCB5', '#A9B39D', '#8C9A7F', '#6E7D62', '#54624A', '#3F4A38'];
const TONS_C = ['#F3ECE0', '#E6D5C3', '#D9BBA3', '#C99E83', '#B98266', '#9A6A52', '#775242', '#54403A'];

export const modulos = [1, 2, 3, 4, 5].map((n) => {
  const x = 20 + (n - 1) * 232;
  return { n: n as 1 | 2 | 3 | 4 | 5, x, dentro: x + 8, fim: x + 224 };
});

const pecas: Peca[] = [];

/** Roupas num varão: arrumadas por tom e com a mesma distância; bagunçadas fora de ordem, tortas ou caídas. */
function varao(modulo: 1 | 2 | 3 | 4 | 5, y: number, tons: string[], compr: [number, number], chao: number, tipo: 'cabide' | 'calca' = 'cabide') {
  const { dentro, fim } = modulos[modulo - 1];
  const total = tons.length;
  const passo = (fim - dentro - 34) / (total - 1);
  const ordem = embaralhar(total);
  tons.forEach((cor, i) => {
    const x = dentro + 17 + passo * i;
    const a = compr[0] + ((compr[1] - compr[0]) * i) / (total - 1);
    const xt = dentro + 17 + passo * ordem[i] + entre(-8, 8);
    const caiu = ordem[i] % 4 === 1;
    const lado = xt < (dentro + fim) / 2 ? -1 : 1; // cai para dentro do próprio módulo
    const torto = caiu
      ? lugar(xt + lado * -8, chao - entre(16, 30), lado * entre(66, 86), 1.5, 150 / a > 1 ? 0.8 : n1(150 / a))
      : lugar(xt, y + entre(0, 8), lado * -entre(3, 13) * (acaso() < 0.25 ? -1 : 1));
    pecas.push({ id: `${tipo}${modulo}-${i}`, tipo, cor, l: n1(tipo === 'calca' ? passo * 0.82 : passo * 1.02), a: n1(a), certo: lugar(x, y), torto, gatilho: n1(x), modulo, extra: i });
  });
}

/** Pilha de roupa dobrada em cima de uma prateleira. */
function pilha(modulo: 1 | 2 | 3 | 4 | 5, cx: number, base: number, tons: string[], l = 84) {
  tons.forEach((cor, i) => {
    const a = 13.5;
    const y = base - a * (i + 0.5);
    const escorregou = i === tons.length - 1 && acaso() < 0.55;
    const torto = escorregou
      ? lugar(cx + sinal() * entre(10, 18), base - a * (i + 0.5) - entre(2, 6), sinal() * entre(9, 19))
      : lugar(cx + entre(-15, 15), base - a * (i + 0.5) - entre(0, 5) * i, entre(-11, 11));
    pecas.push({ id: `dobrado${modulo}-${n1(cx)}-${n1(base)}-${i}`, tipo: 'dobrado', cor, l: n1(l - i * 1.5), a, certo: lugar(cx, y), torto, gatilho: n1(cx), modulo, extra: i === 1 ? 1 + (Math.round(cx + base) % 2) : 0 });
  });
}

function solto(p: Omit<Peca, 'gatilho'>) {
  pecas.push({ ...p, gatilho: p.certo.x });
}

/* ---------- módulo 1: vestidos longos e sapatos ---------- */
const m1 = modulos[0].dentro;
solto({ id: 'cx1a', tipo: 'caixa', cor: '#E9DFCE', l: 88, a: 52, certo: lugar(m1 + 52, 92), torto: lugar(m1 + 60, 92, -7), modulo: 1 });
solto({ id: 'cx1b', tipo: 'caixa', cor: '#C3CCB5', l: 88, a: 52, certo: lugar(m1 + 158, 92), torto: lugar(m1 + 150, 88, 16), modulo: 1 });
varao(1, 122, TONS_A, [268, 286], 436);
[0, 1, 2].forEach((i) => {
  const cores = ['#B98266', '#5E4A39', '#8C9A7F'];
  const x = m1 + 40 + i * 70;
  solto({ id: `sap1e${i}`, tipo: 'sapato', cor: cores[i], l: 46, a: 18, certo: lugar(x - 4, CHAO - 4), torto: lugar(x + entre(-18, 24), 520 - entre(0, 14), entre(-40, 40)), modulo: 1 });
  solto({ id: `sap1d${i}`, tipo: 'sapato', cor: cores[i], l: 46, a: 18, certo: lugar(x + 8, CHAO), torto: lugar(x + entre(-26, 18), 530 - entre(0, 8), sinal() * entre(110, 170)), modulo: 1, extra: 1 });
});

/* ---------- módulo 2: malhas dobradas ---------- */
const m2 = modulos[1].dentro;
const prat2 = [124, 218, 312, 406];
solto({ id: 'cesto2a', tipo: 'cesto', cor: '#B89B76', l: 92, a: 54, certo: lugar(m2 + 54, CHAO), torto: lugar(m2 + 62, CHAO - 4, -13), modulo: 2 });
solto({ id: 'cesto2b', tipo: 'cesto', cor: '#CDB392', l: 92, a: 54, certo: lugar(m2 + 160, CHAO), torto: lugar(m2 + 150, CHAO, 9), modulo: 2 });
pilha(2, m2 + 54, prat2[0], ['#A98A68', '#D2C0A4', '#E9DFCE', '#F7F3EA']);
pilha(2, m2 + 160, prat2[0], ['#6E7D62', '#A9B39D', '#D9DDCC']);
pilha(2, m2 + 54, prat2[1], ['#54624A', '#8C9A7F', '#C3CCB5', '#EDE6DB']);
pilha(2, m2 + 160, prat2[1], ['#9A6A52', '#C99E83', '#E6D5C3', '#F7F3EA']);
pilha(2, m2 + 54, prat2[2], ['#775242', '#B98266', '#D9BBA3']);
solto({ id: 'bolsa2', tipo: 'bolsa', cor: '#7C5F48', l: 74, a: 50, certo: lugar(m2 + 160, prat2[2]), torto: lugar(m2 + 166, prat2[2] - 12, 62), modulo: 2 });
pilha(2, m2 + 54, prat2[3], ['#5E4A39', '#A98A68', '#D2C0A4', '#E9DFCE']);
pilha(2, m2 + 160, prat2[3], ['#8C9A7F', '#C3CCB5', '#E9E2D3', '#FBF8F1']);

/* ---------- módulo 3: camisas em cima, calças embaixo ---------- */
const m3 = modulos[2].dentro;
solto({ id: 'cx3a', tipo: 'caixa', cor: '#D2C0A4', l: 66, a: 46, certo: lugar(m3 + 40, 92), torto: lugar(m3 + 48, 90, 12), modulo: 3 });
solto({ id: 'cx3b', tipo: 'caixa', cor: '#EDE6DB', l: 66, a: 46, certo: lugar(m3 + 110, 92), torto: lugar(m3 + 118, 78, -21), modulo: 3 });
solto({ id: 'cx3c', tipo: 'caixa', cor: '#A9B39D', l: 66, a: 46, certo: lugar(m3 + 180, 92), torto: lugar(m3 + 176, 92, 6), modulo: 3 });
varao(3, 122, TONS_B, [148, 160], 318);
varao(3, 344, ['#F0E9DC', '#D9CBB4', '#BFA685', '#9C8B76', '#7C6C5C', '#5B5046', '#3E362F'], [150, 150], 534, 'calca');

/* ---------- módulo 4: livros, vaso, bolsa e gavetas ---------- */
const m4 = modulos[3].dentro;
const prat4 = [124, 232, 340];
pilha(4, m4 + 54, prat4[0], ['#C3CCB5', '#E9E2D3', '#FBF8F1'], 88);
solto({ id: 'bolsa4', tipo: 'bolsa', cor: '#B98266', l: 78, a: 54, certo: lugar(m4 + 160, prat4[0]), torto: lugar(m4 + 150, prat4[0] - 14, -68), modulo: 4 });
['#54624A', '#8C9A7F', '#C3CCB5', '#EDE6DB', '#D2C0A4', '#A98A68', '#775242'].forEach((cor, i) => {
  const a = 70 - i * 3.5;
  const x = m4 + 14 + i * 13.5;
  const deitado = i > 3;
  solto({ id: `livro${i}`, tipo: 'livro', cor, l: 12.5, a, certo: lugar(x, prat4[1]), torto: deitado ? lugar(m4 + 96 + entre(0, 12), prat4[1] - 7 - (i - 4) * 13, -90 + entre(-7, 7)) : lugar(x + i * 7, prat4[1] - 1, 10 + i * 6), modulo: 4 });
});
solto({ id: 'vaso4', tipo: 'vaso', cor: '#F7F3EA', l: 34, a: 46, certo: lugar(m4 + 166, prat4[1]), torto: lugar(m4 + 184, prat4[1] - 15, 74), modulo: 4 });
solto({ id: 'cesto4', tipo: 'cesto', cor: '#CDB392', l: 92, a: 58, certo: lugar(m4 + 54, prat4[2]), torto: lugar(m4 + 60, prat4[2] - 3, 12), modulo: 4 });
pilha(4, m4 + 160, prat4[2], ['#6E7D62', '#A9B39D', '#E3D7C3', '#FBF8F1'], 86);
[0, 1, 2].forEach((i) => {
  const y = 351 + i * 62;
  solto({ id: `gaveta${i}`, tipo: 'gaveta', cor: '#D8C4A5', l: 212, a: 58, certo: lugar(m4 + 108, y), torto: lugar(m4 + 108 + [5, -4, 3][i], y + [9, 13, 5][i], [1.6, -2.2, 0.8][i], 1.035), modulo: 4, extra: i });
});

/* ---------- módulo 5: casacos ---------- */
const m5 = modulos[4].dentro;
solto({ id: 'cx5a', tipo: 'caixa', cor: '#8C9A7F', l: 88, a: 52, certo: lugar(m5 + 52, 92), torto: lugar(m5 + 64, 92, 10), modulo: 5 });
solto({ id: 'cx5b', tipo: 'caixa', cor: '#EDE6DB', l: 88, a: 52, certo: lugar(m5 + 158, 92), torto: lugar(m5 + 160, 90, -9), modulo: 5 });
varao(5, 122, TONS_C, [246, 258], 408);
solto({ id: 'cesto5', tipo: 'cesto', cor: '#B89B76', l: 98, a: 62, certo: lugar(m5 + 60, CHAO), torto: lugar(m5 + 70, CHAO - 6, -17), modulo: 5 });
[0, 1].forEach((i) => {
  const x = m5 + 146 + i * 46;
  solto({ id: `sap5${i}`, tipo: 'sapato', cor: ['#54403A', '#B98266'][i], l: 46, a: 18, certo: lugar(x, CHAO), torto: lugar(x + entre(-20, 10), CHAO - 6, sinal() * entre(24, 150)), modulo: 5, extra: i });
});

export const PECAS = pecas;
export const PRATELEIRAS: { modulo: 1 | 2 | 3 | 4 | 5; y: number }[] = [
  ...[1, 3, 5].map((m) => ({ modulo: m as 1 | 3 | 5, y: 92 })),
  { modulo: 1, y: 448 },
  ...prat2.map((y) => ({ modulo: 2 as const, y })),
  { modulo: 3, y: 324 },
  ...prat4.map((y) => ({ modulo: 4 as const, y })),
  { modulo: 5, y: 440 },
];
export const VAROES: { modulo: 1 | 3 | 5; y: number }[] = [
  { modulo: 1, y: 122 },
  { modulo: 3, y: 122 },
  { modulo: 3, y: 344 },
  { modulo: 5, y: 122 },
];
