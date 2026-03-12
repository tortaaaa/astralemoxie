"use client";

import { useEffect, useRef, useCallback } from "react";

interface WarpStar {
  x: number; // position relative to center (-1 to 1)
  y: number;
  z: number; // depth (starts far, moves close)
  speed: number;
  color: [number, number, number];
  baseRadius: number;
}

interface ShootingStar {
  x: number;
  y: number;
  angle: number;
  speed: number;
  length: number;
  life: number;
  maxLife: number;
  opacity: number;
  width: number;
}

interface BrightOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  glowRadius: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: [number, number, number];
  spikeLength: number;
}

function SpaceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<WarpStar[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const orbsRef = useRef<BrightOrb[]>([]);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  const dimensionsRef = useRef({ w: 0, h: 0 });

  const starColors: [number, number, number][] = [
    [255, 255, 255],
    [200, 220, 255],
    [255, 240, 220],
    [180, 200, 255],
    [255, 220, 180],
    [220, 200, 255],
  ];

  const createWarpStar = useCallback(
    (initial = false): WarpStar => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: initial ? Math.random() * 1.0 : 0.9 + Math.random() * 0.1,
      speed: Math.random() * 0.003 + 0.001,
      color: starColors[Math.floor(Math.random() * starColors.length)],
      baseRadius: Math.random() * 1.2 + 0.4,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const createOrbs = useCallback(
    (w: number, h: number): BrightOrb[] => [
      {
        x: w * 0.25,
        y: h * 0.35,
        vx: 0.15,
        vy: 0.08,
        radius: 3,
        glowRadius: 50,
        pulsePhase: 0,
        pulseSpeed: 1.2,
        color: [212, 168, 67], // gold
        spikeLength: 25,
      },
      {
        x: w * 0.75,
        y: h * 0.65,
        vx: -0.12,
        vy: -0.06,
        radius: 2.5,
        glowRadius: 40,
        pulsePhase: Math.PI,
        pulseSpeed: 0.9,
        color: [180, 170, 255], // lavender
        spikeLength: 20,
      },
    ],
    []
  );

  const spawnShootingStar = useCallback((w: number, h: number): ShootingStar => {
    const fromRight = Math.random() > 0.5;
    const angle = fromRight
      ? Math.PI * 0.6 + Math.random() * 0.4
      : Math.PI * 0.1 + Math.random() * 0.4;
    return {
      x: fromRight ? w + 50 : Math.random() * w * 0.6 - 50,
      y: Math.random() * h * 0.5 - 50,
      angle,
      speed: Math.random() * 8 + 6,
      length: Math.random() * 80 + 60,
      life: 0,
      maxLife: Math.random() * 60 + 40,
      opacity: 0,
      width: Math.random() * 1.5 + 0.5,
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dimensionsRef.current = { w, h };

      if (starsRef.current.length === 0) {
        starsRef.current = Array.from({ length: 400 }, () => createWarpStar(true));
        orbsRef.current = createOrbs(w, h);
      }
    };

    resize();

    const animate = () => {
      const { w, h } = dimensionsRef.current;
      const cx = w / 2;
      const cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      timeRef.current += 0.016;
      const t = timeRef.current;

      // === Warp stars (first-person space travel) ===
      for (let i = 0; i < starsRef.current.length; i++) {
        const star = starsRef.current[i];

        // Move star toward camera (decrease z)
        star.z -= star.speed;

        // Reset star when it passes the camera
        if (star.z <= 0.01) {
          starsRef.current[i] = createWarpStar(false);
          continue;
        }

        // Project 3D to 2D (perspective projection)
        const scale = 1 / star.z;
        const sx = cx + star.x * scale * w * 0.3;
        const sy = cy + star.y * scale * h * 0.3;

        // Skip if off screen
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) {
          starsRef.current[i] = createWarpStar(false);
          continue;
        }

        // Size and brightness increase as star gets closer
        const closeness = 1 - star.z;
        const radius = star.baseRadius * (0.3 + closeness * 2.5);
        const opacity = Math.min(closeness * 1.5, 1) * 0.9;
        const [r, g, b] = star.color;

        // Draw streak/trail for close fast stars
        if (closeness > 0.5) {
          const trailScale = 1 / (star.z + star.speed * 3);
          const trailX = cx + star.x * trailScale * w * 0.3;
          const trailY = cy + star.y * trailScale * h * 0.3;

          const trailGrad = ctx.createLinearGradient(sx, sy, trailX, trailY);
          trailGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity * 0.6})`);
          trailGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(trailX, trailY);
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = radius * 0.6;
          ctx.stroke();
        }

        // Glow for close stars
        if (closeness > 0.4 && radius > 1.5) {
          const glowR = radius * 5;
          const gradient = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity * 0.2})`);
          gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Star core
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
        ctx.fill();
      }

      // === Bright orbs (replacing CSS rings) ===
      for (const orb of orbsRef.current) {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce off edges with margin
        if (orb.x < 60 || orb.x > w - 60) orb.vx *= -1;
        if (orb.y < 60 || orb.y > h - 60) orb.vy *= -1;

        const pulse = Math.sin(t * orb.pulseSpeed + orb.pulsePhase) * 0.35 + 0.65;
        const [r, g, b] = orb.color;

        // Large outer glow
        const outerGlow = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.glowRadius * pulse);
        outerGlow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.15 * pulse})`);
        outerGlow.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${0.06 * pulse})`);
        outerGlow.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, ${0.02 * pulse})`);
        outerGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.glowRadius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = outerGlow;
        ctx.fill();

        // Inner bright glow
        const innerGlow = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius * 4);
        innerGlow.addColorStop(0, `rgba(255, 255, 255, ${0.9 * pulse})`);
        innerGlow.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${0.5 * pulse})`);
        innerGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = innerGlow;
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * pulse})`;
        ctx.fill();

        // Cross spikes (4-point star shape)
        const sLen = orb.spikeLength * pulse;
        const spikeOpacity = 0.5 * pulse;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${spikeOpacity})`;
        ctx.lineWidth = 1;

        // Vertical + horizontal
        ctx.beginPath();
        ctx.moveTo(orb.x, orb.y - sLen);
        ctx.lineTo(orb.x, orb.y + sLen);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(orb.x - sLen, orb.y);
        ctx.lineTo(orb.x + sLen, orb.y);
        ctx.stroke();

        // Diagonal (shorter)
        const dLen = sLen * 0.5;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${spikeOpacity * 0.5})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(orb.x - dLen, orb.y - dLen);
        ctx.lineTo(orb.x + dLen, orb.y + dLen);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(orb.x + dLen, orb.y - dLen);
        ctx.lineTo(orb.x - dLen, orb.y + dLen);
        ctx.stroke();
      }

      // === Shooting stars ===
      if (Math.random() < 0.008 && shootingStarsRef.current.length < 3) {
        shootingStarsRef.current.push(spawnShootingStar(w, h));
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
        s.life++;
        const progress = s.life / s.maxLife;

        if (progress < 0.1) {
          s.opacity = progress / 0.1;
        } else if (progress > 0.7) {
          s.opacity = (1 - progress) / 0.3;
        } else {
          s.opacity = 1;
        }

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const gradient = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
        gradient.addColorStop(0.7, `rgba(200, 220, 255, ${s.opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, ${s.opacity * 0.9})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = s.width;
        ctx.stroke();

        const headGlow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 4);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${s.opacity * 0.8})`);
        headGlow.addColorStop(1, `rgba(200, 220, 255, 0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = headGlow;
        ctx.fill();

        return s.life < s.maxLife;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [createWarpStar, createOrbs, spawnShootingStar]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}

export default function HeroBanner() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep space background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05010d] via-[#0f0524] to-[#0a0318]" />

      {/* Nebula layers */}
      <div className="absolute inset-0">
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-[180px] animate-pulse-slow"
          style={{
            top: "15%",
            left: "20%",
            background: "radial-gradient(circle, rgba(100, 40, 180, 0.15) 0%, rgba(60, 20, 120, 0.05) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[150px] animate-pulse-slow"
          style={{
            bottom: "20%",
            right: "15%",
            animationDelay: "2s",
            background: "radial-gradient(circle, rgba(40, 80, 200, 0.12) 0%, rgba(20, 50, 150, 0.04) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full blur-[130px] animate-pulse-slow"
          style={{
            top: "50%",
            left: "60%",
            animationDelay: "4s",
            background: "radial-gradient(circle, rgba(180, 100, 50, 0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px]"
          style={{
            background: "radial-gradient(circle, rgba(80, 40, 140, 0.1) 0%, rgba(40, 20, 80, 0.05) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Animated canvas (warp stars, bright orbs, shooting stars) */}
      <SpaceCanvas />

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
        <h1
          className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          Conecta con tu energía.
          <br />
          <span className="text-secondary-light italic">Vive tu esencia.</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up font-light"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          Joyería con intención, lecturas astrológicas y accesorios que resuenan con tu ser interior
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.9s", opacity: 0 }}
        >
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
