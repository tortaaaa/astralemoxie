"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { IoDiamond, IoSparkles, IoShirt } from "react-icons/io5";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

interface CollectionData {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  tag: string;
}

function CollectionCard({ collection, index }: { collection: CollectionData; index: number }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl overflow-hidden border border-white/5 hover:border-secondary/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20 ${
        inView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-t ${collection.gradient}`} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-8 min-h-[360px] flex flex-col justify-between">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-medium text-secondary bg-secondary/10 rounded-full mb-6">
            {collection.tag}
          </span>
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-secondary/10 text-secondary mb-5 group-hover:scale-110 group-hover:bg-secondary/20 transition-all duration-300">
            <collection.icon size={26} />
          </div>
          <h3 className="text-xl md:text-2xl font-medium text-white mb-4">
            {collection.title}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed">
            {collection.description}
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-secondary hover:text-secondary-light transition-colors duration-300 text-sm font-medium group/link"
          >
            Explorar
            <FaArrowRight className="group-hover/link:translate-x-1 transition-transform duration-300" size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}

const collections: CollectionData[] = [
  {
    icon: IoDiamond,
    title: "Joyería con Energía",
    description:
      "Cada pieza está creada con intención, pensada para amplificar tu energía y reconectarte con tu poder. No es solo un accesorio, es un símbolo que vibra contigo.",
    gradient: "from-purple-900/80 via-purple-800/60 to-transparent",
    tag: "Colección destacada",
  },
  {
    icon: IoSparkles,
    title: "Accesorios para regalar",
    description:
      "Lo regalamos un recordatorio de tu magia. Piezas pensadas para momentos especiales, cargadas de energía y significado.",
    gradient: "from-indigo-900/80 via-indigo-800/60 to-transparent",
    tag: "Regalos únicos",
  },
  {
    icon: IoShirt,
    title: "Ropa con intención",
    description:
      "Nuestra ropa está pensada para mujeres que desean sentir fuerza, autenticidad y conexión. Cada tela y cada diseño reflejan tu poder interior para que tu estilo personal tenga una salida especial.",
    gradient: "from-violet-900/80 via-violet-800/60 to-transparent",
    tag: "Nueva colección",
  },
];

export default function CollectionsSection() {
  const { ref: headerRef, inView: headerInView } = useInView();

  return (
    <section id="tienda" className="py-20 md:py-28 bg-primary relative overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 ${headerInView ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4">
            Revisa nuestras{" "}
            <span className="text-secondary italic">colecciones</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Piezas únicas creadas con amor, intención y la energía del universo
          </p>
          <div className="w-20 h-[2px] bg-secondary/40 mx-auto mt-6" />
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, i) => (
            <CollectionCard key={collection.title} collection={collection} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
