import { ProductsSection } from "@/src/components/products-section";

export default function RecomendacoesPage() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Recomendações
          </span>

          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Produtos que uso, conheço ou considero interessantes
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Uma seleção de produtos de tecnologia, setup, barbearia e
            ferramentas que podem facilitar seu trabalho e seu dia a dia.
          </p>
        </div>
      </section>

      <ProductsSection />
    </main>
  );
}