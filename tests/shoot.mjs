// Capturas para revisão: node tests/shoot.mjs [largura ou larguraxaltura ...] [--so=hero,antes-depois]
import { mkdir } from 'node:fs/promises';
import { start, stop, openPage, revealAll } from './helpers.mjs';

const args = process.argv.slice(2);
const so = args.find((a) => a.startsWith('--so='))?.slice(5).split(',');
const tamanhos = args.filter((a) => /^\d/.test(a)).map((a) => {
  const [w, h] = a.split('x').map(Number);
  return { w, h: h || (w < 600 ? 844 : w < 1100 ? 1024 : 900) };
});
const secoes = ['antes-depois', 'sobre', 'ambientes', 'como-funciona', 'depoimentos', 'area', 'contato', 'rodape'];
await mkdir(new URL('./shots/', import.meta.url), { recursive: true });
await start();

async function capturar({ w, h }) {
  const { page, context, errors } = await openPage({ width: w, height: h });
  const nome = `${w}x${h}`;
  if (!so || so.includes('hero')) {
    await page.evaluate(() => Promise.all(document.querySelector('#inicio').getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))));
    await page.screenshot({ path: `tests/shots/${nome}-hero.png` });
  }
  const alvos = secoes.filter((s) => !so || so.includes(s));
  if (alvos.length) {
    await revealAll(page);
    for (const id of alvos) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      if (id === 'antes-depois') await page.waitForTimeout(5200); // o armário se arruma sozinho até a metade
      await page.locator(`#${id}`).screenshot({ path: `tests/shots/${nome}-${id}.png`, style: 'header, a[aria-label="Fale com a Gladys no WhatsApp"]{display:none!important}' });
    }
  }
  if (errors.length) console.log(nome, errors);
  await context.close();
}
// dois tamanhos de cada vez: rápido sem sufocar a máquina
const fila = tamanhos.length ? tamanhos : [{ w: 1440, h: 900 }, { w: 390, h: 844 }];
while (fila.length) await Promise.all(fila.splice(0, 2).map(capturar));
await stop();
console.log('ok');
