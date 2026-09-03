import { Suspense } from "react";
import { ProductsSection } from "@/src/components/products-section";

export default function RecomendacoesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-6">
          <p className="text-slate-500">Carregando recomendações...</p>
        </div>
      }
    >
      <ProductsSection />
    </Suspense>
  );
}