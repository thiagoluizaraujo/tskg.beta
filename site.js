"use strict";

const greetings = [
  [translate("Vamos organizar"), translate("seu dia juntos?")],
  [translate("O que vamos"), translate("fazer hoje?")],
  [translate("Por onde vamos"), translate("começar hoje?")],
  [translate("Quer planejar"), translate("sua semana?")],
  [translate("O que eu posso"), translate("anotar pra você?")],
  [translate("Vamos escolher"), translate("o que vem primeiro?")],
  [translate("Quer uma ajuda"), translate("com sua agenda?")],
  [translate("Do que você quer"), translate("se lembrar hoje?")],
];
function rotateGreeting() {
  const key = "tasking-web.greeting";
  let index = 0;
  try {
    const next = Number(localStorage.getItem(key));
    if (Number.isInteger(next) && greetings[next]) index = next;
    localStorage.setItem(key, String((index + 1) % greetings.length));
  } catch {
    // Sem armazenamento, mantenha a saudação original.
    index = 0;
  }
  const heading = document.querySelector(".hero h1");
  heading.firstChild.textContent = greetings[index][0];
  heading.querySelector("em").textContent = greetings[index][1];
}
rotateGreeting();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) rotateGreeting();
});
const get = (id) => document.getElementById(id);
const nav = get("nav"),
  menu = get("menu");
nav.append(document.querySelector(".actions .small").cloneNode(true));
function toggleNav(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => {
  toggleNav(!nav.classList.contains("open"));
  if (nav.classList.contains("open")) nav.querySelector("a").focus();
};
document.addEventListener("focusin", ({ target }) => {
  if (target !== menu && !nav.contains(target)) toggleNav(false);
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleNav(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleNav(false);
    menu.focus();
  }
});
const scenes = [
  [
    "lista",
    translate("Tenho dentista amanhã às três da tarde."),
    translate("Anotei na sua agenda!"),
    [[translate("Dentista"), translate("Amanhã · 15h")]],
  ],
  [
    "agenda",
    translate("O que tenho esta semana?"),
    translate("Você tem dois compromissos."),
    [
      [translate("Reunião de equipe"), translate("Terça · 14h")],
      [translate("Apresentação"), translate("Quinta · 18h")],
    ],
  ],
  [
    "ideia",
    translate("Me lembre de regar as plantas todo sábado às nove."),
    translate("Vou lembrar você todo sábado."),
    [[translate("Regar as plantas"), translate("Sábado · 9h")]],
  ],
  [
    "ideia",
    translate("Tenho prova na sexta. Como divido o estudo em duas noites?"),
    translate(
      "Que tal revisar na quarta e praticar na quinta? No app, você aprova o plano antes de salvar.",
    ),
    [
      [translate("Revisar a matéria"), translate("Quarta · 19h")],
      [translate("Resolver exercícios"), translate("Quinta · 19h")],
    ],
  ],
  [
    "agenda",
    translate("Hoje preciso buscar as crianças às cinco da tarde."),
    translate("Anotei para hoje às 17h."),
    [[translate("Buscar as crianças"), translate("Hoje · 17h")]],
  ],
];
let current = 0;
function show(i) {
  current = i;
  get("progressDemo").textContent = "";
  get("startDemo").hidden = true;
  const [pose, phrase, reply, tasks] = scenes[i];
  get("pose").src = "assets/tasking-" + pose + ".webp";
  get("phrase").textContent = phrase;
  get("reply").textContent = reply;
  document
    .querySelectorAll("button[data-scene]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(+b.dataset.scene === i)),
    );
  get("tasks").replaceChildren(
    ...tasks.map(([title, when]) => {
      const row = document.createElement("label"),
        box = document.createElement("input"),
        text = document.createElement("span"),
        time = document.createElement("small");
      box.type = "checkbox";
      box.addEventListener("change", () => {
        const count = get("tasks").querySelectorAll(":checked").length;
        const done = count === tasks.length;
        get("progressDemo").textContent = done
          ? translate("Tudo feito! Que tal montar sua própria agenda?")
          : count + translate(" de ") + tasks.length + translate(" concluídas");
        get("startDemo").hidden = !done;
        get("pose").src =
          "assets/tasking-" + (done ? "comemorando" : pose) + ".webp";
      });
      text.textContent = title;
      time.textContent = when;
      row.append(box, text, time);
      return row;
    }),
  );
}
document
  .querySelectorAll("[data-scene]")
  .forEach((b) => (b.onclick = () => show(+b.dataset.scene)));
get("reset").onclick = () => show(current);
show(0);
const address = get("address").textContent.trim();
get("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(address);
    get("copied").textContent = translate("Endereço copiado.");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(get("address"));
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    get("copied").textContent = translate(
      "Endereço selecionado. Use a opção Copiar.",
    );
  }
};
const form = get("form");
form.querySelector("button").disabled = false;
form.addEventListener("input", (e) => e.target.setCustomValidity(""));
const planSelect = get("plan-select"),
  consent = get("wa-opt"),
  phone = get("wa-number"),
  send = form.querySelector("button"),
  note = get("status");
