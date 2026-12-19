// Conteúdo, SEO e páginas sem JavaScript ou sem movimento: npm run build && npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { start, stop, openPage, url, revealAll } from './helpers.mjs';

const SECOES = ['inicio', 'antes-depois', 'sobre', 'ambientes', 'como-funciona', 'depoimentos', 'area', 'contato', 'rodape'];
// cópia literal do briefing: se alguém mexer no texto de um cliente, o teste acusa
const DEPOIMENTOS = [
  'Vou completar 60 anos e estou naquela fase em que menos é mais. A Gladys e sua equipe me ajudaram totalmente nesse processo. Agora existe um antes e um depois: antes, um sentimento de estagnação; depois, a vida fluindo novamente.',
  'Contratei para organizar o quarto de casal, o escritório e o banheiro. Achava que o problema eram os armários, mas com profissionais preparadas o ambiente se transforma — a energia ficou leve, foi muito além da organização.',
  'Foi excelente! Gladys é uma profissional exemplar, cuidadosa, respeitosa, e o time conduziu de forma brilhante — a organização da minha pós-mudança ficou muito mais tranquila.',
  'Gladys é referência no Rio de Janeiro como Personal Organizer. Sua delicadeza, humanidade e cuidado com os detalhes fazem toda a diferença.',
  'Possui aquele equilíbrio entre o trabalho perfeito e a delicadeza — ao organizar a intimidade de cada um, imprime sua experiência sem que o cliente perca sua identidade.',
];
const limpo = (s) => s.replace(/\s+/g, ' ');

before(start);
after(stop);

test('HTML pronto do build traz conteúdo, SEO e dados do negócio', async () => {
  const html = await (await fetch(url('/'))).text();
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /<title>[^<]*Tijuca[^<]*Gladys Postachian/);
  assert.match(html, /<meta name="description" content="[^"]*alto padrão[^"]*Tijuca/);
  for (const f of ['trirong-latin-200-normal', 'albert-sans-latin-wght-normal']) assert.match(html, new RegExp(`rel="preload" href="/assets/${f}-[^"]+\\.woff2" as="font"`));
  for (const id of SECOES) assert.ok(html.includes(`id="${id}"`), `seção ${id} no HTML`);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.telephone, '+55 21 99943-7993');
  assert.equal(ld.openingHoursSpecification.opens, '08:00');
  assert.equal(ld.openingHoursSpecification.closes, '22:00');
  assert.equal(ld.openingHoursSpecification.dayOfWeek.length, 6);
  assert.ok(!('aggregateRating' in ld), 'nota do Google não pode virar dado estruturado próprio');
  for (const f of ['/og.jpg', '/favicon.svg', '/apple-touch-icon.png', '/robots.txt']) assert.equal((await fetch(url(f))).status, 200, f);
});

test('o briefing inteiro está na página', async () => {
  const { page, context } = await openPage();
  const texto = limpo(await page.locator('body').innerText());
  for (const t of [
    'Organize seu espaço. Reencontre sua leveza.', 'Organização residencial de alto padrão na Tijuca e no Rio de Janeiro, com equipe especializada', 'Fale com a Gladys', '5,0', '56 avaliações', 'no Google',
    'referência em organização residencial no Rio de Janeiro', 'à frente de uma equipe dedicada', 'técnica impecável e sensibilidade', 'respeita a identidade e a intimidade', 'padrão genérico',
    'Quarto de casal e closets', 'Escritório e documentos', 'Banheiros', 'Organização pós-mudança', 'Desapego e nova fase de vida',
    'Pelo WhatsApp', 'Visita e diagnóstico', 'A equipe executa o projeto de organização', 'ambiente transformado', 'acompanhamento de manutenção',
    'Tijuca e Rio de Janeiro', 'Segunda a sábado, das 8h às 22h', 'Atendimento personalizado, com vagas limitadas por mês', '+55 21 99943-7993',
    'Gladys Postachian', 'Personal Organizer', 'Tijuca, Rio de Janeiro - RJ', 'Imagens ilustrativas',
  ]) assert.ok(texto.includes(t), `falta: ${t}`);
  assert.equal(await page.locator('#como-funciona ol > li').count(), 4);
  assert.equal(await page.locator('#ambientes input[type=checkbox]').count(), 5);
  const citados = (await page.locator('#depoimentos blockquote').allTextContents()).map(limpo);
  assert.deepEqual(citados, DEPOIMENTOS.map((d) => `“${d}”`));
  // cada chamada fechada é um trecho literal do próprio depoimento
  const chamadas = await page.locator('#depoimentos h3').allTextContents();
  chamadas.forEach((c, i) => assert.ok(DEPOIMENTOS[i].toLowerCase().includes(c.trim().toLowerCase()), `chamada ${i + 1}: ${c}`));
  await context.close();
});

