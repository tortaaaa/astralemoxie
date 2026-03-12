"use client";

import Link from "next/link";
import { HiOutlineSparkles } from "react-icons/hi2";
import useReveal from "./useReveal";

export default function AboutCta() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="bg-[#02091d] pb-24">
      <div
        ref={ref}
        className={`mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <div className="flex items-center justify-center gap-4 text-secondary">
          <span>+</span>
          <span>+</span>
          <HiOutlineSparkles size={20} />
          <span>+</span>
          <span>+</span>
        </div>

        <p className="mt-8 font-serif text-4xl italic leading-snug text-accent-cream">
          Puedes ser un Astrale Moxie!
        </p>
        <div className="mx-auto mt-8 h-px w-28 bg-secondary/70" />

        <Link
          href="/collections"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-secondary px-8 py-4 text-lg font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light hover:shadow-lg hover:shadow-secondary/20"
        >
          Descubre la Coleccion
          <HiOutlineSparkles size={18} />
        </Link>
      </div>
    </section>
  );
}
