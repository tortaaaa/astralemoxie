"use client";

import { FiHeart } from "react-icons/fi";
import { values } from "./aboutData";
import useReveal from "./useReveal";

function ValueCard({
  title,
  description,
  icon: Icon,
  index,
}: (typeof values)[number] & { index: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.2);

  return (
    <article
      ref={ref}
      className={`rounded-[1.8rem] border border-white/10 bg-[#04112d]/90 px-8 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-secondary">
        <Icon size={28} />
      </div>
      <h3 className="mt-8 text-3xl font-light text-accent-cream">{title}</h3>
      <p className="mt-5 text-lg leading-8 text-white/60">{description}</p>
    </article>
  );
}

export default function AboutValues() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="bg-[#02091d] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="text-4xl font-light text-accent-cream sm:text-5xl">
            Nuestros <span className="text-secondary">Valores</span>
          </h2>
          <div className="mt-5 flex items-center justify-center gap-4 text-secondary">
            <span className="h-px w-12 bg-secondary/60" />
            <FiHeart size={18} />
            <span className="h-px w-12 bg-secondary/60" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {values.map((value, index) => (
            <ValueCard key={value.title} {...value} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
