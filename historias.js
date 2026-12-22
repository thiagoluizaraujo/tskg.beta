(() => {
  const root = document.querySelector("#compartilhar");
  if (!root) return;
  const scenes = {
    lucas: {
      intro: translate("Marina e o pai de Lucas, de 10 anos, dividem as caronas. Enquanto ele fecha a mochila, a mãe confere a agenda da família."),
      moments: [
        [translate("Ver horários"), translate("16h30"), translate("Natação do Lucas"), translate("Agenda da família")],
        [translate("Criar lembrete"), translate("13h"), translate("Guardar os óculos de natação"), translate("Só para Marina")],
      ],
    },
    antonio: {
      intro: translate("Com a autorização do pai, Clara passa os horários dos remédios e das consultas em particular à enfermeira Joana. As duas usam o Tasking para combinar o passeio do seu Antônio."),
      moments: [
        [translate("Ver recado"), translate("10h"), translate("Saída com a Clara"), translate("Agenda compartilhada")],
        [translate("Marcar encontro"), translate("9h30"), translate("Encontro na praça"), translate("Visível para Clara e Joana")],
      ],
    },
  };
  root.querySelector(".story-title p").textContent = translate("Escolha uma história e acompanhe a conversa. Veja o que fica na agenda de cada pessoa.");
  for (const [id, scene] of Object.entries(scenes)) {
    const story = root.querySelector("#" + id)?.closest(".story");
    if (!story) continue;
    const messages = story.querySelector(".messages");
    const bubbles = [...messages.children];
    if (bubbles.length !== 4) continue;
    story.id = "cena-" + id;
    root.querySelector('[data-story="' + id + '"]').setAttribute("aria-controls", story.id);
    story.querySelector(".story-copy > p").textContent = scene.intro;
    const card = story.querySelector(".story-tag");
    card.classList.add("momento");
    card.innerHTML = "<strong></strong><span><b></b><small></small></span>";
    const actions = document.createElement("div");
    actions.className = "momentos";
    actions.setAttribute("role", "group");
    actions.setAttribute("aria-label", translate("Momentos da conversa"));
    messages.id = "dialogo-" + id;
    messages.setAttribute("aria-live", "polite");
    messages.setAttribute("aria-atomic", "true");
    messages.before(actions);
    function show(i) {
      const [, time, title, scope] = scene.moments[i];
      card.querySelector("strong").textContent = time;
      card.querySelector("b").textContent = title;
      card.querySelector("small").textContent = scope;
      [...actions.children].forEach((button, n) => button.setAttribute("aria-pressed", String(i === n)));
      messages.replaceChildren(...bubbles.slice(i * 2, i * 2 + 2));
      if (card.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        card.animate([{ transform: "translateY(8px)", opacity: .55 }, { transform: "none", opacity: 1 }], { duration: 300 });
      }
    }
    scene.moments.forEach(([label], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.setAttribute("aria-controls", messages.id);
      button.addEventListener("click", () => show(i));
      actions.append(button);
    });
    show(0);
  }
})();