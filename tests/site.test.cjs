const test = require("node:test");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const { chromium } = require("playwright");

test("Navegação, demonstração e layout do Tasking", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("requestfailed", (r) => errors.push(r.url()));
  await page.goto(
    pathToFileURL(path.resolve(__dirname, "../index.html")).href + "#planos",
  );
  assert.ok(await page.isVisible("#prices article"));
  await page.click("#menu");
  assert.ok(await page.isVisible("#nav a:focus"));
  await page.keyboard.press("Escape");
  assert.ok(await page.isVisible("#menu:focus"));
  for (const i of [1, 2, 3, 4, 0]) {
    await page.click('button[data-scene="' + i + '"]');
    for (const box of await page.locator("#tasks input").all())
      await box.check();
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
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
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
    if (i === 0 || i === 8)
      assert.equal(text, "Vamos organizar seu dia juntos?");
    if (i < 8) assert.ok(!seen.has(text));
    seen.add(text);
    for (const width of [320, 390, 865, 1366, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const lines = await page
        .locator(".hero h1")
        .evaluate((h) =>
          Math.round(
            h.offsetHeight / parseFloat(getComputedStyle(h).lineHeight),
          ),
        );
      assert.equal(lines, 2, text + " @ " + width);
    }
  }
});

test("Tema padrão no celular e no computador, inclusive em dezembro", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ timezoneId: "America/Sao_Paulo" });
  const seasonal = [];
  page.on("request", (req) => {
    if (req.url().includes("/natal")) seasonal.push(req.url());
  });
  await page.clock.install({ time: new Date("2026-12-24T17:59:45-03:00") });
  await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 850 });
    const hero = page.locator(".hero");
    assert.match(
      await hero.evaluate((el) => getComputedStyle(el).backgroundImage),
      /gradient/,
    );
    const mascot = hero.locator(".helper");
    await mascot.evaluate((el) => el.decode());
    assert.ok(
      (await mascot.getAttribute("src")).endsWith("tasking-acenando.webp"),
    );
    assert.equal(
      await mascot.evaluate((el) => getComputedStyle(el).content),
      "normal",
    );
    await page.clock.fastForward(16000);
  }
  assert.deepEqual(seasonal, []);
});

test("Idiomas no cabeçalho, preferência e conteúdo interativo", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 320, height: 800 },
  });
  page.setDefaultTimeout(6000);
  const url = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
  await page.goto(url);
  for (const [code, label, reminder, task, gallery] of [
    ["en", "Sign in", "Reminder set", "Water the plants", "Weekly calendar"],
    ["es", "Entrar", "Te avisaré", "Regar las plantas", "Agenda semanal"],
    ["pt", "Entrar", "Lembrete às", "Regar as plantas", "Agenda semanal"],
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
    assert.ok(
      (await page.innerText("#tasks")).includes(
        {
          pt: "Resolver exercícios",
          en: "Do practice exercises",
          es: "Hacer ejercicios",
        }[code],
      ),
    );
    assert.ok(
      (await page.innerText("#duvidas")).includes(
        {
          pt: "Como acompanho um objetivo?",
          en: "How do I track a goal?",
          es: "¿Cómo sigo un objetivo?",
        }[code],
      ),
    );
    await page.click('[data-mode="semanal"]');
    await page.click("#view-semanal");
    assert.equal(await page.innerText("#tk-gallery-title"), gallery);
    await page.keyboard.press("Escape");
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      320,
    );
  }
});

