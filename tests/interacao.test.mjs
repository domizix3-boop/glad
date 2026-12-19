// Tudo o que se toca: armário, cartões, depoimentos, menu e portas.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { start, stop, openPage } from './helpers.mjs';

before(start);
after(stop);

const arrumadas = (page) => page.evaluate(() => [document.querySelectorAll('#antes-depois .peca.ok').length, document.querySelectorAll('#antes-depois .peca').length]);
const valor = (page) => page.locator('#antes-depois input').inputValue().then(Number);

/** Leva o armário para a tela e espera ele parar sozinho no ponto de convite. */
async function ateArmario(page, parada) {
  await page.evaluate(() => scrollTo(0, 10));
  await page.locator('#antes-depois .peca').first().waitFor({ state: 'attached', timeout: 10000 });
  await page.locator('.palco').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForFunction((p) => document.querySelector('#antes-depois input').value === String(p), parada, { timeout: 12000 });
}

test('armário: se arruma sozinho até o convite, e arrastar, tocar e teclado movem a linha', async () => {
  const { page, errors, context } = await openPage();
  await ateArmario(page, 40);
  let [ok, total] = await arrumadas(page);
  assert.ok(total > 70, `peças: ${total}`);
  assert.ok(ok > total * 0.4 && ok < total * 0.8, `arrumadas no convite: ${ok}/${total}`);
  // à esquerda da linha, bagunça; à direita, tudo no lugar
  const trocadas = await page.evaluate(() => {
    const x = 12 + 1176 * 0.4;
    return [...document.querySelectorAll('#antes-depois .peca')].filter((e) => e.classList.contains('ok') !== Number(e.dataset.peca) >= x).length;
  });
  assert.equal(trocadas, 0);

  const b = await page.locator('.palco').boundingBox();
  const y = b.y + b.height / 2;
  await page.mouse.move(b.x + b.width * 0.4, y);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.2, y, { steps: 6 });
  await page.mouse.move(b.x - 40, y, { steps: 6 });
  await page.mouse.up();
  assert.equal(await valor(page), 0);
  [ok, total] = await arrumadas(page);
  assert.equal(ok, total, 'arrastou até o começo: tudo arrumado');
  assert.equal(await page.locator('#antes-depois input').getAttribute('aria-valuetext'), '100% arrumado');

  await page.mouse.click(b.x + b.width - 2, y);
  assert.equal((await arrumadas(page))[0], 0, 'tocou no fim: tudo bagunçado');

  await page.locator('#antes-depois input').focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowLeft');
  assert.equal(await valor(page), 80);
  await page.keyboard.press('Home');
  assert.equal((await arrumadas(page))[0], total);
  assert.deepEqual(errors, []);
  await context.close();
});

test('armário no celular: dois módulos inteiros, arrastar com o dedo e rolar a página continuam possíveis', async () => {
  const { page, errors, context } = await openPage({ width: 390, height: 844 });
  await ateArmario(page, 50);
  const visiveis = await page.evaluate(() => [...document.querySelectorAll('#antes-depois .peca')].filter((e) => getComputedStyle(e).display !== 'none').every((e) => e.matches('.m2, .m3')));
  assert.ok(visiveis);
  assert.equal(await page.locator('.palco').evaluate((e) => getComputedStyle(e).touchAction), 'pan-y');
  const b = await page.locator('.palco').boundingBox();
  await page.touchscreen.tap(b.x + b.width * 0.1, b.y + b.height * 0.6);
  assert.equal(await valor(page), 10);
  assert.deepEqual(errors, []);
  await context.close();
});

test('ambientes: a mensagem do WhatsApp leva escolhas, bairro e horário', async () => {
  const { page, errors, context } = await openPage();
  await page.evaluate(() => scrollTo(0, 10));
  await page.evaluate(() => document.querySelector('#ambientes').scrollIntoView({ behavior: 'instant' }));
  const enviar = page.locator('#ambientes').getByRole('link', { name: 'Enviar para a Gladys' });
  const mensagem = async () => new URL(await enviar.getAttribute('href')).searchParams.get('text');
  assert.equal(await mensagem(), 'Oi, Gladys! Vi o seu site e quero organizar a minha casa.', 'funciona sem escolher nada');

  const closet = page.getByRole('checkbox', { name: 'Quarto de casal e closets' });
  await closet.waitFor();
  await page.waitForFunction(() => Object.keys(document.querySelector('#ambientes input')).some((k) => k.startsWith('__reactProps')));
  await closet.click();
  await page.getByRole('checkbox', { name: 'Banheiros' }).focus();
  await page.keyboard.press('Space');
  await page.getByLabel('Bairro').fill('  Tijuca ');
  await page.getByLabel('Melhor horário').selectOption('Manhã');
  assert.equal(await mensagem(), 'Oi, Gladys! Vi o seu site e quero organizar a minha casa.\nPor onde quero começar: Quarto de casal e closets; Banheiros.\nBairro: Tijuca.\nMelhor horário para conversar: manhã.');
  assert.equal(await page.locator('#ambientes output').textContent(), 'Quarto de casal e closets, Banheiros');
  // com escolha feita, a barra acompanha a tela
  await page.evaluate(() => scrollBy({ top: -350, behavior: 'instant' }));
  await page.waitForTimeout(500);
  const b = await enviar.boundingBox();
  assert.ok(b.y > 0 && b.y + b.height <= 900, `botão em ${Math.round(b.y)}`);
  await closet.click();
  assert.ok(!(await mensagem()).includes('closets'));
  assert.equal(await enviar.getAttribute('target'), '_blank');
  assert.deepEqual(errors, []);
  await context.close();
});

