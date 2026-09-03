"use client";

import Image from "next/image";
import { ExternalLink, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  description?: string | null;
  image: string;
  price?: number | null;
  oldPrice?: number | null;
  store: string;
  category: string;
  affiliateUrl: string;
};

const categories = ["Todos", "Tecnologia", "Setup", "Barbearia", "Ferramentas"];

export function ProductsSection() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(() => {
  if (!categoryFromUrl) return "Todos";

  const matchedCategory = categories.find(
    (category) =>
      category.toLowerCase() === categoryFromUrl.toLowerCase(),
  );

  return matchedCategory ?? "Todos";
});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Erro ao buscar produtos.");
        }

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        console.error(error);
        setError("Não foi possível carregar os produtos.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.store.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);

      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  function formatPrice(price?: number | null) {
    if (price === null || price === undefined) {
      return null;
    }

    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  }

  return (
    <section id="products" className="border-y border-slate-200 bg-slate-50">
      <button className=" cursor-pointer ml-10 mt-20 rounded-full px-4 py-2 text-sm font-medium transition bg-blue-600 text-white">
        <Link href="/">Home</Link>
      </button>
      <div className="mx-auto max-w-6xl px-5 py-15 md:px-6 md:py-10">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Produtos
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Produtos que recomendo
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Explore produtos de tecnologia, setup, barbearia e ferramentas que
            podem ser úteis no seu dia a dia.
          </p>
        </div>

        <div className="mt-10">
          <div className="relative max-w-xl">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Buscar produto..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={` cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {loading && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <p className="text-slate-500">Carregando produtos...</p>
          </div>
        )}

        {error && !loading && (
          <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 px-6 py-16 text-center">
            <h3 className="font-semibold text-red-700">
              Não foi possível carregar os produtos
            </h3>

            <p className="mt-2 text-sm text-red-600">
              Tente novamente em alguns instantes.
            </p>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-3 transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      {product.category}
                    </span>

                    <span className="text-xs text-slate-400">
                      {product.store}
                    </span>
                  </div>

                  <h3 className="mt-4  line-clamp-2 min-h-[48px] text-base font-semibold leading-6 text-slate-950">
                    {product.name}
                  </h3>

                  <div className="mt-2 ">
                    {product.oldPrice && (
                      <p className="text-sm text-slate-400 line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
                    )}

                    {product.price && (
                      <p className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
                        {formatPrice(product.price)}
                      </p>
                    )}
                  </div>

                  <a
                    href={product.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Ver oferta
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <h3 className="font-semibold text-slate-950">
              Nenhum produto encontrado
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Tente buscar outro produto ou selecionar outra categoria.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Todos");
              }}
              className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Limpar filtros
            </button>
          </div>
        )}

        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm leading-6 text-slate-500">
            Alguns links são de afiliado. Posso receber uma comissão pelas
            compras realizadas através deles, sem custo adicional para você.
          </p>
        </div>
      </div>
    </section>
  );
}
