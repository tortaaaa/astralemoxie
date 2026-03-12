"use client";

import Image from "next/image";
import { HiOutlineSparkles } from "react-icons/hi2";
import { universeMoments } from "./aboutData";
import useReveal from "./useReveal";

function UniverseCard({
  image,
  imagePosition,
  title,
  align,
  index,
}: (typeof universeMoments)[number] & { index: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={`grid items-center gap-10 lg:grid-cols-2 ${
        align === "right" ? "lg:[&>*:first-child]:order-2" : ""
      } ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className={`relative mx-auto h-[24rem] w-full max-w-[18rem] overflow-hidden rounded-[1.8rem] border-2 border-secondary bg-[#04112d] p-1 shadow-[0_24px_70px_rgba(0,0,0,0.2)] ${align === "right" ? "lg:ml-auto" : "lg:mr-auto"}`}>
        <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
          <Image
            src={image}
            alt={title}
            fill
            className={`object-cover transition-transform duration-700 hover:scale-105 ${imagePosition}`}
          />
        </div>
      </div>

      <div className={`${align === "right" ? "lg:text-left" : "lg:text-left"} text-center`}>
        <p className="font-serif text-3xl italic leading-[1.7] text-accent-cream sm:text-4xl">
          {title}
        </p>
        <div className="mt-8 h-px w-32 bg-secondary/70 max-lg:mx-auto" />
      </div>
    </div>
  );
}

export default function AboutUniverse() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="relative overflow-hidden bg-[#02091d] py-24">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(212,168,67,0.18)_1px,transparent_1px)] [background-size:38px_38px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="text-4xl font-light text-accent-cream sm:text-5xl">
            Nuestro <span className="text-secondary">Universo</span>
          </h2>
          <div className="mt-5 flex items-center justify-center gap-4 text-secondary">
            <span className="h-px w-12 bg-secondary/60" />
            <HiOutlineSparkles size={20} />
            <span className="h-px w-12 bg-secondary/60" />
          </div>
        </div>

        <div className="mt-20 space-y-24">
          {universeMoments.map((moment, index) => (
            <UniverseCard key={moment.title} {...moment} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
