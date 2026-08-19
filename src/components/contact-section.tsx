import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export function ContactSection() {
  return (
    <section id="contact" className="bg-blue-600 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-100">
            Vamos tirar sua ideia do papel
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Tem um projeto em mente?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
            Me conte o que você precisa. Posso te ajudar a transformar sua ideia
            em um site, landing page ou sistema web desenvolvido para o seu
            negócio.
          </p>

          <div className="mt-8">
            <a
              href="https://wa.me/5566999551602?text=Olá%20Cleiton,%20tenho%20uma%20ideia%20de%20projeto%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <FaWhatsapp size={21} />
              Solicitar orçamento pelo WhatsApp
            </a>
          </div>

          <p className="mt-6 text-sm text-blue-100">
            Sem compromisso. Primeiro entendemos sua necessidade e avaliamos a
            melhor solução para o projeto.
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-xl flex-wrap items-center justify-center gap-3 border-t border-white/20 pt-8">
          <a
            href="mailto:cleitonfullstack@gmail.com"
            className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Email
          </a>

          <a
            href="https://github.com/CleitonLealbb"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <FaGithub size={17} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/cleiton-l-189062123/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <FaLinkedin size={17} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}