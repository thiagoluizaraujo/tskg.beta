const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
test("Publicação exclui arquivos extras e barra credencial fictícia, mídia inválida e política ausente", (t) => {
  const dir = fs.mkdtempSync(
    path.join(require("node:os").tmpdir(), "tasking-pack-"),
  );
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const src = path.resolve(__dirname, ".."),
    fixture = path.join(dir, "fixture");
  const run = (input, out, ...flags) =>
    spawnSync(
      process.execPath,
      [
        path.join(src, ".github/package.cjs"),
        input,
        path.join(dir, out),
        ...flags,
      ],
      { encoding: "utf8" },
    );
  assert.equal(run(src, "fixture").status, 0);
  assert.equal(run(src, "beta", "--beta").status, 0);
  const html = (dirName) =>
    fs.readFileSync(path.join(dir, dirName, "index.html"), "utf8");
  const beta = html("beta");
  assert.equal(beta.split('href="https://qa.taskingai.app/"').length - 1, 6);
  for (const page of ["termos", "privacidade"]) {
    assert.ok(
      beta.includes('href="https://qa.taskingai.app/legal/' + page + '.html"'),
    );
  }
  assert.ok(!beta.includes('href="https://taskingai.app/'));
  assert.ok(!html("fixture").includes("qa.taskingai.app"));
  assert.equal(
    beta.replaceAll("qa.taskingai.app", "taskingai.app"),
    html("fixture"),
  );
  fs.writeFileSync(path.join(fixture, "assets", "extra.txt"), "extra");
  assert.equal(run(fixture, "public").status, 0);
  assert.equal(fs.existsSync(path.join(dir, "public/assets/extra.txt")), false);
  for (const [file, value, reason] of [
    ["site.js", 'const token="ficticio-apenas-para-teste"', /segredo/],
    ["assets/icon-512.png", "invalid", /Formato/],
    ["index.html", "<html></html>", /Política/],
  ]) {
    const name = path.join(fixture, file),
      old = fs.readFileSync(name);
    fs.writeFileSync(name, value);
    const result = run(fixture, path.basename(file));
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, reason);
    fs.writeFileSync(name, old);
  }
});
