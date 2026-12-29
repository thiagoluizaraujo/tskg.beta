"use client";
import { useState, useEffect } from "react";
import {
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Search,
  Wallet,
} from "lucide-react";
import { Options } from "./showcase";
import content from "./content.json";
const { faq } = content;
const plans = [
  [
    [
      "Free",
      "0",
      "Para organizar o dia a dia.",
      "Tarefas, lembretes e calendário sem limite",
      "10 conversas com IA por dia",
      "Voz do navegador",
      "Criação de tarefas offline",
    ],
    [
      "Plus",
      "14,55",
      "Nos 3 primeiros meses. Depois, R$ 19,69/mês.",
      "Tudo do Free",
      "Conversas com IA sob política de uso justo",
      "Voz neural e 30 minutos mensais de entrada de voz na nuvem",
      "Sugestões para o dia",
      "Google Agenda, Outlook e importação de agendas",
    ],
    [
      "Premium",
      "21,55",
      "Preço previsto para os 3 primeiros meses. Depois, R$ 25,00/mês.",
      "Tudo do Plus",
      "Até 10 agendas compartilhadas",
      "Até 10 pessoas por agenda",
      "Permissões de leitura e edição",
      "Convidados sem custo adicional",
    ],
  ],
  [
    [
      "Free",
      "0",
      "Para começar a atender com o Tasking.",
      "Um profissional",
      "Até 30 atendimentos por mês",
      "Cadastro de clientes e serviços",
      "Uma sugestão por semana para o negócio",
    ],
    [
      "Solo",
      "49,90",
      "Para quem trabalha por conta própria.",
      "Um profissional e atendimentos ilimitados",
      "Até 300 avisos por mês",
      "Fidelidade e pacotes de sessões",
    ],
    [
      "Equipe",
      "99,90",
      "Para negócios com vários profissionais.",
      "Três profissionais e atendimentos ilimitados",
      "R$ 19,90 por profissional adicional ao mês",
      "Até 900 avisos por mês na configuração inicial",
      "Agendas por profissional e relatórios de comissões",
    ],
  ],
];
const email = "comercial@taskingai.com.br";
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
function Questions() {
  const [search, filter] = useState("");
  const found = faq.filter((row) =>
    normalize(row.join(" ")).includes(normalize(search.trim())),
  );
  return (
    <section id="duvidas" className="bg-mist">
      <div className="wrap space-section grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <p className="label">
            <MessageCircle size={18} /> Dúvidas frequentes
          </p>
          <h2 className="my-5">Antes de começar</h2>
          <label className="flex max-w-md items-center gap-3 rounded-full border border-edge bg-white px-4 focus-within:ring-2 focus-within:ring-action">
            <Search size={18} />
            <input
              className="min-h-12 w-full focus-visible:outline-none"
              type="search"
              aria-label="Buscar nas dúvidas"
              placeholder="Buscar por voz, planos, agenda…"
              value={search}
              onChange={(e) => filter(e.target.value)}
            />
          </label>
          <p className="mt-3 text-sm text-muted" role="status">
            {found.length} de {faq.length} perguntas
          </p>
        </div>
        <div className="divide-y divide-edge">
          {found.map(([q, a]) => (
            <details name="faq" key={q} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-3 py-5 font-semibold">
                {q}
                <ChevronDown
                  className="shrink-0 text-action transition-transform group-open:rotate-180"
                  size={19}
                />
              </summary>
              <p className="pb-6 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
          {!found.length && (
            <div>
              <p>
                Nenhuma pergunta encontrada. Tente outro termo ou{" "}
                <a className="text-action underline" href="#contato">
                  fale com o comercial
                </a>
                .
              </p>
              <button className="pill soft mt-4" onClick={() => filter("")}>
                Limpar busca
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
function Contact({
  subject,
  set,
}: {
  subject: string;
  set: (v: string) => void;
}) {
  const [opt, ask] = useState(false),
    [draft, prepare] = useState("");
  useEffect(() => {
    prepare("");
    ask(false);
  }, [subject]);
  return (
    <section
      id="contato"
      className="wrap space-section grid items-center gap-9 lg:grid-cols-2"
    >
      <div>
        <p className="label">
          <Mail size={19} />
          Contato comercial
        </p>
        <h2 className="my-5">
          Vamos falar sobre <em>a sua equipe?</em>
        </h2>
        <p className="mb-4 max-w-md text-muted">
          Conte como vocês organizam o trabalho e o que gostariam de melhorar
          com o Tasking.
        </p>
        <a
          className="font-semibold text-action underline"
          href={"mailto:" + email}
        >
          {email}
        </a>
      </div>
      <form
        className="panel grid gap-4 bg-mist text-sm font-semibold"
        onChange={() => prepare("")}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const body = [
            "Olá! Gostaria de saber mais sobre " + subject + ".",
            data.get("message"),
            data.get("name"),
            data.get("email"),
            opt
              ? "Autorizo contato via WhatsApp sobre este plano. " +
                data.get("phone")
              : "",
          ]
            .filter(Boolean)
            .join("\n");
          prepare(
            "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent("Tasking — " + subject) +
              "&body=" +
              encodeURIComponent(body),
          );
        }}
      >
        <label>
          Assunto
          <select
            value={subject}
            onChange={(e) => {
              set(e.target.value);
              ask(false);
            }}
            className="field"
          >
            {["Contato geral", "Plus", "Premium", "Solo", "Equipe"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            Nome
            <input
              className="field"
              required
              name="name"
              autoComplete="name"
              maxLength={100}
              pattern=".*\S.*"
            />
          </label>
          <label>
            E-mail
            <input
              className="field"
              required
              name="email"
              type="email"
              autoComplete="email"
              maxLength={120}
            />
          </label>
        </div>
        <label>
          Mensagem{subject !== "Contato geral" && " (opcional)"}
          <textarea
            rows={3}
            className="field"
            name="message"
            maxLength={500}
            required={subject === "Contato geral"}
          />
        </label>
        {["Solo", "Equipe"].includes(subject) && (
          <>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={opt}
                onChange={(e) => ask(e.target.checked)}
              />
              Quero receber informações deste plano pelo WhatsApp.
            </label>
            {opt && (
              <label>
                WhatsApp com DDD
                <input
                  className="field"
                  type="tel"
                  required
                  name="phone"
                  autoComplete="tel"
                  pattern="(?:[^0-9]*[0-9]){10,13}[^0-9]*"
                  maxLength={24}
                />
              </label>
            )}
          </>
        )}
        <p className="text-xs font-normal text-muted">
          Você revisa e envia a mensagem no seu aplicativo de e-mail. Este
          formulário não salva seus dados.{" "}
          <a
            className="underline"
            href="https://taskingai.app/legal/privacidade.html"
          >
            Privacidade
          </a>
        </p>
        <button className="pill primary">Preparar e-mail</button>
        <div aria-live="polite">
          {draft && (
            <a href={draft} className="pill soft w-full">
              Abrir rascunho no aplicativo de e-mail ↗
            </a>
          )}
        </div>
      </form>
    </section>
  );
}
export function Commercial({
  group,
  change,
}: {
  group: number;
  change: (n: number) => void;
}) {
  const [subject, set] = useState("Contato geral");
  return (
    <>
      <section id="planos" className="wrap space-section">
        <p className="label">
          <Wallet size={18} /> Planos
        </p>
        <h2 className="mt-4">Escolha como usar o Tasking.</h2>
        <Options
          label="Tipo de plano"
          items={["Uso pessoal", "Para o seu negócio"]}
          active={group}
          choose={change}
        />
        {group === 1 && (
          <p className="mb-5 text-muted">
            O atendimento profissional básico já está incluído em todos os
            planos pessoais.
          </p>
        )}
        <div className="grid gap-4 lg:grid-cols-3">
          {plans[group].map(([name, price, description, ...features], i) => (
            <article
              key={name}
              className={
                "panel flex flex-col gap-5 " +
                (i === 1 ? "border-brand bg-mist shadow-lift" : "")
              }
            >
              <h3 className="flex items-center justify-between">
                {name}
                {name === "Premium" && (
                  <span className="rounded-full bg-mist px-3 py-1 text-xs tracking-normal text-action">
                    Em breve
                  </span>
                )}
              </h3>
              <p>
                <strong className="text-4xl tracking-tight">R$ {price}</strong>{" "}
                /mês
              </p>
              <p className="min-h-12 text-sm text-muted">{description}</p>
              <ul className="mb-3 grow space-y-3 text-sm">
                {features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check size={18} className="shrink-0 text-action" />
                    {feature}
                  </li>
                ))}
              </ul>
              {i === 0 ? (
                <a className="pill soft" href="https://taskingai.app/">
                  Começar grátis
                </a>
              ) : (
                <a
                  className={"pill " + (i === 1 ? "primary" : "soft")}
                  href="#contato"
                  onClick={() => set(name)}
                >
                  {name === "Premium" ? "Tenho interesse" : "Consultar " + name}
                </a>
              )}
            </article>
          ))}
        </div>
        {!group && (
          <p className="mt-6 max-w-3xl text-sm text-muted">
            A promoção vale uma vez por CPF e por conta em cada plano. Confira
            as condições com o comercial. O Premium ainda não está à venda.
          </p>
        )}
      </section>
      <Questions />
      <Contact subject={subject} set={set} />
    </>
  );
}