const originalNote = note.textContent;
const tr = (pt, en, es) =>
  language === "en" ? en : language === "es" ? es : pt;
let sending = false;
const fallback = get("email-alternativo");
function offerEmail() {
  fallback.textContent = tr(
    "Abrir e-mail para o comercial",
    "Email sales",
    "Escribir a ventas",
  );
  fallback.href =
    "mailto:" +
    address +
    "?subject=" +
    encodeURIComponent("Tasking Profissional " + planSelect.value);
  fallback.hidden = false;
}
function syncPlan() {
  fallback.hidden = true;
  const pro = !!planSelect.value;
  get("wa-choice").hidden = !pro;
  if (!pro) consent.checked = false;
  phone.required = pro && consent.checked;
  phone.disabled = !phone.required;
  get("wa-field").hidden = !phone.required;
  if (!phone.required) phone.value = "";
  message.required = !pro;
  message.setCustomValidity("");
  get("send-text").textContent = pro
    ? tr(
        "Receber plano por e-mail",
        "Email me the plan",
        "Recibir plan por correo",
      )
    : translate("Preparar e-mail");
  get("message-label").textContent = pro
    ? tr(
        "Mensagem ao comercial (opcional)",
        "Message to sales (optional)",
        "Mensaje a ventas (opcional)",
      )
    : translate("Como podemos ajudar?");
  note.textContent = pro
    ? tr(
        "Você recebe o plano por e-mail. Se deixar uma mensagem ou pedir contato, seus dados seguem para o comercial.",
        "The plan is emailed to you. If you add a message or request contact, your details go to sales.",
        "Recibirás el plan por correo. Si dejas un mensaje o solicitas contacto, tus datos se enviarán a ventas.",
      )
    : originalNote;
}
planSelect.onchange = () => {
  if (message.value === suggestion) message.value = "";
  syncPlan();
};
consent.onchange = syncPlan;
form.onsubmit = async (e) => {
  e.preventDefault();
  if (sending || get("site-url").value) return;
  fallback.hidden = true;
  const data = new FormData(form);
  for (const key of [
    "nome",
    "email",
    ...(planSelect.value ? [] : ["mensagem"]),
  ])
    if (!data.get(key).trim()) {
      form.elements[key].setCustomValidity(translate("Preencha este campo."));
      form.reportValidity();
      return;
    }
  if (planSelect.value) {
    let tel = "";
    if (consent.checked) {
      const raw = phone.value.trim().replace(/[\s().-]/g, "");
      tel = raw.startsWith("+")
        ? raw
        : /^\d{10,11}$/.test(raw)
          ? "+55" + raw
          : "+" + raw;
      if (
        !/^\+[1-9]\d{9,14}$/.test(tel) ||
        (tel.startsWith("+55") &&
          !/^\+55[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(tel))
      ) {
        phone.setCustomValidity(
          tr(
            "Informe o DDD e o número ou use o formato internacional com +.",
            "Enter a valid number with country code and +.",
            "Indica un número válido con + y código de país.",
          ),
        );
        form.reportValidity();
        return;
      }
    }
    if (location.protocol === "file:") {
      offerEmail();
      note.textContent = tr(
        "Para enviar, abra o site via HTTP ou HTTPS. Na prévia em arquivo, use o e-mail do comercial.",
        "Open the site over HTTP or HTTPS to send. In file preview, use the sales email.",
        "Abre el sitio por HTTP o HTTPS para enviar. En la vista local, usa el correo de ventas.",
      );
      return;
    }
    const base = "https://taskingai.app";
    const payload = {
      plano: planSelect.value,
      idioma: language,
      nome: data.get("nome").trim(),
      email: data.get("email").trim(),
      whatsapp: consent.checked,
      telefone: tel,
      mensagem: message.value === suggestion ? "" : message.value.trim(),
    };
    sending = true;
    send.disabled = true;
    note.textContent = tr("Enviando…", "Sending…", "Enviando…");
    try {
      const check = await fetch(base + "/api/site/planos", {
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(5000),
      })
        .then(
          async (r) => r.ok && (await r.json()).servico === "tasking-planos-v1",
        )
        .catch(() => false);
      if (!check) {
        offerEmail();
        note.textContent =
          tr(
            "Envio automático indisponível. Seus dados não foram enviados. Escreva para ",
            "Automatic delivery unavailable. Your data was not sent. Email ",
            "Envío automático no disponible. Tus datos no se enviaron. Escribe a ",
          ) + address;
        return;
      }
      const res = await fetch(base + "/api/site/planos", {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429) {
        offerEmail();
        note.textContent = tr(
          "Limite de pedidos atingido. Tente mais tarde.",
          "Request limit reached. Try later.",
          "Límite alcanzado. Intenta más tarde.",
        );
        return;
      }
      if (res.status !== 202) throw Error();
      const result = await res.json();
      const failed = (payload.whatsapp || payload.mensagem) && !result.contato;
      if (failed) offerEmail();
      if (!failed) {
        form.reset();
        syncPlan();
      }
      note.textContent =
        tr(
          "Envio aceito. Confira seu e-mail e a pasta de spam.",
          "Request accepted. Check your inbox and spam folder.",
          "Envío aceptado. Revisa tu correo y la carpeta de spam.",
        ) +
        (failed
          ? tr(
              " Não conseguimos encaminhar seu pedido ao comercial. Escreva para ",
              " Sales could not be notified. Email ",
              " No pudimos avisar a ventas. Escribe a ",
            ) + address
          : payload.whatsapp
            ? tr(
                " Encaminhamos seu pedido de contato por WhatsApp.",
                " We forwarded your WhatsApp contact request.",
                " Enviamos tu solicitud de contacto por WhatsApp.",
              )
            : "");
    } catch {
      offerEmail();
      note.textContent =
        tr(
          "Não foi possível confirmar o envio. Confira sua caixa de entrada ou escreva para ",
          "We couldn’t confirm sending. Check your inbox or email ",
          "No pudimos confirmar el envío. Revisa tu correo o escribe a ",
        ) + address;
    } finally {
      sending = false;
      send.disabled = false;
    }
    return;
  }
  const body =
    translate("Olá, equipe Tasking!") +
    "\r\n\r\n" +
    data.get("mensagem").trim() +
    "\r\n\r\n" +
    data.get("nome").trim() +
    "\r\n" +
    data.get("email").trim();
  get("status").textContent =
    translate(
      "Confira a mensagem e envie no seu aplicativo de e-mail. Se ele não abrir, escreva para ",
    ) +
    address +
    ".";
  location.href =
    "mailto:" +
    address +
    "?subject=" +
    encodeURIComponent(translate("Contato comercial pelo site Tasking")) +
    "&body=" +
    encodeURIComponent(body);
};

const viewDescriptions = {
  diaria: translate(
    "Veja o próximo compromisso e marque cada tarefa concluída.",
  ),
  semanal: translate(
    "Compare os horários dos sete dias e encontre espaço para novos compromissos.",
  ),
  mensal: translate(
    "Confira feriados, entregas e compromissos do mês inteiro.",
  ),
};
const views = document.querySelectorAll("[data-mode]");
views.forEach((button) =>
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    for (const tab of views) {
      const current = tab === button;
      tab.setAttribute("aria-pressed", String(current));
      get("view-" + tab.dataset.mode).hidden = !current;
    }
    get("viewtext").textContent = viewDescriptions[mode];
  }),
);
const message = form.elements.mensagem;
let suggestion = "";
syncPlan();
document.querySelectorAll("[data-plan]").forEach((link) =>
  link.addEventListener("click", () => {
    planSelect.value = ["Solo", "Equipe"].includes(link.dataset.plan)
      ? link.dataset.plan
      : "";
    consent.checked = false;
    syncPlan();
    if (!message.value || message.value === suggestion) {
      suggestion =
        link.dataset.plan === "Profissional"
          ? translate("Gostaria de conhecer o Tasking para o meu negócio.") +
            " (" +
            link.dataset.segment +
            ")"
          : link.dataset.plan === "Solo"
            ? translate("Gostaria de conhecer o plano Profissional Solo.")
            : link.dataset.plan === "Equipe"
              ? translate("Gostaria de conhecer o plano Profissional Equipe.")
              : link.dataset.plan === "Premium"
                ? translate(
                    "Tenho interesse no Premium. Quero receber um aviso por e-mail quando a agenda compartilhada estiver disponível.",
                  )
                : translate("Gostaria de conhecer as condições do plano Plus.");
      message.value = suggestion;
      message.setCustomValidity("");
    }
  }),
);

