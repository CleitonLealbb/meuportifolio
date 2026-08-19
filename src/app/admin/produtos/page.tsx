"use client";

import { useEffect, useState } from "react";
import {
  Pencil,
  Trash2,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  description?: string | null;
  image: string;
  price?: number | null;
  oldPrice?: number | null;
  store: string;
  category: string;
  productUrl: string;
  affiliateUrl: string;
  active: boolean;
};

const initialForm = {
  name: "",
  description: "",
  image: "",
  price: "",
  oldPrice: "",
  store: "",
  category: "",
  productUrl: "",
  affiliateUrl: "",
};

export default function AdminProdutosPage() {
  const [form, setForm] = useState(initialForm);

  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [message, setMessage] = useState("");

  async function handleToggleActive(product: Product) {
    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: product.name,
          description: product.description ?? "",
          image: product.image,
          price: product.price,
          oldPrice: product.oldPrice,
          store: product.store,
          category: product.category,
          productUrl: product.productUrl,
          affiliateUrl: product.affiliateUrl,
          active: !product.active,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Erro ao alterar status do produto."
        );
      }

      setMessage(
        product.active
          ? "Produto desativado com sucesso!"
          : "Produto ativado com sucesso!"
      );

      await loadProducts();
    } catch (error) {
      console.error(error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Erro ao alterar status do produto."
      );
    }
  }

  async function loadProducts() {
    try {
      setLoadingProducts(true);

      const response = await fetch("/api/admin/products", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Erro ao buscar produtos.");
      }

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProducts(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleEdit(product: Product) {
    setEditingProduct(product);

    setForm({
      name: product.name,
      description: product.description ?? "",
      image: product.image,
      price: product.price?.toString() ?? "",
      oldPrice: product.oldPrice?.toString() ?? "",
      store: product.store,
      category: product.category,
      productUrl: product.productUrl,
      affiliateUrl: product.affiliateUrl,
    });

    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function cancelEdit() {
    setEditingProduct(null);
    setForm(initialForm);
    setMessage("");
  }

 async function handleSubmit(event: React.FormEvent) {
  event.preventDefault();

  setLoading(true);
  setMessage("");

  try {
  const url = editingProduct
  ? `/api/products/${editingProduct.id}`
  : "/api/products";

    const method = editingProduct ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        active: editingProduct?.active ?? true,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(
        data.message ||
          (editingProduct
            ? "Erro ao editar produto."
            : "Erro ao cadastrar produto."),
      );

      return;
    }

    setMessage(
      editingProduct
        ? "Produto atualizado com sucesso!"
        : "Produto cadastrado com sucesso!",
    );

    setForm(initialForm);
    setEditingProduct(null);

    await loadProducts();
  } catch {
    setMessage(
      editingProduct
        ? "Erro ao editar produto."
        : "Erro ao cadastrar produto.",
    );
  } finally {
    setLoading(false);
  }
}

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Deseja realmente excluir "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erro ao excluir produto.");
      }

      if (editingProduct?.id === product.id) {
        cancelEdit();
      }

      await loadProducts();
    } catch (error) {
      console.error(error);
      setMessage("Erro ao excluir produto.");
    }
  }

  function formatPrice(price?: number | null) {
    if (price === null || price === undefined) {
      return "Sem preço";
    }

    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Administração
        </span>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-950">
              {editingProduct ? "Editar produto" : "Cadastrar produto"}
            </h1>

            <p className="mt-3 text-slate-600">
              {editingProduct
                ? "Atualize as informações do produto selecionado."
                : "Cadastre os produtos que serão exibidos na área de recomendações."}
            </p>
          </div>

          {editingProduct && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
            >
              <X size={17} />
              Cancelar edição
            </button>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div>
            <label className="text-sm font-medium text-slate-700">
              Nome do produto *
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Descrição
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              URL da imagem *
            </label>

            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Preço
              </label>

              <input
                name="price"
                type="number"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Preço anterior
              </label>

              <input
                name="oldPrice"
                type="number"
                step="0.01"
                value={form.oldPrice}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Loja *
              </label>

              <input
                name="store"
                value={form.store}
                onChange={handleChange}
                placeholder="Shopee, Amazon, Mercado Livre..."
                required
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Categoria *
              </label>

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Tecnologia, Barbearia..."
                required
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Link original do produto *
            </label>

            <input
              name="productUrl"
              value={form.productUrl}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Link de afiliado *
            </label>

            <input
              name="affiliateUrl"
              value={form.affiliateUrl}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {message && (
            <p className="text-sm font-medium text-slate-600">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Salvando..."
              : editingProduct
                ? "Salvar alterações"
                : "Cadastrar produto"}
          </button>
        </form>

        <section className="mt-16">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Produtos
            </span>

            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Produtos cadastrados
            </h2>
          </div>

          {loadingProducts ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              Carregando produtos...
            </div>
          ) : products.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-medium text-slate-800">
                Nenhum produto cadastrado.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-950">
                        {product.name}
                      </h3>

                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                        {product.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.active
                          ? "bg-green-50 text-green-600"
                          : "bg-slate-100 text-slate-500"
                          }`}
                      >
                        {product.active ? "Ativo" : "Inativo"}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-500">
                      {product.store}
                    </p>

                    <p className="mt-2 font-semibold text-slate-900">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(product)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Pencil size={15} />
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleActive(product)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${product.active
                        ? "border-amber-200 text-amber-600 hover:bg-amber-50"
                        : "border-green-200 text-green-600 hover:bg-green-50"
                        }`}
                    >
                      {product.active ? (
                        <>
                          <EyeOff size={15} />
                          Desativar
                        </>
                      ) : (
                        <>
                          <Eye size={15} />
                          Ativar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      Excluir
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}