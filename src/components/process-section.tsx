import {
  MessageSquareText,
  Lightbulb,
  Code2,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Você me conta sua ideia",
    description:
      "Entendo seu negócio, objetivo, público e o que você precisa resolver com o projeto.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Planejamos a solução",
    description:
      "Definimos estrutura, funcionalidades, tecnologia e o melhor caminho para tirar a ideia do papel.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Desenvolvimento",
    description:
      "Transformo o planejamento em uma solução moderna, responsiva e preparada para uso real.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Publicação e entrega",
    description:
      "Coloco o projeto no ar, configuro o ambiente necessário e entrego tudo pronto para você utilizar.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">
            Como funciona
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Do primeiro contato até seu projeto no ar
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-400">
            Um processo simples e transparente para você acompanhar cada etapa
            do desenvolvimento.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-slate-800 bg-slate-900 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Icon size={21} />
                  </div>

                  <span className="text-3xl font-bold text-slate-700">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="text-xl font-semibold">
              Tem um projeto em mente?
            </h3>

            <p className="mt-2 text-slate-400">
              Me conte sua ideia e podemos avaliar juntos a melhor solução.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500"
          >
            Quero desenvolver meu projeto
          </a>
        </div>
      </div>
    </section>
  );
}