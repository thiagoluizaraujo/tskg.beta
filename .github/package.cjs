"use strict";
// Arquivos estáticos autorizados. Manter esta lista igual nos dois repositórios.
const fs = require("node:fs");
const path = require("node:path");
const [src, out] = process.argv.slice(2);
const files = [
  "index.html",
  "site.css",
  "site.js",
  "idiomas.js",
  "galeria.css",
  "galeria.js",
  "historias.css",
  "historias.js",
  "movimento.css",
  "movimento.js",
  "profissional.css",
  "profissional.js",
  "robots.txt",
  "sitemap.xml",
  ...[
    "INTER-OFL.txt",
    "POPPINS-OFL.txt",
    "inter-latin-wght.woff2",
    "poppins-latin-800-italic.woff2",
    "diaria.png",
    "semanal.png",
    "mensal.png",
    "icon-512.png",
    "ritmo.svg",
    "tasking-icone.svg",
    "tasking-logo-horizontal.svg",
    "historia-antonio-640.webp",
    "historia-antonio-1280.webp",
    "historia-lucas-640.webp",
    "historia-lucas-1280.webp",
    "pro-aulas.webp",
    "pro-barbearia.webp",
    "pro-pet.webp",
    ...["acenando", "lista", "agenda", "rosto", "comemorando", "ideia"].map(
      (x) => "tasking-" + x + ".webp",
    ),
  ].map((x) => "assets/" + x),
];
if (
  !fs.lstatSync(src).isDirectory() ||
  !fs.lstatSync(path.join(src, "assets")).isDirectory()
)
  throw Error("Diretório inválido");
const secret =
  /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY|(?:gh[pousr]_|github_pat_|re_|sk-proj-|AKIA)[\w-]{18,}|(?:api[_-]?key|password|secret|token)\s*[:=]\s*["'][^"']{12,}/i;
fs.mkdirSync(out);
fs.mkdirSync(path.join(out, "assets"));
for (const name of files) {
  const file = path.join(src, name);
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || !stat.size || stat.size > 12 * 1024 * 1024)
    throw Error("Arquivo inválido: " + name);
  const data = fs.readFileSync(file);
  const magic = {
    ".png": "89504e470d0a1a0a",
    ".woff2": "774f4632",
    ".webp": "52494646",
  }[path.extname(name)];
  if (magic) {
    if (
      !data.subarray(0, magic.length / 2).equals(Buffer.from(magic, "hex")) ||
      (name.endsWith(".webp") && data.toString("ascii", 8, 12) !== "WEBP")
    )
      throw Error("Formato inválido: " + name);
  } else {
    const text = data.toString("utf8");
    if (secret.test(text)) throw Error("Possível segredo em " + name);
    if (
      name.endsWith(".svg") &&
      /<script|<foreignObject|on\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|data:|javascript:)/i.test(
        text,
      )
    )
      throw Error("SVG não permitido: " + name);
    if (name === "index.html") {
      for (const rule of [
        "Content-Security-Policy",
        "default-src 'none'",
        "script-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "no-referrer",
      ])
        if (!text.includes(rule)) throw Error("Política ausente: " + rule);
      if (/unsafe-inline|unsafe-eval|\son\w+\s*=/i.test(text))
        throw Error("HTML fora da política");
      for (const [, url] of text.matchAll(/(?:src|href)="([^"]+)"/g))
        if (!/^(https:|mailto:|#)/.test(url) && !files.includes(url))
          throw Error("Recurso fora da lista: " + url);
    }
  }
  if (name === "index.html" && process.argv[4] === "--beta") {
    // Altera somente a navegação do pacote beta. A API comercial mantém sua origem.
    const html = data
      .toString("utf8")
      .replaceAll(
        'href="https://taskingai.app/',
        'href="https://qa.taskingai.app/',
      );
    fs.writeFileSync(path.join(out, name), html);
  } else {
    fs.copyFileSync(file, path.join(out, name));
  }
}
console.log(files.length + " arquivos públicos validados");
