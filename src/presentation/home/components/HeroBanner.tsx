"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

function StarField({ count, className }: { count: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
    };

    resize();

    const stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      radius: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.5 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    let animationId = 0;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      time += 0.01;

      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.speed + star.phase) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle * 0.8 + 0.2})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className || ""}`}
    />
  );
}

export default function HeroBanner() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-[#1a0a3a] to-[#12062a]" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 animate-pulse-slow rounded-full bg-purple-600/20 blur-[120px]" />
        <div
          className="absolute bottom-1/3 right-1/4 h-80 w-80 animate-pulse-slow rounded-full bg-blue-500/15 blur-[100px]"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/10 blur-[150px]" />
      </div>

      <StarField count={200} />

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite] rounded-full border border-secondary/10 md:h-[700px] md:w-[700px]" />
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/5 animate-[spin_45s_linear_infinite_reverse] md:h-[550px] md:w-[550px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <div
          className="mb-4 animate-fade-in-up"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          <span className="inline-flex items-center rounded-full border border-secondary/30 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-secondary-light backdrop-blur-sm">
            Nueva vibra 2026
          </span>
        </div>

        <div className="mb-6 animate-fade-in">
          <span className="text-4xl font-light tracking-wider md:text-5xl">
            <span className="italic text-secondary">Astrale</span>
            <span className="ml-2 text-2xl text-white/80 md:text-3xl">Moxie</span>
          </span>
        </div>

        <h1
          className="mb-6 animate-fade-in-up text-3xl font-light leading-tight text-white md:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          Conecta con tu energia.
          <br />
          <span className="italic text-secondary-light">Vive tu esencia.</span>
        </h1>

        <p
          className="mx-auto mb-10 max-w-2xl animate-fade-in-up text-lg font-light text-white/60 md:text-xl"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          Joyeria con intencion, lecturas astrologicas y accesorios que
          resuenan con tu ser interior.
        </p>

        <div
          className="flex flex-col items-center justify-center gap-4 animate-fade-in-up sm:flex-row"
          style={{ animationDelay: "0.9s", opacity: 0 }}
        >
          <Link
            href="/collections"
            className="group relative rounded-full bg-secondary px-8 py-3 font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light hover:shadow-lg hover:shadow-secondary/25"
          >
            Explorar Tienda
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-white/20 px-8 py-3 text-white/80 transition-all duration-300 hover:scale-105 hover:border-secondary hover:text-secondary"
          >
            Lectura y Servicios
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-dark to-transparent" />
    </section>
  );
}