// A navegação explícita para Planos revela a comparação.
document.querySelectorAll('a[href="#planos"]').forEach((link) =>
  link.addEventListener("click", () => {
    get("prices").open = true;
  }),
);

// A agenda de exemplo não grava dados nem acessa a conta.
const sampleRows = [...document.querySelectorAll(".dayrow input")];
get("daydate").textContent = new Intl.DateTimeFormat(
  document.documentElement.lang,
  {
    weekday: "long",
    day: "numeric",
    month: "long",
  },
).format(new Date());
function updateSample() {
  const count = sampleRows.filter((input) => input.checked).length;
  const complete = count === sampleRows.length;
  get("daybar").value = count;
  get("daycount").textContent = count + translate(" de ") + sampleRows.length;
  get("dayhint").textContent = complete
    ? translate("Tudo feito! Que tal uma pausa?")
    : translate("Toque para concluir uma tarefa");
  document.querySelector(".helper").src = complete
    ? "assets/tasking-comemorando.webp"
    : "assets/tasking-acenando.webp";
}
sampleRows.forEach((box) => box.addEventListener("change", updateSample));
get("refreshDay").onclick = () => {
  sampleRows.forEach((box, i) => (box.checked = i === 0));
  updateSample();
};
updateSample();
const storyLinks = document.querySelectorAll("[data-story]");
storyLinks.forEach(
  (btn) =>
    (btn.onclick = () => {
      for (const option of storyLinks) {
        const active = option === btn;
        option.setAttribute("aria-pressed", String(active));
        get(option.dataset.story).closest(".story").hidden = !active;
      }
    }),
);
storyLinks[0].click();

function revealPlans() {
  if (location.hash === "#planos") get("prices").open = true;
}
window.addEventListener("hashchange", revealPlans);
revealPlans();
