(() => {
  const $ = (id) => document.getElementById("pro-" + id);
  const t = (pt, en, es) =>
    language === "en" ? en : language === "es" ? es : pt;
  const jobs = {
    barbearia: {
      name: t("Rafael · Barbeiro", "Rafael · Barber", "Rafael · Barbero"),
      alt: t(
        "Rafael consulta o celular na barbearia",
        "Rafael checks his phone in the barbershop",
        "Rafael consulta el móvil en la barbería",
      ),
      title: t(
        "Um cliente cancelou. E agora?",
        "A client cancelled. What’s next?",
        "Un cliente canceló. ¿Y ahora?",
      ),
      steps: [
        [
          t(
            "Rafael, abriu uma vaga amanhã às 15h. O Bruno está na lista de espera. Quer oferecer o horário?",
            "Rafael, tomorrow at 3 pm just opened up. Bruno is on the waiting list. Offer him the slot?",
            "Rafael, se liberó mañana a las 15:00. Bruno está en lista de espera. ¿Le ofrecemos el horario?",
          ),
          "15:00 – 15:30",
          t(
            "Corte · Horário livre",
            "Haircut · Available",
            "Corte · Disponible",
          ),
          t("Oferecer ao Bruno", "Offer to Bruno", "Ofrecer a Bruno"),
        ],
        [
          t(
            "Na simulação, o convite foi enviado. Bruno tem 15 minutos para responder.",
            "In this demo, the invitation was sent. Bruno has 15 minutes to reply.",
            "En la simulación, se envió la invitación. Bruno tiene 15 minutos para responder.",
          ),
          "15:00 – 15:30",
          t("Aguardando resposta", "Awaiting reply", "Esperando respuesta"),
          t(
            "Ver resposta do Bruno",
            "See Bruno’s reply",
            "Ver respuesta de Bruno",
          ),
        ],
        [
          t(
            "Bruno aceitou! O corte entrou na agenda de amanhã.",
            "Bruno accepted! The haircut is on tomorrow’s calendar.",
            "¡Bruno aceptó! El corte está en la agenda de mañana.",
          ),
          "15:00 – 15:30",
          t(
            "Bruno · Corte confirmado",
            "Bruno · Haircut confirmed",
            "Bruno · Corte confirmado",
          ),
        ],
      ],
    },
    aulas: {
      name: t("Mariana · Professora", "Mariana · Tutor", "Mariana · Profesora"),
      alt: t(
        "Mariana usa o celular ao preparar uma aula",
        "Mariana uses her phone while preparing a lesson",
        "Mariana usa el móvil mientras prepara una clase",
      ),
      title: t(
        "Cabe mais uma aula na quinta?",
        "Time for one more lesson on Thursday?",
        "¿Hay tiempo para otra clase el jueves?",
      ),
      steps: [
        [
          t(
            "Mariana, encontrei dois horários de uma hora na quinta. Qual você prefere para a aula da Beatriz?",
            "Mariana, you have two one-hour slots on Thursday. Which works for Beatriz’s lesson?",
            "Mariana, tienes dos horarios de una hora el jueves. ¿Cuál prefieres para la clase de Beatriz?",
          ),
          "14:00 · 17:00",
          t(
            "Quinta · Horários livres",
            "Thursday · Available slots",
            "Jueves · Horarios libres",
          ),
          "14:00",
          "17:00",
        ],
        [
          t(
            "Anotei a aula da Beatriz na quinta. O outro horário continua livre.",
            "I added Beatriz’s lesson on Thursday. The other slot is still open.",
            "Anoté la clase de Beatriz para el jueves. El otro horario sigue libre.",
          ),
          "",
          t(
            "Beatriz · Aula individual",
            "Beatriz · Private lesson",
            "Beatriz · Clase individual",
          ),
        ],
      ],
    },
    pet: {
      name: t(
        "Camila · Banho e tosa",
        "Camila · Pet groomer",
        "Camila · Peluquería canina",
      ),
      alt: t(
        "Camila consulta o celular ao lado de um cachorro após o banho",
        "Camila checks her phone beside a freshly washed dog",
        "Camila consulta el móvil junto a un perro recién bañado",
      ),
      title: t(
        "Já está na hora de voltar?",
        "Time for another visit?",
        "¿Ya toca volver?",
      ),
      steps: [
        [
          t(
            "Camila, já faz 15 dias desde o último banho do Thor. Quer convidar a Ana para marcar o próximo?",
            "Camila, it’s been 15 days since Thor’s last bath. Invite Ana to book the next one?",
            "Camila, hace 15 días que Thor tomó su último baño. ¿Invitamos a Ana a reservar el próximo?",
          ),
          "Thor",
          t(
            "Retorno sugerido",
            "Suggested follow-up",
            "Próxima visita sugerida",
          ),
          t("Ver mensagem", "Preview message", "Ver mensaje"),
        ],
        [
          t(
            "“Oi, Ana! Já está na hora do próximo banho do Thor. Quer escolher um horário?”",
            "“Hi Ana! It’s time for Thor’s next bath. Want to pick a time?”",
            "«¡Hola, Ana! Ya toca el próximo baño de Thor. ¿Quieres elegir un horario?»",
          ),
          "Ana",
          t(
            "Prévia do convite",
            "Invitation preview",
            "Vista previa de la invitación",
          ),
          t(
            "Simular envio e abrir reserva",
            "Simulate sending and open booking",
            "Simular envío y abrir reserva",
          ),
        ],
        [
          t(
            "Agora você é a Ana. Escolha um horário na página de reservas do pet shop.",
            "Now you’re Ana. Pick a time on the grooming salon’s booking page.",
            "Ahora eres Ana. Elige un horario en la página de reservas.",
          ),
          t("Banho · 60 min", "Bath · 60 min", "Baño · 60 min"),
          t(
            "Amanhã · Escolha um horário",
            "Tomorrow · Choose a time",
            "Mañana · Elige un horario",
          ),
          "09:00",
          "13:00",
        ],
        [
          t(
            "Na página real, Ana confirma o e-mail com um código antes de concluir a reserva.",
            "On the real page, Ana verifies her email with a code before booking.",
            "En la página real, Ana verifica su correo con un código antes de reservar.",
          ),
          "",
          t(
            "Banho do Thor · Reserva temporária",
            "Thor’s bath · Temporary hold",
            "Baño de Thor · Reserva temporal",
          ),
          t(
            "Simular confirmação",
            "Simulate confirmation",
            "Simular confirmación",
          ),
        ],
        [
          t(
            "Tudo certo! O banho do Thor entrou na agenda da Camila.",
            "All set! Thor’s bath is on Camila’s calendar.",
            "¡Listo! El baño de Thor está en la agenda de Camila.",
          ),
          "",
          t(
            "Thor · Banho confirmado",
            "Thor · Bath confirmed",
            "Thor · Baño confirmado",
          ),
        ],
      ],
    },
  };
  let key = "barbearia",
    time = "";
  const tabs = document.querySelectorAll("[data-job]");
  function display(i = 0, focus = false) {
    const job = jobs[key],
      [speech, hour, label, ...choices] = job.steps[i];
    const end = i === job.steps.length - 1;
    $("speech").textContent = speech;
    const title = document.createElement("strong"),
      detail = document.createElement("span");
    title.textContent = hour || time;
    detail.textContent = label;
    $("slot").replaceChildren(title, detail);
    $("slot").classList.toggle("confirmed", end);
    const booking = key === "pet" && i >= 2;
    $("slot").closest(".pro-stage").classList.toggle("pro-booking", booking);
    if (booking) {
      const brand = document.createElement("b");
      brand.textContent = t(
        "Pet da Camila · Reservas",
        "Camila’s Pet Care · Bookings",
        "Mascotas de Camila · Reservas",
      );
      $("slot").prepend(brand);
    }
    if (end)
      choices.push(t("Experimentar novamente", "Try again", "Probar de nuevo"));
    $("actions").replaceChildren(
      ...choices.map((text) => {
        const button = document.createElement("button");
        button.textContent = text;
        button.onclick = () => {
          if (choices.length === 2)
            time =
              text +
              " – " +
              String(parseInt(text, 10) + 1).padStart(2, "0") +
              ":00";
          display(end ? 0 : i + 1, true);
        };
        return button;
      }),
    );
    if (focus) $("actions").firstChild.focus({ preventScroll: true });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      $("live").animate(
        [{ transform: "translateY(6px)" }, { transform: "none" }],
        { duration: 230 },
      );
  }
  function select(tab) {
    key = tab.dataset.job;
    tabs.forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
    $("name").textContent = jobs[key].name;
    $("title").textContent = jobs[key].title;
    $("photo").alt = jobs[key].alt;
    $("photo").src = "assets/pro-" + key + ".webp";
    $("lead").dataset.segment = tab.textContent;
    display();
  }
  tabs.forEach((b) => (b.onclick = () => select(b)));
  $("reset").onclick = () => display();
  select(tabs[0]);
})();
