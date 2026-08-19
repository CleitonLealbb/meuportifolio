import Image from "next/image";
import foto from "@/src/assets/BARBEARIA DYLLAN-53.jpg";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-10"
    >
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            Disponível para novos projetos
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl md:text-7xl">
            Transformo ideias em
            <span className="mt-2 block text-blue-600">
              sites e sistemas.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Desenvolvo landing pages, sites institucionais e sistemas web
            personalizados para empresas e profissionais que querem fortalecer
            sua presença digital e melhorar seus processos.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/5566999551602?text=Olá%20Cleiton,%20gostaria%20de%20solicitar%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              <FaWhatsapp size={19} />
              Solicitar orçamento
            </a>

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-800 transition hover:bg-slate-50"
            >
              Ver projetos
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="text-sm text-slate-500">
              Landing Pages
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-sm text-slate-500">
              Sites
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-sm text-slate-500">
              Sistemas Web
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-sm text-slate-500">
              SaaS
            </span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-[400px]">
            <Image
              src={foto}
              alt="Cleiton Leal - Desenvolvedor Web"
              priority
              className="aspect-[3/4] w-full rounded-[2rem] border-4 border-blue-600 object-cover shadow-2xl"
            />

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-lg">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Desenvolvimento
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                Do planejamento ao deploy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}