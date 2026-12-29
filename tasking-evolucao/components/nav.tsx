"use client";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [
  ["demo", "Demonstração"],
  ["resultados", "Resultados"],
  ["como", "Como funciona"],
  ["recursos", "Recursos"],
  ["agenda", "Agenda"],
  ["profissional", "Profissional"],
  ["compartilhar", "Compartilhar"],
  ["planos", "Planos"],
  ["duvidas", "Dúvidas"],
  ["contato", "Contato"],
];
export default function Nav() {
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label="Principal"
      className="order-last xl:order-none"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <button
        ref={trigger}
        className="tool xl:hidden"
        aria-expanded={open}
        aria-controls="links"
        aria-label="Menu"
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div
        id="links"
        className={
          (open ? "grid" : "hidden") +
          " absolute inset-x-0 top-full z-30 max-h-[75vh] grid-cols-2 overflow-auto border-edge bg-white p-4 text-sm font-semibold shadow-lift xl:static xl:flex xl:gap-4 xl:p-0 xl:shadow-none"
        }
      >
        {links.map(([id, title]) => (
          <a
            key={id}
            className="py-3 hover:text-action"
            href={"#" + id}
            onClick={() => toggle(false)}
          >
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
}
