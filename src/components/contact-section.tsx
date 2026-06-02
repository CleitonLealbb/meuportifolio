import { FaGithub, FaLinkedin, FaWhatsapp, FaInstagram } from "react-icons/fa";

export function ContactSection() {
  return (
    <section id="contact" className="bg-blue-600 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tight">
          Vamos conversar?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-blue-50">
          Estou aberto a oportunidades, freelas, colaborações e projetos de
          desenvolvimento web.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:cleitonfullstack@gmail.com"
            className="rounded-full bg-white px-6 py-3 font-bold text-blue-600"
          >
            Email
          </a>

          <a
            href="https://github.com/CleitonLealbb"
            target="_blank"
            className="rounded-full flex items-center gap-2 border border-white/40 px-4 py-3 font-bold text-white"
          >
            <FaGithub size={18} /> GitHub
           
          </a>
          <a
            href="https://www.linkedin.com/in/cleiton-l-189062123/"
            target="_blank"
            className="rounded-full flex items-center gap-2 border border-white/40 px-4 py-3 font-bold text-white"
          >
            <FaLinkedin size={18} /> Linkedin
           
          </a>
          
        </div>
      </div>
    </section>
  );
}