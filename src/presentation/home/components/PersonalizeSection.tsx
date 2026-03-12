"use client";

import { useEffect, useRef, useState } from "react";
import { IoDiamond } from "react-icons/io5";
import { FaHandSparkles, FaGem, FaCompass } from "react-icons/fa6";
import { GiCrystalBall, GiMoonOrbit, GiStarFormation, GiSunRadiations } from "react-icons/gi";

const personalizeItems = [
  {
    icon: IoDiamond,
    title: "Elige tu cristal",
    description: "Selecciona la gema que resuene con tu energía",
  },
  {
    icon: FaHandSparkles,
    title: "Diseño personalizado",
    description: "Creamos la pieza perfecta para ti",
  },
  {
    icon: FaCompass,
    title: "Intención",
    description: "Define el propósito de tu joya",
  },
  {
    icon: FaGem,
    title: "Recibe tu pieza",
    description: "Tu joya cargada y lista para brillar",
  },
];

const serviceItems = [
  {
    icon: GiCrystalBall,
    title: "Carta Astral",
    description: "Descubre tu mapa celestial personalizado",
  },
  {
    icon: GiMoonOrbit,
    title: "Tránsitos Lunares",
    description: "Sincroniza con los ciclos de la luna",
  },
  {
    icon: GiStarFormation,
    title: "Compatibilidad",
    description: "Explora las conexiones entre signos",
  },
  {
    icon: GiSunRadiations,
    title: "Revolución Solar",
    description: "Tu pronóstico para el año que viene",
  },
];

function useInView(threshold = 0.2) {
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

function ServiceCard({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay: number;
}) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 hover:border-secondary/30 transition-all duration-500 hover:bg-white/10 hover:shadow-lg hover:shadow-purple-900/10 hover:-translate-y-1 ${
        inView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary/10 text-secondary mb-4 group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
        <Icon size={28} />
      </div>
      <h4 className="text-white font-medium mb-2">{title}</h4>
      <p className="text-white/50 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default function PersonalizeSection() {
  const { ref: titleRef1, inView: titleInView1 } = useInView();
  const { ref: titleRef2, inView: titleInView2 } = useInView();

  return (
    <section className="py-20 md:py-28 bg-primary-dark relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Personaliza tu Joya */}
          <div>
            <div
              ref={titleRef1}
              className={`mb-10 ${titleInView1 ? "animate-fade-in-left" : "opacity-0"}`}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-3">
                Personaliza tu{" "}
                <span className="text-secondary italic">Joya</span>
              </h2>
              <p className="text-white/50">
                Diseña con nosotros piezas únicas cargadas de intención
              </p>
              <div className="w-16 h-[2px] bg-secondary/50 mt-4" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {personalizeItems.map((item, i) => (
                <ServiceCard key={item.title} {...item} delay={i * 150} />
              ))}
            </div>
          </div>

          {/* Lecturas y Servicios */}
          <div id="servicios">
            <div
              ref={titleRef2}
              className={`mb-10 ${titleInView2 ? "animate-fade-in-right" : "opacity-0"}`}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-3">
                Lecturas y Servicios{" "}
                <span className="text-secondary italic">Astrológicos</span>
              </h2>
              <p className="text-white/50">
                Descubre lo que las estrellas tienen para ti
              </p>
              <div className="w-16 h-[2px] bg-secondary/50 mt-4" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {serviceItems.map((item, i) => (
                <ServiceCard key={item.title} {...item} delay={i * 150 + 200} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