test("Tasking Profissional: três cenas, reservas, idiomas e contato", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const p = await browser.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(5500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("requestfailed", (r) => errors.push(r.url()));
  const url = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
  const act = async (index = 0) =>
    p.locator("#pro-actions button").nth(index).click();
  for (const [language, barber] of [
    ["pt", "Barbearia"],
    ["en", "Barbershop"],
    ["es", "Barbería"],
  ]) {
    await p.goto(url + "?lang=" + language);
    assert.equal(await p.isVisible(".pro-options"), true);
    assert.deepEqual(
      await p
        .locator(".pro-options .price")
        .evaluateAll((nodes) =>
          nodes.map((n) => n.firstChild.textContent.trim()),
        ),
      ["R$ 0", "R$ 49,90", "R$ 99,90"],
    );
    assert.match(await p.innerText(".pro-options"), /19,90/);
    assert.equal(await p.locator("#prices .price:visible").count(), 6);
    for (const width of [320, 390, 768, 865, 1024, 1241, 1366, 1920]) {
      await p.setViewportSize({ width, height: 840 });
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    await p.setViewportSize({
      width: language === "pt" ? 1280 : 390,
      height: 850,
    });
    if (await p.isVisible("#menu")) await p.click("#menu");
    await p.click('#nav a[href="#profissional"]');
    assert.equal(await p.innerText("[data-job=barbearia]"), barber);
    const photo = async () =>
      p.locator("#pro-photo").evaluate((img) => img.decode());
    await photo();
    await act();
    assert(!(await p.isVisible("#pro-slot.confirmed")));
    await act();
    assert(await p.isVisible("#pro-slot.confirmed"));
    await p.click("[data-job=aulas]");
    await photo();
    for (const i of [0, 1]) {
      await act(i);
      assert.equal(
        await p.innerText("#pro-slot strong"),
        i ? "17:00 – 18:00" : "14:00 – 15:00",
      );
      await p.click("#pro-reset");
    }
    await p.click("[data-job=pet]");
    await photo();
    for (const i of [0, 1]) {
      await act();
      await act();
      await act(i);
      assert.equal(
        await p.innerText("#pro-slot strong"),
        i ? "13:00 – 14:00" : "09:00 – 10:00",
      );
      assert(!(await p.isVisible("#pro-slot.confirmed")));
      await act();
      assert(await p.isVisible("#pro-slot.confirmed"));
      await act();
    }
    await p.click("#pro-lead");
    assert(
      (await p.inputValue("textarea")).includes(
        await p.innerText("[data-job=pet]"),
      ),
    );
    await p.click("#prices summary");
    assert.equal(await p.isVisible(".pro-options"), false);
    await p.click("#prices summary");
    await p.click("[data-plan=Solo]");
    assert.match(await p.inputValue("textarea"), /Solo/);
    await p.fill("textarea", "Rascunho");
    await p.click("[data-plan=Equipe]");
    assert.equal(await p.inputValue("textarea"), "Rascunho");
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      p.viewportSize().width,
    );
  }
  assert.deepEqual(errors, []);
});

test("Planos por e-mail e consentimento opcional para WhatsApp", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const p = await browser.newPage({
    viewport: { width: 390, height: 840 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(5500);
  const requests = [];
  let available = true;
  const violations = [];
  p.on("console", (m) => {
    if (/violates|content security policy/i.test(m.text()))
      violations.push(m.text());
  });
  await p.route("https://taskingai.com.br/**", (route) => {
    const file = new URL(route.request().url()).pathname;
    if (file.includes("..")) return route.abort();
    return route.fulfill({
      path: path.join(__dirname, "..", file === "/" ? "index.html" : file),
    });
  });
  await p.route("https://taskingai.app/api/site/planos", (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({
        status: available ? 200 : 404,
        headers: { "Access-Control-Allow-Origin": "https://taskingai.com.br" },
        json: { servico: "tasking-planos-v1" },
      });
    requests.push(route.request().postDataJSON());
    return route.fulfill({
      status: 202,
      headers: { "Access-Control-Allow-Origin": "https://taskingai.com.br" },
      json: { contato: false },
    });
  });
  await p.goto("https://taskingai.com.br/#planos");
  for (const plan of ["Solo", "Equipe"]) {
    await p.click("[data-plan=" + plan + "]");
    assert.equal(await p.inputValue("#plan-select"), plan);
    await p.fill("[name=nome]", "Ana");
    await p.fill("[name=email]", "teste@example.org");
    assert.ok(await p.isHidden("#wa-number"));
    if (plan === "Equipe") {
      await p.check("#wa-opt");
      await p.click("#form button");
      assert.equal(requests.length, 1);
      await p.fill("#wa-number", "(11) 91234-5678");
    }
    await p.click("#form button");
    await p.locator("#status").filter({ hasText: "Envio aceito" }).waitFor();
  }
  assert.deepEqual(
    requests.map((x) => [x.plano, x.whatsapp, x.telefone]),
    [
      ["Solo", false, ""],
      ["Equipe", true, "+5511912345678"],
    ],
  );
  assert.match(await p.innerText("#status"), /comercial/);

  available = false;
  await p.click("#form button");
  await p.locator("#status").filter({ hasText: "indisponível" }).waitFor();
  assert.equal(requests.length, 2);
  assert.equal(
    await p.getAttribute("#email-alternativo", "href"),
    "mailto:comercial@taskingai.com.br?subject=Tasking%20Profissional%20Equipe",
  );
  assert.deepEqual(violations, []);
  await p.uncheck("#wa-opt");
  assert.equal(await p.inputValue("#wa-number"), "");
});
