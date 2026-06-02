export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#f8f9ff]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold text-blue-600">
          Cleiton Leal
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#stack" className="hover:text-blue-600">Stack</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>

        <a
          href="https://wa.me/5566999551602"
          target="_blank"
          className="rounded-lg border-white/40 bg-blue-600  px-6 py-3 text-blue/80 transition hover:bg-blue-500"
        >
          WhatsApp
        </a>

      </div>
    </header>
  );
}