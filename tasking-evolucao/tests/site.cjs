const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 880 },
        reducedMotion: width === 1440 ? "no-preference" : "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (response) => {
        if (response.status() >= 400) errors.push(response.url());
      });
      page.setDefaultTimeout(5000);
      await page.goto(process.env.BASE_URL || "http://127.0.0.1:3187", {
        timeout: 60000,
        waitUntil: "networkidle",
      });
      const click = (name) =>
        page.getByRole("button", { name, exact: true }).click();
      const link = (name) =>
        page.getByRole("link", { name, exact: true }).click();
      const visible = (t) => page.getByText(t, { exact: false }).waitFor();
      const fits = async () =>
        assert.deepEqual(
          await page.evaluate(() =>
            [
              ...document.querySelectorAll(
                "body,section:not(.hero),.hero #demo,header,footer",
              ),
            ]
              .filter((e) => e.scrollWidth > e.clientWidth + 1)
              .map((e) => [e.id || e.className, e.scrollWidth, e.clientWidth]),
          ),
          [],
        );
      await fits();
      if (width < 1280) await click("Menu");
      await link("Recursos");
      await click("Ativar aviso");
      await visible("Lembrete programado para toda terça às 17h30.");
      await click("Semanal");
      await click("Ampliar imagem");
      await click("Próxima");
      await click("Ampliar");
      await page.keyboard.press("Escape");
      await click("Oferecer ao Bruno");
      await click("Ver resposta do Bruno");
      await visible("Simulação concluída");
      await click("Aulas particulares");
      await click("17:00");
      await visible("Beatriz · Aula individual");
      await click("Banho e tosa");
      await click("Ver mensagem");
      await click("Simular envio e abrir reserva");
      await click("13:00");
      await click("Simular confirmação");
      await visible("Thor · Banho confirmado");
      await click("Dia do seu Antônio");
      await click("Continuar conversa");
      await fits();
      await link("Conhecer planos profissionais");
      await link("Consultar Equipe");
      assert.equal(
        await page.locator("#contato select").inputValue(),
        "Equipe",
      );
      await page.locator("[name=name]").fill("Teste local");
      await page.locator("[name=email]").fill("teste@example.com");
      await page.getByRole("checkbox", { name: /WhatsApp/ }).check();
      await page.locator("[name=phone]").fill("11999999999");
      await click("Preparar e-mail");
      assert.match(
        await page
          .getByRole("link", { name: /Abrir rascunho/ })
          .getAttribute("href"),
        /^mailto:comercial@taskingai.com.br.*Equipe.*11999999999/,
      );
      await page.getByRole("searchbox").fill("microfone");
      assert.equal(await page.locator("details").count(), 1);
      await page.locator("summary").click();
      await fits();
      assert.deepEqual(errors, []);
      console.log(width, "OK");
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
