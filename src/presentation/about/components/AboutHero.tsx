"use client";

import { useEffect, useRef } from "react";
import { aboutStats } from "./aboutData";
import useReveal from "./useReveal";

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();

    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.45 + 0.25,
      speed: Math.random() * 0.02 + 0.01,
    }));

    let frame = 0;
    let animationId = 0;

    const draw = () => {
      frame += 1;
      context.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      stars.forEach((star, index) => {
        const pulse = (Math.sin(frame * star.speed + index) + 1) / 2;
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(212, 168, 67, ${star.alpha * pulse})`;
        context.fill();
      });

      animationId = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export default function AboutHero() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="relative overflow-hidden bg-[#02091d] pt-28">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#03091d_0%,#071235_55%,#02091d_100%)]" />
      <div className="absolute inset-0 opacity-60">
        <StarCanvas />
      </div>
      <div className="absolute left-1/2 top-14 h-56 w-80 -translate-x-1/2 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-4 pb-24 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-white/5 px-5 py-2 text-sm text-secondary animate-fade-in">
          * Nuestra Historia
        </div>

        <div
          ref={ref}
          className={`mt-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h1 className="text-5xl font-light leading-tight text-accent-cream sm:text-6xl">
            El cosmos en cada <span className="text-secondary">detalle</span>
          </h1>
          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-white/60 sm:text-2xl sm:leading-[3rem]">
            En Astrale Moxie, creemos que la moda y la astrologia comparten un
            lenguaje universal: ambas son formas de expresar quien eres y quien
            deseas ser.
          </p>

          <div className="mx-auto mt-12 h-px max-w-4xl bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {aboutStats.map((stat, index) => (
              <div
                key={stat.label}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 120}ms`, opacity: 0 }}
              >
                <p className="text-4xl font-semibold text-secondary">{stat.value}</p>
                <p className="mt-3 text-lg text-white/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
