"use client";
import Showcase from "./showcase";
import { Commercial } from "./commercial";
import * as Tabs from "@radix-ui/react-tabs";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  MotionConfig,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  CalendarCheck,
  MessagesSquare,
  SlidersHorizontal,
  Pause,
  Play,
} from "lucide-react";
import Agenda, { scenes, Action } from "./agenda";

const steps = [
  [
    "Conte",
    "Escreva do seu jeito. Um pedido pode incluir vários compromissos.",
  ],
  [
    "Ajuste",
    "O dentista passou das 14h para as 15h30? Ajuste só esse horário.",
  ],
  ["Confirme", "Confira o dia inteiro e marque as tarefas conforme terminar."],
];
function Schedule({ step = 0 }: { step?: number }) {
  return (
    <ul className="grid gap-2">
      {scenes[0].items.map((item, i) => (
        <li
          key={item}
          className="flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm text-ink shadow-sm"
        >
          <span className="font-bold text-action">
            {["09:00", step ? "15:30" : "14:00", "18:00"][i]}
          </span>
          {item}
          {step === 2 && (
            <Check className="ml-auto text-emerald-700" size={18} />
          )}
        </li>
      ))}
    </ul>
  );
}
function Counter() {
  const el = useRef<HTMLSpanElement>(null),
    seen = useInView(el, { once: true }),
    reduce = useReducedMotion();
  const [n, set] = useState(3);
  useEffect(() => {
    if (!seen || reduce) return;
    const a = animate(0, 3, {
      duration: 0.85,
      onUpdate: (v) => set(Math.round(v)),
    });
    return () => a.stop();
  }, [seen, reduce]);
  return <span ref={el}>{n}</span>;
}
function Results() {
  const [pos, set] = useState(42);
  return (
    <section id="resultados" className="wrap py-20 lg:py-28">
      <p className="label">
        <CalendarCheck size={20} /> Resultado da simulação
      </p>
      <h2 className="my-5">Do pedido ao dia organizado.</h2>
      <motion.div
        initial={false}
        whileInView={{ y: [10, 0] }}
        viewport={{ once: true }}
        className="mt-9 grid gap-4 lg:grid-cols-5"
      >
        <article className="panel bg-mist lg:col-span-3 lg:row-span-2">
          <h3>Antes e depois</h3>
          <p className="mt-2 text-muted">
            Arraste para comparar o pedido com a agenda.
          </p>
          <div className="relative mt-6 h-64 focus-within:ring-4 focus-within:ring-action overflow-hidden rounded-2xl border border-edge bg-[#e1edff]">
            <div className="absolute inset-0 p-4 sm:p-7">
              <strong className="mb-4 block text-sm text-action">Depois</strong>
              <Schedule />
            </div>
            <div
              style={{ clipPath: "inset(0 " + (100 - pos) + "% 0 0)" }}
              className="absolute inset-0 bg-night p-5 text-white sm:p-7"
            >
              <strong className="text-sm text-blue-200">Antes</strong>
              <p className="mt-6 max-w-sm text-xl font-medium leading-snug">
                {scenes[0].request}
              </p>
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand"
              style={{ left: pos + "%" }}
            >
              <span className="absolute top-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-action text-white shadow-lg">
                ↔
              </span>
            </div>
            <input
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label="Comparar pedido e agenda"
              aria-valuetext={pos + "% do pedido visível"}
              type="range"
              value={pos}
              onChange={(e) => set(+e.target.value)}
            />
          </div>
          <div className="flex justify-between text-sm font-bold text-action">
            <button className="min-h-11" onClick={() => set(100)}>
              Ver pedido
            </button>
            <button className="min-h-11" onClick={() => set(0)}>
              Ver agenda
            </button>
          </div>
        </article>
        <article className="panel bg-night text-white lg:col-span-2">
          <div className="flex items-center gap-4 text-5xl font-bold">
            1 <ArrowRight className="text-cyan-300" /> <Counter />
          </div>
          <h3 className="mt-4">Um pedido, três compromissos</h3>
          <p className="mt-2 text-blue-100">
            Reunião, dentista e inglês no exemplo “Meu dia”.
          </p>
        </article>
        <article className="panel lg:col-span-2">
          <h3>Manhã, tarde e noite</h3>
          <p className="mt-2 text-muted">
            Veja onde cada compromisso se encaixa.
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {["09:00", "14:00", "18:00"].map((t, i) => (
              <div key={t} className="text-sm font-semibold">
                {t}
                <div className="mt-2 overflow-hidden rounded-full bg-mist">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.13 }}
                    className="h-3 origin-left rounded-full bg-brand"
                    style={{ width: ([9, 14, 18][i] / 24) * 100 + "%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </motion.div>
    </section>
  );
}
function Journey() {
  const [value, set] = useState("0");
  return (
    <section id="como" className="bg-mist py-20">
      <div className="wrap">
        <h2>Como funciona?</h2>
        <Tabs.Root
          orientation="vertical"
          value={value}
          onValueChange={set}
          className="mt-9 grid items-center gap-6 md:grid-cols-2"
        >
          <Tabs.List aria-label="Etapas" className="grid gap-2">
            {steps.map(([title, desc], i) => (
              <Tabs.Trigger
                key={title}
                value={String(i)}
                className="flex items-start gap-4 rounded-2xl border border-transparent p-4 text-left data-[state=active]:border-edge data-[state=active]:bg-white data-[state=active]:shadow-lift"
              >
                <span className="mt-1 text-action">
                  {
                    [
                      <MessagesSquare key="1" />,
                      <SlidersHorizontal key="2" />,
                      <CalendarCheck key="3" />,
                    ][i]
                  }
                </span>
                <span>
                  <strong className="block text-lg">{title}</strong>
                  <span className="text-muted">{desc}</span>
                </span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {steps.map(([title], i) => (
            <Tabs.Content key={title} value={String(i)}>
              <motion.div
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                className="panel flex min-h-72 flex-col justify-center bg-night text-white"
              >
                <strong className="mb-5 text-sm text-blue-200">
                  {["Seu pedido", "Novo horário", "Agenda confirmada"][i]}
                </strong>
                {i === 0 ? (
                  <p className="text-2xl">{scenes[0].request}</p>
                ) : (
                  <Schedule step={i} />
                )}
              </motion.div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
type Story = { client: string; logo: string; quote: string; source: string };
const approved: Story[] = [];
function Trust() {
  const [pause, set] = useState(false);
  return (
    <section className="wrap py-20 text-center">
      <h2>Experimente sem cadastro.</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        A demonstração usa exemplos fictícios. As alterações ficam nesta página
        e desaparecem ao recarregar.
      </p>
      {approved.length > 0 && (
        <div className="mt-8 overflow-hidden">
          <button className="pill soft" onClick={() => set(!pause)}>
            {pause ? <Play /> : <Pause />}
            {pause ? "Continuar" : "Pausar"}
          </button>
          <div
            className="strip motion-reduce:hidden"
            aria-hidden
            style={{ animationPlayState: pause ? "paused" : undefined }}
          >
            {[...approved, ...approved].map((s, i) => (
              <img
                key={i}
                src={s.logo}
                alt=""
                width="144"
                height="64"
                className="mx-6 object-contain"
              />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {approved.map((s) => (
              <figure className="panel" key={s.client}>
                <blockquote>{s.quote}</blockquote>
                <figcaption>
                  <a className="underline" href={s.source}>
                    {s.client}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export default function Experience() {
  const [group, change] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <Agenda />
      <Results />
      <Journey />
      <Showcase plans={() => change(1)} />
      <Commercial group={group} change={change} />
      <Trust />
      <section className="bg-night py-20 text-center text-white">
        <div className="wrap">
          <h2>Vamos organizar seu dia juntos?</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Action href="https://taskingai.app/">Começar grátis</Action>
            <a
              className="pill border border-white/40 hover:bg-white/10"
              href="#demo"
            >
              Testar agora
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
