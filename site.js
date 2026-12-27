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
form.onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(form);
  for (const [key, value] of data)
    if (!value.trim()) {
      form.elements[key].setCustomValidity(translate("Preencha este campo."));
      form.reportValidity();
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
document.querySelectorAll("[data-plan]").forEach((link) =>
  link.addEventListener("click", () => {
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
