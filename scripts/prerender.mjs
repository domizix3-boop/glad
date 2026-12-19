// Deixa a página pronta em dist/index.html: põe o HTML do React (aparece antes do JavaScript) e
// pré-carrega as duas fontes principais. O CSS fica em arquivo à parte de propósito: embutido, o texto
// era montado antes de as fontes chegarem e refeito depois (Lighthouse no celular caiu de 89 para 59).
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const { render } = await import(pathToFileURL(`${raiz}dist-server/entry-server.js`).href);

const caminho = `${raiz}dist/index.html`;
let html = await readFile(caminho, 'utf8');
if (!html.includes('<!--app-html-->')) throw new Error('index.html sem o marcador <!--app-html-->');
html = html.replace('<!--app-html-->', render());

const assets = await readdir(`${raiz}dist/assets`);
const fontes = assets.filter((f) => /^(trirong-latin-200-normal|albert-sans-latin-wght-normal)-.*\.woff2$/.test(f));
const preloads = fontes.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');
html = html.replace('</title>', `</title>\n    ${preloads}`);

await writeFile(caminho, html);
console.log(`prerender: ok (${fontes.length} fontes com preload)`);
