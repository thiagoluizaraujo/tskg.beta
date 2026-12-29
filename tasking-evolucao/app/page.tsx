import Nav from "../components/nav";
import Image from "next/image";
import Experience from "../components/results";
export default function Page() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only">
        Pular para o conteúdo
      </a>
      <header id="inicio" className="relative z-20 border-b border-edge">
        <div className="wrap flex min-h-18 items-center justify-between gap-3">
          <a href="#conteudo">
            <Image
              src="/tasking-logo-horizontal.svg"
              width={148}
              height={48}
              priority
              alt="Tasking"
              className="h-auto w-32 sm:w-40"
            />
          </a>
          <Nav />
          <a
            className="pill soft ml-auto px-3 xl:ml-0"
            href="https://taskingai.app/"
          >
            Entrar ↗
          </a>
        </div>
      </header>
      <main id="conteudo">
        <Experience />
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5 py-9 text-sm">
        <a href="#inicio" aria-label="Tasking, início">
          <Image
            src="/tasking-logo-horizontal.svg"
            alt="Tasking"
            width={124}
            height={34}
          />
        </a>
        <span>© 2026 Tasking</span>
        <div className="flex flex-wrap gap-5">
          <a href="https://taskingai.app/legal/privacidade.html">Privacidade</a>
          <a href="https://taskingai.app/legal/termos.html">Termos de uso</a>
          <a href="#contato">Comercial</a>
        </div>
      </footer>
    </>
  );
}
