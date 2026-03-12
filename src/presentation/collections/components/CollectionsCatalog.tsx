"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiGrid, FiPackage, FiShoppingBag, FiSliders } from "react-icons/fi";
import {
  categories,
  formatPrice,
  getDiscountPercentage,
  getProducts,
  priceRanges,
  type Product,
} from "./collectionsData";
import ProductArtwork from "./ProductArtwork";
import useReveal from "./useReveal";

type SortValue = "featured" | "price-asc" | "price-desc";

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { ref, isVisible } = useReveal<HTMLAnchorElement>(0.15);
  const discount = getDiscountPercentage(product);

  return (
    <Link
      ref={ref}
      href={`/collections/${product.id}`}
      className={`group block overflow-hidden rounded-[1.6rem] border border-white/8 bg-[#04112d] transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:shadow-[0_24px_70px_rgba(0,0,0,0.2)] ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="relative p-3">
        {discount ? (
          <span className="absolute left-5 top-5 z-10 rounded-full bg-[#a73fc4] px-3 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        ) : (
          <span className="absolute left-5 top-5 z-10 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary-dark">
            Nuevo
          </span>
        )}
        <ProductArtwork item={product.gallery[0]} />
      </div>

      <div className="px-4 pb-5">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/35">
          {product.category}
        </p>
        <h3 className="mt-2 text-lg font-medium text-accent-cream transition-colors duration-300 group-hover:text-secondary-light">
          {product.title}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xl font-semibold text-secondary">
            ${formatPrice(product.price)}
          </span>
          {product.originalPrice ? (
            <span className="text-sm text-white/35 line-through">
              ${formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export default function CollectionsCatalog() {
  const products = getProducts();
  const [showInStockOnly, setShowInStockOnly] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRanges, setSelectedRanges] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortValue>("featured");

  const filteredProducts = useMemo(() => {
    let nextProducts = [...products];

    if (showInStockOnly) {
      nextProducts = nextProducts.filter((product) => product.stock > 0);
    }

    if (selectedCategories.length > 0) {
      nextProducts = nextProducts.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    if (selectedRanges.length > 0) {
      nextProducts = nextProducts.filter((product) =>
        selectedRanges.some((rangeLabel) => {
          const range = priceRanges.find((item) => item.label === rangeLabel);
          if (!range) return false;
          return product.price >= range.min && product.price <= range.max;
        })
      );
    }

    if (sortBy === "price-asc") {
      nextProducts.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
      nextProducts.sort((a, b) => b.price - a.price);
    }

    return nextProducts;
  }, [products, selectedCategories, selectedRanges, showInStockOnly, sortBy]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((value) => value !== category)
        : [...current, category]
    );
  };

  const toggleRange = (label: string) => {
    setSelectedRanges((current) =>
      current.includes(label)
        ? current.filter((value) => value !== label)
        : [...current, label]
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#02091d] pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,168,67,0.06),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/8 bg-[#020b22]/90 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.22)] md:p-6">
          <div className="mb-6 flex flex-col gap-4 border-b border-white/8 pb-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 text-white/80">
              <FiSliders className="text-secondary" size={18} />
              <span className="text-sm uppercase tracking-[0.24em]">Filtros</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/55">
                <FiPackage size={14} />
                {filteredProducts.length} productos
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/55">
                <FiGrid size={14} />
                Vista catalogo
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="space-y-8 rounded-[1.75rem] border border-white/6 bg-[#030e28] p-5">
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-secondary">
                  Disponibilidad
                </h2>
                <label className="flex cursor-pointer items-center gap-3 text-sm text-white/70">
                  <input
                    type="checkbox"
                    checked={showInStockOnly}
                    onChange={() => setShowInStockOnly((value) => !value)}
                    className="h-4 w-4 rounded border-white/20 bg-transparent text-secondary focus:ring-secondary"
                  />
                  En existencia
                </label>
              </div>

              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-secondary">
                  Rango de precios
                </h2>
                <div className="space-y-3">
                  {priceRanges.map((range) => (
                    <label
                      key={range.label}
                      className="flex cursor-pointer items-center gap-3 text-sm text-white/70"
                    >
                      <input
                        type="checkbox"
                        checked={selectedRanges.includes(range.label)}
                        onChange={() => toggleRange(range.label)}
                        className="h-4 w-4 rounded border-white/20 bg-transparent text-secondary focus:ring-secondary"
                      />
                      {range.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-secondary">
                  Categoria
                </h2>
                <div className="space-y-3">
                  {categories.map((category) => {
                    const total = products.filter(
                      (product) => product.category === category
                    ).length;

                    return (
                      <label
                        key={category}
                        className="flex cursor-pointer items-center justify-between gap-3 text-sm text-white/70"
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => toggleCategory(category)}
                            className="h-4 w-4 rounded border-white/20 bg-transparent text-secondary focus:ring-secondary"
                          />
                          {category}
                        </span>
                        <span className="text-white/30">({total})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-secondary">
                  Ordenar por
                </h2>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortValue)}
                  className="w-full rounded-2xl border border-white/10 bg-[#06152f] px-4 py-3 text-sm text-white/75 outline-none transition-colors duration-300 focus:border-secondary"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Precio menor a mayor</option>
                  <option value="price-desc">Precio mayor a menor</option>
                </select>
              </div>
            </aside>

            <div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="mt-10 rounded-[1.75rem] border border-dashed border-white/10 bg-white/5 px-6 py-12 text-center">
                  <FiShoppingBag className="mx-auto text-secondary" size={26} />
                  <p className="mt-4 text-lg text-white/65">
                    No encontramos productos con esos filtros.
                  </p>
                </div>
              ) : null}

              {filteredProducts.length > 0 ? (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    className="rounded-full border border-secondary px-6 py-3 text-sm font-semibold text-secondary transition-all duration-300 hover:scale-105 hover:bg-secondary hover:text-primary-dark"
                  >
                    Cargar mas productos
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
