"use client";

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
      ctx.scale(2, 2);
    };
    resize();

    const stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random(),
      speed: Math.random() * 0.5 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    let animationId: number;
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
      className={`absolute inset-0 w-full h-full ${className || ""}`}
    />
  );
}

export default function HeroBanner() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-[#1a0a3a] to-[#12062a]" />

      {/* Nebula Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-400/10 rounded-full blur-[150px]" />
      </div>

      {/* Star Layers */}
      <StarField count={200} />

      {/* Decorative golden ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-secondary/10 animate-[spin_60s_linear_infinite]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-secondary/5 animate-[spin_45s_linear_infinite_reverse]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-6 animate-fade-in">
          <span className="text-4xl md:text-5xl font-light tracking-wider">
            <span className="italic text-secondary">Astrale</span>
            <span className="text-white/80 text-2xl md:text-3xl ml-2">Moxie</span>
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
          Conecta con tu energía.
          <br />
          <span className="text-secondary-light italic">Vive tu esencia.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up font-light" style={{ animationDelay: "0.6s", opacity: 0 }}>
          Joyería con intención, lecturas astrológicas y accesorios que resuenan con tu ser interior
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.9s", opacity: 0 }}>
          <a
            href="#tienda"
            className="group relative px-8 py-3 bg-secondary hover:bg-secondary-light text-primary-dark font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-secondary/25 hover:scale-105"
          >
            Explorar Tienda
          </a>
          <a
            href="#servicios"
            className="px-8 py-3 border border-white/20 text-white/80 rounded-full hover:border-secondary hover:text-secondary transition-all duration-300 hover:scale-105"
          >
            Lecturas Astrológicas
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-dark to-transparent" />
    </section>
  );
}
