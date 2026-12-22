(() => {
  const el = (id) => document.getElementById(id),
    modal = el("sample"),
    mascot = document.querySelector(".helper"),
    motion = matchMedia("(prefers-reduced-motion: reduce)"),
    hero = document.querySelector(".hero"),
    scene = document.querySelector(".cosmos");
  let mins = 0;
  const lesson = document.querySelector(".dayrow:last-of-type .taskname"),
    alarm = document.createElement("small");
  lesson.append(alarm);
  const when = () => {
    if (language === "pt") return mins === 60 ? "17h" : "17h" + (60 - mins);
    const minutes = String(60 - mins).padStart(2, "0");
    return language === "en" ? "5:" + minutes + " pm" : "17:" + minutes;
  };
  function paint(state) {
    const set = state === "saved",
      choice = state === "choice";
    el("suggest").textContent = set
      ? translate("Pronto! Lembrete às ") + when() + translate(". Sua aula continua às 18h.")
      : choice
        ? translate("Quanto tempo antes da aula quer que eu te avise?")
        : translate("Sua aula de inglês é às 18h. Quer que eu te avise meia hora antes?");
    const options = set
      ? [translate("Ver na agenda"), translate("Desfazer")]
      : choice
        ? [translate("15 minutos"), translate("1 hora"), translate("Voltar")]
        : [translate("Sim, às 17h30"), translate("Outro horário")];
    const focus = el("responses").contains(document.activeElement);
    el("responses").replaceChildren(
      ...options.map((label, i) => {
        const btn = document.createElement("button");
        btn.textContent = label;
        btn.onclick = () => {
          if (set && !i) return modal.showModal();
          if (set || (choice && i === 2)) {
            mins = 0;
            paint("initial");
          } else if (!choice && i) paint("choice");
          else {
            mins = choice ? (i ? 60 : 15) : 30;
            paint("saved");
          }
        };
        return btn;
      }),
    );
    if (focus) el("responses").firstChild.focus({ preventScroll: true });
    alarm.textContent = mins ? translate("Lembrete às ") + when() : "";
    mascot.src =
      "assets/tasking-" +
      (set ? "comemorando" : choice ? "ideia" : "acenando") +
      ".webp";
    if (!motion.matches)
      mascot.animate(
        [{ scale: ".95", rotate: "-3deg" }, { scale: "1.03" }, { scale: "1" }],
        { duration: 430 },
      );
  }
  paint("initial");
  el("inspectDay").onclick = () => modal.showModal();
  el("closeSample").onclick = () => modal.close();
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  el("refreshDay").addEventListener("click", () => {
    mins = 0;
    paint("initial");
  });
  hero.addEventListener("pointermove", (e) => {
    if (motion.matches || e.pointerType !== "mouse") return;
    const r = hero.getBoundingClientRect();
    scene.style.setProperty(
      "--x",
      ((e.clientX - r.left) / r.width - 0.5) * 22 + "px",
    );
    scene.style.setProperty(
      "--y",
      ((e.clientY - r.top) / r.height - 0.5) * 16 + "px",
    );
  });
  hero.addEventListener("pointerleave", () => {
    scene.style.removeProperty("--x");
    scene.style.removeProperty("--y");
  });
  const options = [...document.querySelectorAll("button[data-scene]")];
  const example = document.querySelector(".example");
  let touch;
  example.addEventListener("touchstart", (event) => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  example.addEventListener("touchend", (event) => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) < Math.max(55, 1.6 * Math.abs(dy))) return;
    const index = options.findIndex(btn => btn.getAttribute("aria-pressed") === "true");
    options[(index + (dx < 0 ? 1 : -1) + options.length) % options.length].click();
  }, { passive: true });
  document.querySelectorAll("[data-scene],#reset").forEach((b) =>
    b.addEventListener("click", () => {
      for (const id of ["phrase", "reply", "tasks"]) {
        el(id).getAnimations().forEach(animation => animation.cancel());
      }
      if (motion.matches) return;
      el("phrase").animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {duration: 200});
      el("reply").animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
        { duration: 450, easing: "steps(30)", delay: 140, fill: "backwards" });
      el("tasks").animate([{transform:"translateY(8px)"}, {transform:"none"}], {duration: 250, delay: 450});
    }),
  );
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (!motion.matches)
        target.animate(
          [
            { transform: "translateY(24px)" },
            { transform: "none" },
          ],
          { duration: 570, easing: "ease-out" },
        );
    }),
  );
  document
    .querySelectorAll(
      "#recursos article,#demo .split>div,#planos h2,#duvidas h2,#contato h2",
    )
    .forEach((e) => observer.observe(e));
})();
