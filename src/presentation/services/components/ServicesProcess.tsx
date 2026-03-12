"use client";

import { processSteps } from "./servicesData";
import useReveal from "./useReveal";

function ProcessItem({
  title,
  description,
  icon: Icon,
  index,
}: (typeof processSteps)[number] & { index: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={`relative flex flex-col items-center text-center ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/5 text-secondary shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
        <Icon size={34} />
        <span className="absolute -bottom-2 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary-dark">
          {index + 1}
        </span>
      </div>

      <h3 className="mt-8 text-2xl font-medium text-white">{title}</h3>
      <p className="mt-3 max-w-xs text-lg leading-8 text-white/60">
        {description}
      </p>
    </div>
  );
}

export default function ServicesProcess() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-[#010716] py-24">
      <div className="absolute inset-x-0 top-[9.4rem] hidden h-px bg-secondary/70 lg:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mx-auto mb-16 max-w-3xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl font-light text-accent-cream sm:text-5xl">
            Como <span className="text-secondary">Funciona?</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/60">
            Un proceso simple y personalizado para acompanarte desde la reserva
            hasta tu sesion astrologica.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <ProcessItem key={step.title} {...step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