test('sem JavaScript: tudo legível, depoimentos abertos e links do WhatsApp prontos', async () => {
  const { page, context } = await openPage({ javaScriptEnabled: false });
  const r = await page.evaluate(() => 1).catch(() => 'sem js');
  assert.ok(r === 1 || r === 'sem js');
  const tortos = await page.locator('[data-torto]').evaluateAll((els) => els.filter((e) => getComputedStyle(e).transform !== 'none').length);
  assert.equal(tortos, 0);
  for (let i = 0; i < 5; i++) assert.ok(await page.locator(`#dep-${i} p`).isVisible(), `depoimento ${i + 1}`);
  assert.ok(await page.locator('#inicio h1').isVisible());
  assert.match(await page.locator('#contato a').getAttribute('href'), /^https:\/\/wa\.me\/5521999437993\?text=/);
  await context.close();
});

test('movimento reduzido: sem portas, nada anda sozinho, armário parado no meio', async () => {
  const { page, context } = await openPage({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.abertura').isVisible(), false);
  await revealAll(page);
  await page.locator('#antes-depois').scrollIntoViewIfNeeded();
  const antes = await page.locator('#antes-depois input').inputValue();
  await page.waitForTimeout(1500);
  assert.equal(antes, '50');
  assert.equal(await page.locator('#antes-depois input').inputValue(), '50');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('header').getByRole('link', { name: 'Depoimentos' }).click();
  assert.equal(await page.locator('[data-portas]').count(), 0);
  await page.waitForFunction(() => Math.abs(document.querySelector('#depoimentos').getBoundingClientRect().top - 64) < 4);
  await context.close();
});

// 2026-12-21 é segunda-feira; o Rio está em UTC-3
for (const [quando, esperado, dia] of [
  ['2026-12-21T13:30:00Z', 'Em horário de atendimento agora, até as 22h.', 'segunda, hoje'],
  ['2026-12-21T09:00:00Z', 'O atendimento de hoje começa às 8h.', 'segunda, hoje'],
  ['2026-12-22T01:30:00Z', 'O atendimento de hoje já encerrou. Volta amanhã, às 8h.', 'segunda, hoje'],
  ['2026-12-27T02:00:00Z', 'Domingo é dia de descanso. O atendimento volta na segunda, às 8h.', 'sábado, hoje'],
  ['2026-12-27T15:00:00Z', 'Domingo é dia de descanso. O atendimento volta na segunda, às 8h.', 'domingo, sem atendimento, hoje'],
]) {
  test(`horário do Rio para quem visita de Lisboa: ${quando}`, async () => {
    const { page, context } = await openPage({ timezoneId: 'Europe/Lisbon', antes: (p) => p.clock.setFixedTime(new Date(quando)) });
    await page.evaluate(() => scrollTo(0, 10));
    await page.evaluate(() => document.querySelector('#area').scrollIntoView({ behavior: 'instant' }));
    await page.getByText(esperado).waitFor({ timeout: 8000 });
    const hoje = limpo(await page.locator('#area li .sr-only', { hasText: 'hoje' }).textContent());
    assert.equal(hoje, dia);
    await context.close();
  });
}
