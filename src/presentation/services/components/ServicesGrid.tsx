"use client";

import Link from "next/link";
import { FiArrowRight, FiClock, FiStar } from "react-icons/fi";
import { serviceCards } from "./servicesData";
import useReveal from "./useReveal";

function ServiceCard({
  id,
  title,
  subtitle,
  duration,
  description,
  gradient,
  icon: Icon,
  index,
}: (typeof serviceCards)[number] & { index: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.2);

  return (
    <article
      ref={ref}
      className={`group overflow-hidden rounded-[2rem] border border-white/8 bg-[#07122d]/80 shadow-[0_24px_80px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-secondary/25 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${gradient} px-6 pb-6 pt-7`}
      >
        <div className="absolute right-5 top-5 text-secondary/60 transition-transform duration-300 group-hover:rotate-12">
          <FiStar size={18} />
        </div>
        <div className="mx-auto flex h-44 max-w-[8rem] items-center justify-center rounded-[1.5rem] border border-secondary/30 bg-white/5 shadow-inner shadow-black/10">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-secondary/30 bg-secondary/5 text-secondary transition-all duration-300 group-hover:scale-110 group-hover:bg-secondary/10">
            <Icon size={38} />
          </div>
        </div>
      </div>

      <div className="space-y-4 px-6 py-7">
        <div>
          <h3 className="text-3xl font-light text-accent-cream">{title}</h3>
          <p className="mt-1 text-lg font-medium text-secondary">{subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/65">
          <FiClock size={15} />
          {duration}
        </div>

        <p className="min-h-[96px] text-base leading-8 text-white/60">
          {description}
        </p>

        <Link
          href={`/booking?service=${id}`}
          className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-secondary/40 px-5 py-3 text-base font-semibold text-secondary transition-all duration-300 hover:border-secondary hover:bg-secondary/10 hover:text-secondary-light"
        >
          Agendar
          <FiArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesGrid() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section
      id="nuestros-servicios"
      className="relative overflow-hidden bg-[#02091d] py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(29,102,170,0.12),transparent_35%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(212,168,67,0.2)_1px,transparent_1px)] [background-size:26px_26px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mx-auto mb-16 max-w-3xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl font-light text-accent-cream sm:text-5xl">
            Nuestros <span className="text-secondary">Servicios</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/60">
            Cada servicio esta disenado para guiarte en tu camino de
            autoconocimiento, claridad y expansion personal.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {serviceCards.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
