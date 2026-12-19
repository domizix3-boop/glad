// Sobe o build (vite preview) e abre páginas no Chromium já instalado.
import { preview } from 'vite';
import { chromium } from 'playwright-core';

let servidor;
let browser;
// DEV_URL=http://localhost:5174 usa o servidor de desenvolvimento em vez do build; cada processo tem a sua porta, para as partes rodarem juntas
const porta = 4320 + (process.pid % 900);
const base = process.env.DEV_URL || `http://localhost:${porta}`;
export const url = (c = '/') => `${base}${c}`;

export async function start() {
  if (!process.env.DEV_URL) servidor = await preview({ preview: { port: porta, strictPort: true }, logLevel: 'error' });
  browser = await chromium.launch({ args: ['--no-sandbox'] });
}

export async function stop() {
  await browser?.close();
  servidor?.httpServer.closeAllConnections?.();
  servidor?.httpServer.close();
}

export async function openPage({ width = 1440, height = 900, ir = '/', antes, ...opcoes } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600, ...opcoes });
  const page = await context.newPage();
  if (antes) await antes(page);
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => !/ERR_ABORTED/.test(r.failure()?.errorText ?? '') && errors.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(url(ir), { waitUntil: 'load' });
  if (opcoes.javaScriptEnabled !== false) await page.waitForFunction(() => 'pronto' in document.documentElement.dataset);
  return { page, context, errors };
}

const tortos = () =>
  [...document.querySelectorAll('[data-torto]')].filter((e) => !['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(e).transform)).length;

/** Percorre a página (liga as seções, endireita as peças, carrega as imagens) e espera tudo assentar. */
export async function revealAll(page) {
  const passo = await page.evaluate(() => Math.round(innerHeight * 0.6));
  for (let vez = 0; vez < 3; vez++) {
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += passo) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
      await page.waitForTimeout(110);
    }
    const ok = await page.waitForFunction(`(${tortos})() === 0`, null, { timeout: 4000 }).then(() => true, () => false);
    if (ok) break;
    if (vez === 2) throw new Error(`${await page.evaluate(tortos)} peças continuam tortas depois de percorrer a página`);
  }
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
}
