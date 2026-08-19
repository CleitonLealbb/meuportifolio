import {
  Code2,
  Globe2,
  LayoutTemplate,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    description:
      "Páginas focadas em apresentar seu produto ou serviço e transformar visitantes em contatos.",
  },
  {
    icon: Globe2,
    title: "Sites Institucionais",
    description:
      "Sites profissionais para empresas, prestadores de serviço e negócios que precisam fortalecer sua presença digital.",
  },
  {
    icon: Code2,
    title: "Sistemas Web",
    description:
      "Soluções personalizadas para organizar processos, clientes, atendimentos e operações do seu negócio.",
  },
  {
    icon: Rocket,
    title: "SaaS & Produtos Digitais",
    description:
      "Desenvolvimento de plataformas e produtos digitais preparados para evoluir e crescer.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Serviços
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Como posso ajudar seu negócio
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Soluções digitais desenvolvidas de acordo com a necessidade de cada
            projeto, do planejamento à publicação.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-slate-950">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-6 py-3 font-medium text-white transition hover:bg-slate-800"
          >
            Tenho um projeto em mente
          </a>
        </div>
      </div>
    </section>
  );
}