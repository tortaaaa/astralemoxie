"use client";

import { useEffect, useRef } from "react";

function StarsLayer() {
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

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      radius: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.5 + 0.25,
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

export default function CollectionsHero() {
  return (
    <section className="relative overflow-hidden bg-[#02091d] pt-28">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#03091d_0%,#0a1234_52%,#02091d_100%)]" />
      <div className="absolute inset-0 opacity-60">
        <StarsLayer />
      </div>
      <div className="absolute left-1/2 top-10 h-52 w-72 -translate-x-1/2 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.32em] text-secondary animate-fade-in">
          * Catalogo temporal
        </div>

        <h1 className="mt-6 animate-fade-in-up text-4xl font-light text-accent-cream sm:text-5xl">
          Colecciones
        </h1>
        <p
          className="mx-auto mt-4 max-w-2xl animate-fade-in-up text-base leading-7 text-white/60 sm:text-lg"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          Descubre prendas inspiradas en la magia del cosmos, disenadas para
          quienes buscan expresar su esencia unica.
        </p>
      </div>
    </section>
  );
}
