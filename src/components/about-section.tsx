
import {
  GraduationCap,
  Code2,
  Briefcase,
  Target,
 
} from "lucide-react";
import foto from "@/src/assets/BARBEARIA_DYLLAN-52-removebg-preview.png";
const journey = [
  {
    icon: GraduationCap,
    title: "ADS",
    description:
      "Início da formação em Análise e Desenvolvimento de Sistemas.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Estudo de React, Next.js, TypeScript e banco de dados.",
  },
  {
    icon: Target,
    title: "Projetos Reais",
    description:
      "Criação de SaaS, Landing Pages e Sistemas Web.",
  },
];

const stats = [
  {
    icon: GraduationCap,
    title: "Formação",
    value: "ADS",
  },
  {
    icon: Code2,
    title: "Foco",
    value: "Full Stack",
  },
  {
    icon: Briefcase,
    title: "Experiência",
    value: "Projetos Reais",
  },
];

export function AboutSection() {
  return (


    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Sobre mim
            </span>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              Transformando aprendizado em projetos reais.
            </h2>
            
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Sou Cleiton Leal, estudante de Análise e Desenvolvimento de
              Sistemas e desenvolvedor em formação, construindo aplicações web
              modernas com foco em prática, organização e evolução contínua.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#f8f9ff] p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <Icon className="mb-3 h-8 w-8 text-blue-600" />

                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>


            <div className="mt-8 space-y-6">
              {journey.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Icon size={18} />
                      </div>

                      {index !== journey.length - 1 && (
                        <div className="mt-1 h-6 w-px bg-slate-300" />
                      )}
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-blue-600 p-6 text-white">
              <div className="flex items-start gap-4">
                <Target size={24} />

                <div>
                  <h4 className="font-semibold">
                    Objetivo Profissional
                  </h4>

                  <p className="mt-2 text-blue-100">
                    Evoluir como desenvolvedor Full Stack,
                    criando produtos digitais escaláveis,
                    intuitivos e preparados para crescer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 