test('depoimentos: um aberto por vez, e dá para fechar todos', async () => {
  const { page, context } = await openPage();
  await page.evaluate(() => scrollTo(0, 10));
  await page.evaluate(() => document.querySelector('#depoimentos').scrollIntoView({ behavior: 'instant' }));
  const b = page.locator('#depoimentos button');
  await page.waitForFunction(() => Object.keys(document.querySelector('#depoimentos button')).some((k) => k.startsWith('__reactProps')));
  const abertos = () => b.evaluateAll((l) => l.map((e) => e.getAttribute('aria-expanded')).join());
  assert.equal(await abertos(), 'true,false,false,false,false');
  await b.nth(3).click();
  assert.equal(await abertos(), 'false,false,false,true,false');
  await page.locator('#dep-3 p').waitFor({ state: 'visible' });
  await page.locator('#dep-0 p').waitFor({ state: 'hidden' });
  await b.nth(3).click();
  assert.equal(await abertos(), 'false,false,false,false,false');
  await context.close();
});

for (const [w, h] of [[1440, 900], [1024, 768], [390, 664]]) {
  test(`${w}x${h}: cada link do menu passa pelas portas e para com o título visível`, async () => {
    const { page, errors, context } = await openPage({ width: w, height: h });
    for (const [nome, id] of [['Ambientes', 'ambientes'], ['Contato', 'contato'], ['A Gladys e a equipe', 'sobre'], ['Depoimentos', 'depoimentos'], ['Como funciona', 'como-funciona']]) {
      const movel = w < 1024;
      if (movel) await page.getByRole('button', { name: 'Abrir menu' }).tap();
      await page.locator(movel ? '#menu-movel' : 'header').getByRole('link', { name: nome, exact: true }).click();
      if (!movel) await page.locator('[data-portas]').waitFor({ state: 'attached' });
      await page.locator(movel ? '#menu-movel' : '[data-portas]').waitFor({ state: 'detached', timeout: 8000 });
      await page.waitForTimeout(250);
      const r = await page.evaluate((id) => ({ titulo: document.querySelector(`#${id} h2`).getBoundingClientRect().top, menu: document.querySelector('header nav').getBoundingClientRect().bottom, alto: innerHeight, hash: location.hash, trava: document.documentElement.style.overflow }), id);
      assert.ok(r.titulo > r.menu + 8 && r.titulo < r.alto * 0.62, `${id}: título em ${Math.round(r.titulo)}, menu termina em ${Math.round(r.menu)}`);
      assert.equal(r.hash, `#${id}`);
      assert.equal(r.trava, '');
    }
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('teclado: "ir para o conteúdo" vem primeiro e os links vão direto, sem portas', async () => {
  const { page, context } = await openPage();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Ir para o conteúdo');
  await page.locator('header').getByRole('link', { name: 'Como funciona' }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('[data-portas]').count(), 0);
  await page.waitForFunction(() => document.activeElement.id === 'como-funciona');
  await context.close();
});

test('menu do celular: trava a rolagem, isola a página e fecha com Esc', async () => {
  const { page, context } = await openPage({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Abrir menu' }).tap();
  await page.locator('#menu-movel').waitFor();
  assert.deepEqual(await page.evaluate(() => [document.documentElement.style.overflow, document.querySelector('#conteudo').hasAttribute('inert')]), ['hidden', true]);
  await page.keyboard.press('Escape');
  await page.locator('#menu-movel').waitFor({ state: 'detached' });
  assert.deepEqual(await page.evaluate(() => [document.documentElement.style.overflow, document.querySelector('#conteudo').hasAttribute('inert'), document.activeElement.getAttribute('aria-controls')]), ['', false, 'menu-movel']);
  await context.close();
});

test('botão fixo: some onde já há um botão grande e aparece no resto', async () => {
  const { page, context } = await openPage({ width: 390, height: 844 });
  const fixo = page.locator('a[aria-label="Fale com a Gladys no WhatsApp"]');
  const em = async (id) => {
    await page.evaluate((id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      scrollTo({ top: r.top + scrollY + Math.max(0, r.height / 2 - innerHeight / 2), behavior: 'instant' });
    }, id);
    await page.waitForTimeout(700);
    return fixo.evaluate((e) => getComputedStyle(e).visibility);
  };
  for (const [id, v] of [['inicio', 'hidden'], ['sobre', 'visible'], ['ambientes', 'hidden'], ['depoimentos', 'visible'], ['contato', 'hidden']]) assert.equal(await em(id), v, id);
  await context.close();
});
