const test = require("node:test");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const { chromium } = require("playwright");

test("Navegação, demonstração e layout do Tasking", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("requestfailed", r => errors.push(r.url()));
  await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href + "#planos");
  assert.ok(await page.isVisible("#prices article"));
  await page.click("#menu");
  assert.ok(await page.isVisible("#nav a:focus"));
  await page.keyboard.press("Escape");
  assert.ok(await page.isVisible("#menu:focus"));
  for (const i of [1, 2, 3, 4, 0]) {
    await page.click('button[data-scene="' + i + '"]');
    for (const box of await page.locator("#tasks input").all()) await box.check();
    assert.ok(await page.isVisible("#startDemo"));
    await page.click("#reset");
    assert.ok(await page.isHidden("#startDemo"));
  }
  await page.click('[data-story="antonio"]');
  await page.click("#cena-antonio .momentos button:last-child");
  await page.click('[data-mode="mensal"]');
  await page.click("#view-mensal");
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.innerText("#tk-gallery-title"), "Agenda diária");
  await page.keyboard.press("Escape");
  for (const width of [320, 375, 390, 768, 865, 1024, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }
  assert.deepEqual(errors, []);
});

test("A saudação original inicia um ciclo de oito aberturas", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const url = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
  const seen = new Set();
  for (let i = 0; i <= 8; i++) {
    await page.goto(url);
    const text = (await page.innerText(".hero h1")).replace(/\s+/g, " ");
    if (i === 0 || i === 8) assert.equal(text, "Vamos organizar seu dia juntos?");
    if (i < 8) assert.ok(!seen.has(text));
    seen.add(text);
    for (const width of [320, 390, 865, 1366, 1920]) {
      await page.setViewportSize({width, height: 900});
      const lines = await page.locator(".hero h1").evaluate(h => Math.round(h.offsetHeight / parseFloat(getComputedStyle(h).lineHeight)));
      assert.equal(lines, 2, text + " @ " + width);
    }
  }
});

test("A orla muda às 18h e às 6h com a página aberta", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ timezoneId: "America/Sao_Paulo" });
  await page.clock.install({time: new Date("2026-12-24T17:59:45-03:00")});
  await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
  const scene = () => page.locator(".hero").evaluate(el => getComputedStyle(el).backgroundImage);
  assert.match(await scene(), /dia.webp/);
  await page.clock.fastForward(16000);
  assert.match(await scene(), /noite.webp/);
  await page.clock.fastForward(12 * 3600000);
  assert.match(await scene(), /dia.webp/);
});

test("Idiomas no cabeçalho, preferência e conteúdo interativo", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: {width: 320, height: 800} });
  page.setDefaultTimeout(6000);
  const url = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
  await page.goto(url);
  for (const [code, label, reminder, task, gallery] of [
    ["en", "Sign in", "Reminder set", "Water the plants", "Weekly calendar"],
    ["es", "Entrar", "Te avisaré", "Regar las plantas", "Agenda semanal"],
    ["pt", "Entrar", "Lembrete às", "Regar as plantas", "Agenda semanal"]
  ]) {
    await page.selectOption("#language", code);
    await page.waitForURL(url + "?lang=" + code);
    assert.equal(await page.innerText("#language-code"), code.toUpperCase());
    await page.goto(url);
    assert.equal(await page.inputValue("#language"), code);
    assert.equal((await page.innerText(".login")).trim(), label);
    await page.click("#responses button:first-child");
    assert.ok((await page.innerText("#suggest")).includes(reminder));
    await page.click('button[data-scene="2"]');
    assert.ok((await page.innerText("#tasks")).includes(task));
    await page.click('button[data-scene="3"]');
    assert.ok((await page.innerText("#tasks")).includes({pt:"Resolver exercícios",en:"Do practice exercises",es:"Hacer ejercicios"}[code]));
    assert.ok((await page.innerText("#duvidas")).includes({pt:"Como acompanho um objetivo?",en:"How do I track a goal?",es:"¿Cómo sigo un objetivo?"}[code]));
    await page.click('[data-mode="semanal"]');
    await page.click("#view-semanal");
    assert.equal(await page.innerText("#tk-gallery-title"), gallery);
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  }
});
