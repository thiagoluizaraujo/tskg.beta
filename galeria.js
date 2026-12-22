(() => {
  const section = document.querySelector("#agenda");
  if (!section || !window.HTMLDialogElement) return;
  const tabs = [...section.querySelectorAll("[data-mode]")];
  const frame = section.querySelector(".screens");
  const links = tabs.map((tab) =>
    section.querySelector("#view-" + tab.dataset.mode),
  );
  const dialog = document.createElement("dialog");
  dialog.className = "tk-gallery";
  dialog.setAttribute("aria-labelledby", "tk-gallery-title");
  dialog.innerHTML = `<header>
 <strong id="tk-gallery-title" aria-live="polite"></strong>
 <button aria-label="Visualização anterior">‹</button>
 <button aria-label="Próxima visualização">›</button>
 <button aria-label="Ampliar" aria-pressed="false">+</button>
 <button aria-label="Fechar" autofocus>×</button>
 </header>
 <div class="tk-pan" tabindex="0" role="region" aria-label="Imagem da agenda"><img alt=""></div>`;
  localizeContent(dialog);
  document.body.append(dialog);
  const photo = dialog.querySelector("img");
  const pan = photo.parentElement;
  const title = dialog.querySelector("strong");
  const [prev, next, zoom, close] = dialog.querySelectorAll("button");
  const current = () =>
    tabs.findIndex((tab) => tab.getAttribute("aria-pressed") === "true");
  function setZoom(big) {
    photo.classList.toggle("tk-big", big);
    zoom.textContent = big ? "−" : "+";
    zoom.setAttribute("aria-pressed", String(big));
    pan.scrollTo(0, 0);
  }
  function show(index) {
    const img = links[index].querySelector("img");
    photo.src = img.src;
    photo.alt = img.alt;
    title.textContent = language === "en" ? tabs[index].textContent + " calendar" : "Agenda " + tabs[index].textContent.toLowerCase();
    setZoom(false);
  }
  function change(delta, focus = false) {
    const i = (current() + tabs.length + delta) % tabs.length;
    tabs[i].click();
    if (dialog.open) show(i);
    else if (focus) tabs[i].focus();
  }
  function arrow(e) {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      (dialog.open && photo.classList.contains("tk-big"))
    )
      return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      change(e.key === "ArrowRight" ? 1 : -1, true);
    }
  }
  section.querySelector(".views").addEventListener("keydown", arrow);
  dialog.addEventListener("keydown", arrow);
  prev.onclick = () => change(-1);
  next.onclick = () => change(1);
  photo.onclick = zoom.onclick = () =>
    setZoom(!photo.classList.contains("tk-big"));
  close.onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => links[current()].focus({ preventScroll: true });
  links.forEach((link, i) => {
    tabs[i].setAttribute("aria-controls", link.id);
    link.setAttribute("aria-haspopup", "dialog");
    link.querySelector("span").textContent = translate("Ampliar agenda");
    link.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(i);
      dialog.showModal();
    });
  });
  let origin;
  frame.addEventListener(
    "touchstart",
    (e) => {
      origin = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  frame.addEventListener(
    "touchend",
    (e) => {
      if (!origin) return;
      const dx = e.changedTouches[0].clientX - origin.clientX;
      const dy = e.changedTouches[0].clientY - origin.clientY;
      origin = null;
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5))
        change(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
})();
