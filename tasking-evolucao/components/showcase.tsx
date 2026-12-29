"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Mic,
  RotateCcw,
  Store,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import content from "./content.json";
const { jobs, stories } = content;

export function Options({
  label,
  items,
  active,
  choose,
}: {
  label: string;
  items: string[];
  active: number;
  choose: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="my-6 flex flex-wrap gap-2">
      {items.map((name, i) => (
        <button
          key={name}
          aria-pressed={i === active}
          onClick={() => choose(i)}
          className="pill soft px-4 aria-pressed:border-action aria-pressed:bg-action aria-pressed:text-white"
        >
          {name}
        </button>
      ))}
    </div>
  );
}
const features = [
  {
    icon: Mic,
    name: "Fale do seu jeito",
    phrase: "Dentista amanhã às três.",
    result: "Consulta no dentista · Amanhã às 15h",
    action: "Criar tarefa",
    done: "Consulta marcada para amanhã às 15h.",
  },
  {
    icon: CalendarDays,
    name: "Planeje seu dia",
    phrase: "Encaixe 30 minutos de leitura antes da reunião das 9h.",
    result: "Horário livre · 8h15 às 8h45",
    action: "Aceitar horário",
    done: "Leitura agendada. Sobram 15 minutos até a reunião.",
  },
  {
    icon: Bell,
    name: "Lembre na hora certa",
    phrase: "Toda terça tenho inglês às 18h. Me avise meia hora antes.",
    result: "Aviso semanal · Terça às 17h30",
    action: "Ativar aviso",
    done: "Lembrete programado para toda terça às 17h30.",
  },
];
function Features() {
  const [chosen, select] = useState<number | null>(null);
  return (
    <section id="recursos" className="wrap space-section">
      <p className="label">
        <Bell size={18} /> Recursos
      </p>
      <h2 className="mt-4">
        Do lembrete ao <em>plano de ação.</em>
      </h2>
      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {features.map(
          ({ icon: Icon, name, phrase, result, action, done }, i) => (
            <motion.article
              key={name}
              whileHover={{ y: -4 }}
              className="panel flex flex-col gap-5 shadow-lift"
            >
              <Icon className="text-action" size={29} />
              <h3>{name}</h3>
              <p className="grow text-muted">“{phrase}”</p>
              <div
                aria-live="polite"
                className="rounded-2xl bg-mist p-4 text-sm font-semibold text-action"
              >
                {chosen === i ? done : result}
              </div>
              <button
                className="pill soft"
                onClick={() => select(chosen === i ? null : i)}
              >
                {chosen === i ? (
                  <>
                    <RotateCcw size={16} />
                    Reiniciar exemplo
                  </>
                ) : (
                  <>
                    {action}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </motion.article>
          ),
        )}
      </div>
      <p className="mt-5 text-sm text-muted">
        Exemplos interativos. Nenhum aviso ou compromisso real será criado.
      </p>
    </section>
  );
}
const views = [
  [
    "Diária",
    "diaria",
    420,
    "Veja o próximo compromisso e marque o que já fez.",
  ],
  [
    "Semanal",
    "semanal",
    646,
    "Compare os dias da semana e encontre horários livres.",
  ],
  [
    "Mensal",
    "mensal",
    772,
    "Veja como os compromissos se distribuem pelo mês.",
  ],
] as const;
function Gallery() {
  const [view, set] = useState(0),
    [zoom, scale] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, file, height, caption] = views[view];
  function change(n: number) {
    set((n + 3) % 3);
    scale(false);
  }
  const picture = (
    <Image
      unoptimized
      width={1148}
      height={height}
      src={"/" + file + ".png"}
      alt={"Agenda " + name.toLowerCase() + " do aplicativo Tasking"}
      className="w-full rounded-xl"
    />
  );
  return (
    <section id="agenda" className="bg-mist">
      <div className="wrap space-section">
        <p className="label">
          <CalendarDays size={19} /> Conheça a agenda
        </p>
        <h2 className="mt-4">
          Um dia de cada vez. <em>Ou o mês inteiro.</em>
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Options
            label="Período da agenda"
            items={views.map((v) => v[0])}
            active={view}
            choose={change}
          />
          <button
            className="pill soft mb-4 sm:mb-0"
            onClick={() => {
              scale(false);
              dialog.current?.showModal();
            }}
          >
            <Expand size={16} />
            Ampliar imagem
          </button>
        </div>
        <motion.figure
          key={file}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          className="rounded-3xl border border-edge bg-white p-2 shadow-lift sm:p-4"
        >
          {picture}
          <figcaption
            className="p-3 text-center text-sm text-muted"
            aria-live="polite"
          >
            {caption}
          </figcaption>
        </motion.figure>
        <dialog
          ref={dialog}
          aria-label="Agenda ampliada"
          className="m-auto w-[96vw] max-w-6xl rounded-2xl p-3 text-ink backdrop:bg-night/80"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") change(view - 1);
            if (e.key === "ArrowRight") change(view + 1);
          }}
        >
          <div className="mb-2 flex items-center justify-between">
            <strong>{name}</strong>
            <div className="flex">
              <button
                className="tool"
                aria-label="Anterior"
                onClick={() => change(view - 1)}
              >
                <ChevronLeft />
              </button>
              <button
                className="tool"
                aria-label="Próxima"
                onClick={() => change(view + 1)}
              >
                <ChevronRight />
              </button>
              <button
                className="tool"
                aria-label={zoom ? "Reduzir" : "Ampliar"}
                onClick={() => scale(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
              <button
                className="tool"
                aria-label="Fechar"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
          </div>
          <div tabIndex={0} className="max-h-[72vh] overflow-auto">
            <div className={zoom ? "w-[1550px]" : ""}>{picture}</div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
function Professional({ plans }: { plans: () => void }) {
  const [job, setJob] = useState(0),
    [step, next] = useState(0),
    [time, book] = useState("");
  const current = jobs[job],
    [line, slot, state, ...actions] = current.steps[step];
  function reset(i: number) {
    setJob(i);
    next(0);
    book("");
  }
  return (
    <section id="profissional" className="wrap space-section">
      <p className="label">
        <Store size={19} /> Tasking Profissional
      </p>
      <h2 className="mt-4 max-w-3xl">
        Seu trabalho também merece <em>um assistente.</em>
      </h2>
      <Options
        label="Profissão"
        items={["Barbearia", "Aulas particulares", "Banho e tosa"]}
        active={job}
        choose={reset}
      />
      <div className="grid overflow-hidden rounded-[30px] bg-night text-white shadow-lift lg:grid-cols-2">
        <div className="relative min-h-64 sm:min-h-80">
          <Image
            fill
            unoptimized
            className="object-cover"
            src={"/pro-" + ["barbearia", "aulas", "pet"][job] + ".webp"}
            alt={current.alt}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-7 pt-16 font-semibold">
            {current.name}
          </div>
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-10">
          <div className="flex items-center justify-between text-sm text-blue-100">
            <span>
              Simulação · {step + 1} de {current.steps.length}
            </span>
            <button
              className="flex min-h-11 items-center gap-2"
              onClick={() => reset(job)}
            >
              <RotateCcw size={15} />
              Reiniciar
            </button>
          </div>
          <h3 className="text-3xl">{current.title}</h3>
          <motion.div
            aria-live="polite"
            key={job + "-" + step}
            initial={{ y: 6 }}
            animate={{ y: 0 }}
            className="grow"
          >
            <p className="min-h-20 text-blue-100">{line}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 p-4">
              <strong className="text-cyan-200">{slot || time}</strong>
              {state}
            </div>
          </motion.div>
          <div className="flex flex-wrap gap-2">
            {actions.length ? (
              actions.map((action) => (
                <button
                  className="pill bg-white text-night hover:bg-blue-100"
                  key={action}
                  onClick={() => {
                    if (action.includes(":")) book(action);
                    next(step + 1);
                  }}
                >
                  {action}
                  <ArrowRight size={16} />
                </button>
              ))
            ) : (
              <span className="flex min-h-12 items-center gap-2 text-cyan-200">
                <Check />
                Simulação concluída
              </span>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        Cenas ilustrativas geradas por IA. A simulação não envia mensagens nem
        faz reservas reais.
      </p>
      <div className="my-9 grid gap-7 md:grid-cols-2">
        <div>
          <h3>Do primeiro contato ao retorno</h3>
          <p className="mt-3 text-muted">
            Cadastre clientes e serviços, acompanhe os resultados do mês e
            gerencie pacotes de sessões e benefícios de fidelidade.
          </p>
        </div>
        <div>
          <h3>Uma agenda para cada profissional</h3>
          <p className="mt-3 text-muted">
            A recepção organiza os horários, cada profissional vê a própria
            agenda e o responsável acompanha as comissões.
          </p>
        </div>
      </div>
      <a href="#planos" onClick={plans} className="pill primary">
        Conhecer planos profissionais
        <ArrowRight size={17} />
      </a>
    </section>
  );
}
function Shared() {
  const [idx, set] = useState(0),
    [all, show] = useState(false);
  const story = stories[idx];
  return (
    <section className="bg-mist" id="compartilhar">
      <div className="wrap space-section">
        <p className="label">
          <Heart size={18} /> Agenda compartilhada · Em breve no Premium
        </p>
        <h2 className="mt-4">
          Uma agenda para <em>cuidar juntos.</em>
        </h2>
        <Options
          label="História"
          items={["Rotina do Lucas", "Dia do seu Antônio"]}
          active={idx}
          choose={(i) => {
            set(i);
            show(false);
          }}
        />
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Image
              src={
                idx
                  ? "/historia-antonio-1280.webp"
                  : "/historia-lucas-1280.webp"
              }
              unoptimized
              alt=""
              width={1280}
              height={780}
              className="aspect-[16/10] w-full rounded-3xl object-cover"
            />
            <h3 className="mt-6">{story.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{story.intro}</p>
          </div>
          <div className="panel shadow-lift">
            <p className="label">
              <Image
                src="/tasking-rosto.webp"
                width={40}
                height={40}
                alt=""
                unoptimized
              />
              Conversa ilustrativa
            </p>
            <div aria-live="polite">
              {story.lines.slice(0, all ? 4 : 2).map(([who, line], i) => (
                <motion.div
                  key={line}
                  initial={{ y: 6 }}
                  animate={{ y: 0 }}
                  className={
                    "mt-4 max-w-[93%] rounded-2xl p-4 text-sm leading-relaxed " +
                    (i % 2
                      ? "rounded-bl-sm bg-mist"
                      : "ml-auto rounded-br-sm bg-action text-white")
                  }
                >
                  <strong className="mb-1 block text-xs">{who}</strong>
                  {line.replace(" .", ".")}
                </motion.div>
              ))}
            </div>
            <button
              className="pill soft mt-5"
              aria-expanded={all}
              onClick={() => show(!all)}
            >
              {all ? "Voltar ao início" : "Continuar conversa"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
        <aside className="mt-8 border-l-4 border-brand pl-5">
          <h3>Você escolhe quem pode ver ou editar.</h3>
          <p className="mt-2 max-w-4xl text-muted">
            Só quem compartilha precisa do Premium. Convidados podem participar
            com o Free. Para compartilhar dados de saúde, o titular precisa
            autorizar. Se retirar a autorização, os convidados perdem o acesso e
            as tarefas ficam salvas.
          </p>
        </aside>
      </div>
    </section>
  );
}
export default function Showcase({ plans }: { plans: () => void }) {
  return (
    <>
      <Features />
      <Gallery />
      <Professional plans={plans} />
      <Shared />
    </>
  );
}
