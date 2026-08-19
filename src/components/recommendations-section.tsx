import Link from "next/link";
import {
  Scissors,
  Laptop,
  Wrench,
  MonitorSmartphone,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    icon: Laptop,
    title: "Tecnologia",
    slug: "tecnologia",
    description:
      "Notebooks, acessórios e equipamentos que uso ou considero interessantes.",
  },
  {
    icon: MonitorSmartphone,
    title: "Setup",
    slug: "setup",
    description:
      "Itens para melhorar produtividade, conforto e organização no dia a dia.",
  },
  {
    icon: Scissors,
    title: "Barbearia",
    slug: "barbearia",
    description:
      "Máquinas, ferramentas e acessórios voltados para profissionais da barbearia.",
  },
  {
    icon: Wrench,
    title: "Ferramentas",
    slug: "ferramentas",
    description:
      "Produtos úteis para manutenção, projetos e atividades do dia a dia.",
  },
];

export function RecommendationsSection() {
  return (
    <section
      id="recommendations"
      className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-24"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Recomendações
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Produtos que fazem parte do meu dia a dia
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Uma seleção de produtos de tecnologia, setup, barbearia e
            ferramentas que considero interessantes e que podem facilitar seu
            trabalho ou sua rotina.
          </p>
        </div>

        <Link
          href="/recomendacoes"
          className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
        >
          Ver todas as recomendações
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.slug}
              href={`/recomendacoes?categoria=${category.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <Icon size={22} />
              </div>

              <h3 className="mt-6 text-lg font-semibold text-slate-950">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {category.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                Explorar

                <ArrowRight
                  size={15}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm leading-6 text-slate-500">
          Alguns links disponíveis na página de recomendações são links de
          afiliado. Posso receber uma comissão pelas compras realizadas através
          deles, sem custo adicional para você.
        </p>
      </div>
    </section>
  );
}