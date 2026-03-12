"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  FiChevronDown,
  FiHeart,
  FiMinus,
  FiPlus,
  FiRotateCcw,
  FiShield,
  FiShoppingBag,
  FiShoppingCart,
  FiTruck,
} from "react-icons/fi";
import {
  formatPrice,
  getProducts,
  getSavings,
  type Product,
} from "./collectionsData";
import { useCart } from "@/components/cart/CartProvider";
import ProductArtwork from "./ProductArtwork";
import useReveal from "./useReveal";

function DetailAccordion({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  const [open, setOpen] = useState(title === "Detalles del producto");

  return (
    <div className="border-b border-white/10 py-5">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="text-lg font-semibold text-white">{title}</span>
        <FiChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            open ? "rotate-180 text-secondary" : "text-white/55"
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mt-4 space-y-3 text-sm leading-7 text-white/65">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailView({ product }: { product: Product }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);
  const router = useRouter();
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  const savings = getSavings(product);
  const relatedProducts = useMemo(
    () =>
      getProducts()
        .filter(
          (item) => item.id !== product.id && item.category === product.category
        )
        .slice(0, 3),
    [product.category, product.id]
  );

  const galleryItem = product.gallery[selectedImage] ?? product.gallery[0];

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/flow?type=cart");
  };

  return (
    <section className="bg-[#02091d] pt-28">
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mb-8 text-sm text-white/55">
          <Link href="/collections" className="hover:text-secondary">
            Volver
          </Link>
          <span className="mx-2">/</span>
          <span>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-white">{product.title}</span>
        </div>

        <div
          ref={ref}
          className={`grid gap-10 lg:grid-cols-[1.05fr_0.95fr] ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#031129] p-4">
              <div className="absolute left-4 top-4 z-10 rounded-full bg-[#a73fc4] px-4 py-2 text-sm font-semibold text-white">
                {product.originalPrice
                  ? `-${Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}%`
                  : "Nuevo"}
              </div>
              <button
                type="button"
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#031129]/80 text-white transition-colors duration-300 hover:border-secondary hover:text-secondary"
              >
                <FiHeart size={18} />
              </button>

              <ProductArtwork item={galleryItem} />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {product.gallery.map((item, index) => (
                <button
                  key={`${item.label}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`overflow-hidden rounded-[1rem] border transition-all duration-300 ${
                    selectedImage === index
                      ? "border-secondary shadow-[0_0_0_1px_rgba(212,168,67,0.4)]"
                      : "border-white/10"
                  }`}
                >
                  <ProductArtwork item={item} compact />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/8 bg-[#020d25] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.32em] text-secondary">
              {product.category}
            </p>
            <h1 className="mt-4 text-4xl font-light text-accent-cream">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-4xl font-semibold text-secondary">
                ${formatPrice(product.price)}
              </span>
              {product.originalPrice ? (
                <>
                  <span className="text-xl text-white/35 line-through">
                    ${formatPrice(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-[#4e1f75] px-3 py-1 text-xs font-semibold text-[#e7b5ff]">
                    Ahorras ${formatPrice(savings ?? 0)}
                  </span>
                </>
              ) : null}
            </div>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-white">
                Color: <span className="font-normal text-white/65">{selectedColor}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      selectedColor === color.name
                        ? "border-secondary shadow-[0_0_0_1px_rgba(212,168,67,0.4)]"
                        : "border-white/15"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                  >
                    {selectedColor === color.name ? (
                      <span className="text-sm font-bold text-white">*</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">Talla</p>
                <button
                  type="button"
                  className="text-sm text-secondary hover:text-secondary-light"
                >
                  Guia de tallas
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      selectedSize === size
                        ? "border-secondary bg-secondary text-primary-dark"
                        : "border-white/10 bg-[#06152f] text-white/75 hover:border-secondary/40"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-white">Cantidad</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="inline-flex items-center rounded-2xl border border-white/10 bg-[#06152f]">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="px-4 py-3 text-white/65 transition-colors duration-300 hover:text-secondary"
                  >
                    <FiMinus size={16} />
                  </button>
                  <span className="min-w-10 text-center text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => value + 1)}
                    className="px-4 py-3 text-white/65 transition-colors duration-300 hover:text-secondary"
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
                <span className="text-sm text-white/55">En stock</span>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#091a3a] px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:bg-[#102756]"
              >
                <FiShoppingCart size={18} />
                Agregar al carrito
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#5c2a83] px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:bg-[#6d3298]"
              >
                <FiShoppingBag size={18} />
                Comprar ahora
              </button>
            </div>

            <button
              type="button"
              className="mt-5 text-sm text-white/55 transition-colors duration-300 hover:text-secondary"
            >
              Compartir
            </button>

            <div className="mt-8 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
              <div className="flex flex-col items-center gap-3 text-center">
                <FiTruck className="text-secondary" size={18} />
                <span className="text-xs text-white/60">Envio Gratis</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <FiRotateCcw className="text-secondary" size={18} />
                <span className="text-xs text-white/60">Devolucion 30 dias</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <FiShield className="text-secondary" size={18} />
                <span className="text-xs text-white/60">Pago Seguro</span>
              </div>
            </div>

            <DetailAccordion title="Detalles del producto" items={product.details} />
            <DetailAccordion title="Cuidados" items={product.care} />
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-light text-accent-cream">
            Tambien te puede interesar
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/collections/${item.id}`}
                className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-[#031129] transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30"
              >
                <div className="p-3">
                  <ProductArtwork item={item.gallery[0]} />
                </div>
                <div className="px-4 pb-5">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/35">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-medium text-accent-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-secondary">${formatPrice(item.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
