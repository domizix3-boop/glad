// A página em cada tamanho de tela.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { start, stop, openPage, revealAll } from './helpers.mjs';

before(start);
after(stop);

for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
  test(`${w}x${h}: sem erros, sem rolagem lateral, imagens carregam, WhatsApp certo`, async () => {
    const { page, errors, context } = await openPage({ width: w, height: h });
    await revealAll(page);
    const r = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      sobra: document.documentElement.scrollWidth - innerWidth,
      wa: [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => ({ href: a.href, alvo: a.target, rel: a.rel })),
      semAlt: [...document.images].filter((i) => !i.alt.trim()).length,
      fotos: document.images.length,
      armario: document.querySelectorAll('#contato .peca.ok').length,
    }));
    assert.equal(r.h1, 1);
    assert.ok(r.sobra <= 0, `rolagem lateral de ${r.sobra}px`);
    assert.ok(r.wa.length >= 4, `${r.wa.length} links`);
    for (const a of r.wa) {
      assert.ok(a.href.startsWith('https://wa.me/5521999437993?text=Oi'), a.href);
      assert.equal(a.alvo, '_blank');
      assert.match(a.rel, /noopener/);
    }
    assert.equal(r.semAlt, 0);
    assert.equal(r.fotos, 10);
    assert.ok(r.armario > 25, `armário do fim: ${r.armario} peças`);
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('o botão principal cabe na primeira tela', async () => {
  for (const [w, h] of [[320, 568], [360, 640], [375, 553], [390, 664], [390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900]]) {
    const { page, context } = await openPage({ width: w, height: h });
    await page.evaluate(() => Promise.all(document.querySelector('#inicio').getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))));
    const r = await page.evaluate(() => ({ botao: document.querySelector('#inicio a.botao').getBoundingClientRect().bottom, texto: document.querySelector('#inicio p').getBoundingClientRect().bottom, barra: document.querySelector('#inicio a.botao').parentElement.getBoundingClientRect().top }));
    assert.ok(r.botao <= h + 1, `${w}x${h}: o botão termina em ${Math.round(r.botao)}`);
    assert.ok(r.texto < r.barra, `${w}x${h}: o texto entra na barra`);
    await context.close();
  }
});

test('cada tela baixa só a sua foto do topo, na largura certa', async () => {
  for (const [opcoes, esperado] of [[{ width: 390, height: 844, deviceScaleFactor: 2 }, /topo-movel-800\.avif$/], [{ width: 1440, height: 900 }, /topo-1920\.avif$/], [{ width: 820, height: 1180 }, /topo-movel-1080\.avif$/]]) {
    const { page, context } = await openPage(opcoes);
    const pedidos = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name).filter((n) => n.includes('/img/topo')));
    assert.equal(pedidos.length, 1, pedidos.join());
    assert.match(pedidos[0], esperado);
    await context.close();
  }
});

test('alvos de toque têm pelo menos 44px no celular', async () => {
  const { page, context } = await openPage({ width: 390, height: 844 });
  await revealAll(page);
  const pequenos = await page.evaluate(() =>
    [...document.querySelectorAll('a, button, select, input:not([type=range])')]
      .filter((e) => !e.classList.contains('sr-only') && e.checkVisibility({ visibilityProperty: true }))
      .map((e) => [e.textContent.trim().slice(0, 30) || e.ariaLabel || e.type, Math.round((e.closest('label') ?? e).getBoundingClientRect().height)])
      .filter(([, h]) => h < 44),
  );
  assert.deepEqual(pequenos, []);
  await context.close();
});

test('as portas da abertura tocam uma vez por visita e não voltam ao mudar o tamanho da janela', async () => {
  const { page, context } = await openPage({ width: 1200, height: 800 });
  assert.equal(await page.locator('.abertura').evaluate((e) => getComputedStyle(e).display), 'flex');
  await page.waitForFunction(() => document.documentElement.classList.contains('ja-abriu'), null, { timeout: 6000 });
  await page.setViewportSize({ width: 600, height: 800 });
  await page.setViewportSize({ width: 1200, height: 800 });
  assert.equal(await page.locator('.abertura').evaluate((e) => getComputedStyle(e).display), 'none');
  await page.reload();
  assert.equal(await page.locator('.abertura').evaluate((e) => getComputedStyle(e).display), 'none');
  await context.close();
});
