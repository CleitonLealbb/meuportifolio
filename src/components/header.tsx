import { FaWhatsapp } from "react-icons/fa";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#f8f9ff]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#inicio"
          className="text-xl font-bold tracking-tight text-blue-600"
        >
          cleitonleal_ofc
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a
            href="#services"
            className="transition hover:text-blue-600"
          >
            Serviços
          </a>

          <a
            href="#projects"
            className="transition hover:text-blue-600"
          >
            Projetos
          </a>

          <a
            href="#recommendations"
            className="transition hover:text-blue-600"
          >
            Recomendações
          </a>

          <a
            href="#about"
            className="transition hover:text-blue-600"
          >
            Sobre
          </a>

          <a
            href="#contact"
            className="transition hover:text-blue-600"
          >
            Contato
          </a>
        </nav>

        <a
          href="https://wa.me/5566999551602?text=Olá%20Cleiton,%20gostaria%20de%20solicitar%20um%20orçamento."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          <FaWhatsapp size={18} />
          <span className="hidden sm:inline">
            Solicitar orçamento
          </span>

          <span className="sm:hidden">
            WhatsApp
          </span>
        </a>
      </div>
    </header>
  );
}