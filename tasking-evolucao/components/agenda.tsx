"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  LoaderCircle,
  Pencil,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export const scenes = [
  {
    name: "Meu dia",
    request:
      "Amanhã tenho reunião às 9h, dentista depois do almoço e inglês às 18h.",
    items: ["Reunião de equipe", "Consulta no dentista", "Aula de inglês"],
  },
  {
    name: "Família",
    request:
      "Amanhã, comprar frutas, buscar o Lucas na escola e levar a Ana à natação.",
    items: ["Comprar frutas", "Buscar Lucas na escola", "Natação da Ana"],
  },
  {
    name: "Trabalho",
    request:
      "Preciso revisar o projeto, enviar a proposta e conversar com a equipe.",
    items: ["Revisar projeto", "Enviar proposta", "Conversa com a equipe"],
  },
];
const slots = [
  "08:00",
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "15:30",
  "17:00",
  "18:00",
  "19:30",
];
const initial = () => ["09:00", "14:00", "18:00"];
export function Action({
  children,
  href,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const [offset, set] = useState({ x: 0, y: 0 });
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className="pill primary"
      animate={offset}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        set({
          x: (e.clientX - b.left - b.width / 2) * 0.06,
          y: (e.clientY - b.top - b.height / 2) * 0.12,
        });
      }}
      onPointerLeave={() => set({ x: 0, y: 0 })}
    >
      {children}
      <ArrowRight size={18} />
    </motion.a>
  );
}
export default function Agenda() {
  const [scene, setScene] = useState(0),
    [times, setTimes] = useState(initial),
    [edit, setEdit] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]),
    [saved, save] = useState(false),
    [pending, pick] = useState<number | null>(null);
  const [notice, tell] = useState(""),
    [draft, setDraft] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const current = scenes[scene];
  function reset(i: number) {
    setScene(i);
    setTimes(initial());
    setDone([]);
    setEdit(null);
    save(false);
    pick(null);
    tell("");
  }
  useEffect(() => {
    if (pending === null) return;
    const timer = setTimeout(() => {
      reset(pending);
      tell("Três horários sugeridos para amanhã.");
    }, 380);
    return () => clearTimeout(timer);
  }, [pending]);
  function change(i: number) {
    setEdit(i);
    setDraft(times[i]);
    tell("");
  }
  const rows = current.items
    .map((name, i) => ({ name, i, time: times[i] }))
    .sort((a, b) => a.time.localeCompare(b.time));
  return (
    <section className="hero" aria-labelledby="intro">
      <div className="wrap grid items-center gap-4 pt-7 pb-16 lg:grid-cols-[1fr_1.03fr] lg:gap-12 lg:pt-6 lg:pb-20">
        <div className="text-center lg:text-left">
          <div className="label justify-center lg:justify-start">
            <Sparkles size={19} /> Oi, eu sou o Tasking!
          </div>
          <h1 id="intro" className="mt-5">
            Um pedido.
            <br />
            <em>Três horários</em>
            <br />
            na sua agenda.
          </h1>
          <ol
            aria-label="Resumo de amanhã"
            className="mt-5 grid grid-cols-3 divide-x divide-blue-200 rounded-2xl border border-white bg-white/70 py-3 lg:hidden"
          >
            {rows.map(({ time, name, i }) => (
              <li key={i} className="px-1 text-xs font-medium text-muted">
                <time className="mb-1 block text-base font-bold text-action">
                  {time}
                </time>
                <span className={done.includes(i) ? "line-through" : ""}>
                  {name}
                </span>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-6 hidden max-w-md text-lg leading-relaxed text-muted lg:mx-0 lg:block">
            Me conte o que precisa fazer amanhã. Eu sugiro um horário para cada
            tarefa e você ajusta o que quiser.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 lg:mt-7 lg:gap-3 lg:justify-start">
            <Action
              href="#demo"
              onClick={() => board.current?.focus({ preventScroll: true })}
            >
              Testar agora
            </Action>
            <a className="pill soft" href="https://taskingai.app/">
              Começar grátis
            </a>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-muted lg:justify-start">
            {["10 conversas com IA por dia", "Tarefas ilimitadas"].map((s) => (
              <span key={s} className="flex items-center gap-1">
                <Check className="text-action" size={16} />
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-[530px]">
          <div
            className="relative mx-auto h-44 max-w-96 sm:h-52"
            aria-hidden="true"
          >
            <div className="orbit" />
            <div className="orbit rotate-[25deg]" />
            <span className="tile left-[10%] top-[36%] -rotate-12 text-action">
              <CalendarDays />
            </span>
            <span className="tile right-[9%] top-[25%] rotate-12 text-amber-500">
              <Bell fill="currentColor" />
            </span>
            <span className="tile right-[18%] bottom-3 text-emerald-500">
              <CheckCircle2 />
            </span>
            <motion.div
              key={saved ? "ok" : scene}
              initial={{ y: 6 }}
              animate={{ y: 0 }}
              className="relative mx-auto h-full w-[55%]"
            >
              <Image
                priority
                unoptimized
                fill
                className="object-contain"
                alt=""
                src={
                  "/tasking-" +
                  (saved ? "comemorando" : scene ? "agenda" : "acenando") +
                  ".webp"
                }
              />
            </motion.div>
          </div>
          <div
            id="demo"
            ref={board}
            tabIndex={-1}
            role="region"
            aria-label="Simulador de agenda"
            className="relative rounded-[28px] border border-white bg-white/95 p-4 shadow-lift backdrop-blur-md sm:p-6"
          >
            <div className="flex items-center justify-between">
              <strong className="flex items-center gap-2 text-sm">
                <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
                Tasking · Demonstração
              </strong>
              <button
                className="flex min-h-10 items-center gap-1 text-xs font-semibold text-muted hover:text-action"
                onClick={() => reset(0)}
              >
                <RotateCcw size={14} />
                Reiniciar
              </button>
            </div>
            <div
              className="my-2 flex gap-1 rounded-full bg-mist p-1"
              role="group"
              aria-label="Escolher exemplo"
            >
              {scenes.map(({ name }, i) => (
                <button
                  key={name}
                  aria-pressed={(pending ?? scene) === i}
                  onClick={() => {
                    if (i !== scene) pick(i);
                    else pick(null);
                  }}
                  className="min-h-10 flex-1 rounded-full text-sm font-semibold text-muted aria-pressed:bg-white aria-pressed:text-action aria-pressed:shadow-sm"
                >
                  {name}
                </button>
              ))}
            </div>
            <p className="my-3 min-h-12 rounded-2xl rounded-tr-sm bg-[#eaf2ff] px-4 py-3 text-sm leading-snug">
              {scenes[pending ?? scene].request}
            </p>
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="flex items-center gap-2">
                <CalendarDays size={17} className="text-action" />
                Amanhã
              </span>
              <span className="text-xs font-medium text-muted">
                {saved ? done.length + " de 3 concluídos" : "Prévia da agenda"}
              </span>
            </div>
            <div
              aria-busy={pending !== null}
              className="relative my-2 min-h-36"
            >
              <AnimatePresence>
                {pending !== null && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 flex items-center justify-center gap-2 bg-white/95 text-sm text-action"
                  >
                    <LoaderCircle className="animate-spin" />
                    Organizando o dia…
                  </motion.div>
                )}
              </AnimatePresence>
              {rows.map(({ name, i, time }) => (
                <motion.div
                  layout="position"
                  key={name}
                  className="border-b border-edge"
                >
                  <div className="flex min-h-12 items-center gap-2 text-sm">
                    <time className="font-bold text-action tabular-nums">
                      {time}
                    </time>
                    <span
                      className={
                        done.includes(i)
                          ? "flex-1 text-muted line-through"
                          : "flex-1 font-medium"
                      }
                    >
                      {name}
                    </span>
                    {saved && (
                      <button
                        className="grid size-10 place-items-center text-action"
                        aria-label={"Concluir " + name}
                        aria-pressed={done.includes(i)}
                        onClick={() => {
                          const next = done.includes(i)
                            ? done.filter((x) => x !== i)
                            : [...done, i];
                          setDone(next);
                          tell(
                            next.length === 3
                              ? "Dia completo! Você concluiu os três compromissos."
                              : next.length + " de 3 concluídos.",
                          );
                        }}
                      >
                        {done.includes(i) ? (
                          <CheckCircle2 />
                        ) : (
                          <Circle size={20} />
                        )}
                      </button>
                    )}
                    <button
                      className="grid size-10 place-items-center rounded-full text-muted hover:bg-mist"
                      aria-label={"Editar horário de " + name}
                      aria-expanded={edit === i}
                      onClick={() => (edit === i ? setEdit(null) : change(i))}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                  {edit === i && (
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
                      <Clock3 size={16} />
                      <select
                        autoFocus
                        aria-label={"Novo horário de " + name}
                        className="min-h-11 rounded-lg border border-edge px-2"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                      >
                        {slots.map((t) => (
                          <option
                            key={t}
                            disabled={times.includes(t) && t !== time}
                          >
                            {t}
                          </option>
                        ))}
                      </select>
                      <button
                        className="min-h-11 font-bold text-action"
                        onClick={() => {
                          setTimes(times.map((t, j) => (j === i ? draft : t)));
                          setEdit(null);
                          tell(name + " às " + draft + ".");
                        }}
                      >
                        Salvar
                      </button>
                      <button
                        className="min-h-11 text-muted"
                        onClick={() => setEdit(null)}
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
            {saved ? (
              <button className="pill soft w-full" onClick={() => reset(scene)}>
                Simular de novo
                <RotateCcw size={16} />
              </button>
            ) : (
              <button
                disabled={edit !== null || pending !== null}
                className="pill primary w-full disabled:opacity-50"
                onClick={() => {
                  save(true);
                  tell("Agenda confirmada na demo. Marque o que já fez.");
                }}
              >
                Confirmar horários
                <Check size={18} />
              </button>
            )}
            <p role="status" className="mt-3 text-center text-xs text-muted">
              {notice || "Simulação sem cadastro. Nenhum dado é enviado."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
