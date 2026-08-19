import {
  GraduationCap,
  Code2,
  Briefcase,
  Target,
} from "lucide-react";

const journey = [
  {
    icon: GraduationCap,
    title: "Formação em ADS",
    description:
      "Formado em Análise e Desenvolvimento de Sistemas.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Desenvolvimento de aplicações com React, Next.js, TypeScript, APIs e banco de dados.",
  },
  {
    icon: Target,
    title: "Projetos Reais",
    description:
      "Criação de SaaS, landing pages, sites institucionais e sistemas web.",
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
    title: "Atuação",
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
              Tecnologia aplicada a problemas reais.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Sou Cleiton Leal, formado em Análise e Desenvolvimento de
              Sistemas e desenvolvedor Full Stack. Crio sites, landing pages,
              sistemas web e produtos digitais personalizados para empresas e
              profissionais.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              Meu objetivo é unir desenvolvimento, experiência do usuário e
              entendimento do negócio para transformar necessidades reais em
              soluções digitais simples, modernas e eficientes.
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

            <div className="mt-3 space-y-6">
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

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded-2xl bg-blue-600 p-6 text-white">
              <div className="flex items-start gap-4">
                <Target size={24} />

                <div>
                  <h4 className="font-semibold">
                    Meu foco
                  </h4>

                  <p className="mt-1 leading-7 text-blue-100">
                    Desenvolver soluções digitais que ajudem empresas e
                    profissionais a melhorar sua presença online, organizar
                    processos e transformar ideias em produtos reais.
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