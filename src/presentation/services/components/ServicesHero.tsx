"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { FiChevronDown } from "react-icons/fi";
import {
  heroHighlights,
  primaryServiceAction,
  secondaryServiceAction,
} from "./servicesData";

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      radius: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.03 + 0.01,
    }));

    let frame = 0;
    let animationId = 0;

    const render = () => {
      frame += 1;
      context.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      stars.forEach((star, index) => {
        const pulse = (Math.sin(frame * star.speed + index) + 1) / 2;
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(212, 168, 67, ${star.alpha * pulse})`;
        context.fill();
      });

      animationId = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export default function ServicesHero() {
  const PrimaryIcon = primaryServiceAction.icon;
  const SecondaryIcon = secondaryServiceAction.icon;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#02091d] pt-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(102,51,153,0.35),transparent_34%),linear-gradient(180deg,#040820_0%,#040d2d_45%,#03071b_100%)]" />
      <div className="absolute inset-0 opacity-70">
        <StarCanvas />
      </div>
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/10 blur-[140px]" />
      <div className="absolute left-[18%] top-[24%] h-40 w-40 rounded-full bg-accent-purple/30 blur-[110px]" />
      <div className="absolute right-[18%] top-[30%] h-56 w-56 rounded-full bg-[#112f6b]/50 blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white/5 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.35em] text-secondary animate-fade-in">
          <span className="animate-twinkle">*</span>
          Cupos limitados online / Chile
          <span className="animate-twinkle" style={{ animationDelay: "0.6s" }}>
            *
          </span>
        </div>

        <h1 className="animate-fade-in-up text-5xl font-light leading-[1.05] text-accent-cream sm:text-6xl lg:text-7xl">
          Servicios Astrologicos
          <span className="mt-4 block text-secondary">Sesiones 1:1</span>
        </h1>

        <p
          className="mt-6 max-w-3xl animate-fade-in-up text-lg text-white/60 sm:text-xl"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          Lecturas profundas, directas y con intencion para acompanar procesos
          personales, vinculares y ciclos importantes de tu vida.
        </p>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in-up"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          {heroHighlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/65 backdrop-blur-sm"
            >
              {highlight}
            </span>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row animate-fade-in-up"
          style={{ animationDelay: "0.45s", opacity: 0 }}
        >
          <Link
            href={primaryServiceAction.href}
            className="inline-flex items-center gap-3 rounded-full bg-secondary px-8 py-4 text-base font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light hover:shadow-xl hover:shadow-secondary/20"
          >
            <PrimaryIcon size={18} />
            {primaryServiceAction.label}
          </Link>

          <Link
            href={secondaryServiceAction.href}
            className="inline-flex items-center gap-3 rounded-full border border-secondary/35 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-secondary hover:bg-white/5"
          >
            {secondaryServiceAction.label}
            <SecondaryIcon size={18} />
          </Link>
        </div>

        <Link
          href="#nuestros-servicios"
          className="absolute bottom-8 inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50 transition-colors duration-300 hover:text-secondary"
        >
          Explorar
          <FiChevronDown size={18} className="animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
