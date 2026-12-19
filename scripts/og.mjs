// Gera public/og.jpg (imagem que aparece ao compartilhar o link) e public/apple-touch-icon.png.
// Uso: npm run og (usa o Chromium do Playwright)
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const dados = async (caminho, tipo) => `data:${tipo};base64,${(await readFile(raiz + caminho)).toString('base64')}`;
const icone = await readFile(`${raiz}public/favicon.svg`, 'utf8');
const foto = await dados('public/img/topo-1920.webp', 'image/webp');
const titulo = await dados('node_modules/@fontsource/trirong/files/trirong-latin-200-normal.woff2', 'font/woff2');
const corpo = await dados('node_modules/@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2', 'font/woff2');

const navegador = await chromium.launch({ args: ['--no-sandbox'] });
const abrir = async (width, height, html) => {
  const pagina = await navegador.newPage({ viewport: { width, height } });
  await pagina.setContent(html, { waitUntil: 'load' });
  await pagina.evaluate(() => document.fonts.ready);
  return pagina;
};

const og = await abrir(
  1200,
  630,
  `<style>
    @font-face { font-family: T; src: url(${titulo}) format('woff2'); font-weight: 200; }
    @font-face { font-family: C; src: url(${corpo}) format('woff2'); font-weight: 100 900; }
    body { margin: 0; width: 1200px; height: 630px; position: relative; overflow: hidden; background: #E6E1DB; color: #2D2722; font-family: C; }
    img { position: absolute; left: 0; top: 0; width: 1200px; }
    .marca { position: absolute; left: 64px; top: 40px; font: 400 27px C; }
    h1 { position: absolute; left: 64px; top: 92px; margin: 0; font: 200 84px/1.1 T; white-space: nowrap; }
    h1 span { display: block; padding-left: 1.2em; }
    .barra { position: absolute; inset: auto 0 0; height: 96px; display: flex; align-items: center; gap: 44px; padding: 0 64px; background: rgb(248 245 239 / .93); font-size: 26px; }
    .barra b { margin-left: auto; align-self: stretch; display: grid; place-items: center; margin-right: -64px; padding: 0 48px; background: #4D5A45; color: #F8F5EF; font-weight: 500; }
  </style>
  <img src="${foto}">
  <div class="marca">Gladys Postachian, Personal Organizer</div>
  <h1>Organize seu espaço.<span>Reencontre sua leveza.</span></h1>
  <div class="barra"><span>Tijuca e Rio de Janeiro</span><span>5,0 ★ no Google</span><b>Fale com a Gladys</b></div>`,
);
await og.screenshot({ path: `${raiz}public/og.jpg`, type: 'jpeg', quality: 86 });

const toque = await abrir(180, 180, `<style>body{margin:0;background:#4D5A45}svg{width:180px;height:180px;display:block}</style>${icone.replace('rx="14"', 'rx="0"')}`);
await toque.screenshot({ path: `${raiz}public/apple-touch-icon.png` });

await navegador.close();
console.log('ok  og.jpg e apple-touch-icon.png');
