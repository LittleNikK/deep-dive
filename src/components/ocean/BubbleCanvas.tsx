import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type P = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
  plankton: boolean;
  hue: number;
};

/**
 * Single fixed canvas that draws every ambient particle on the site:
 * bubbles rising in the upper zones, bioluminescent plankton in the deep.
 * One canvas + rAF instead of hundreds of animated DOM nodes.
 */
export function BubbleCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles: P[] = [];
    let raf = 0;

    const count = () => {
      const base = window.innerWidth < 640 ? 42 : window.innerWidth < 1100 ? 70 : 110;
      return base;
    };

    const make = (): P => {
      const plankton = Math.random() < 0.35;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: plankton ? 0.8 + Math.random() * 1.8 : 1.2 + Math.random() * 6,
        speed: (plankton ? 4 : 14) + Math.random() * (plankton ? 10 : 42),
        drift: (Math.random() - 0.5) * 18,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.15 + Math.random() * 0.5,
        plankton,
        hue: 160 + Math.random() * 110,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: count() }, make);
    };

    resize();
    window.addEventListener("resize", resize);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const depth = Math.min(Math.max(window.scrollY / max, 0), 1);

      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        const deepParticle = p.plankton;
        // plankton fade in with depth, bubbles fade out with depth
        const weight = deepParticle ? Math.max(depth - 0.45, 0) / 0.55 : 1 - depth * 0.65;
        p.phase += dt * 0.8;
        p.y -= p.speed * dt * (deepParticle ? 0.5 : 1);
        p.x += Math.sin(p.phase) * p.drift * dt;
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
        if (p.x < -30) p.x = w + 30;
        if (p.x > w + 30) p.x = -30;

        const a = p.alpha * Math.max(weight, 0);
        if (a <= 0.01) continue;

        if (deepParticle) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
          g.addColorStop(0, `hsla(${p.hue}, 95%, 78%, ${a})`);
          g.addColorStop(1, `hsla(${p.hue}, 95%, 60%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(190, 90%, 96%, ${a})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = `hsla(190, 90%, 92%, ${a * 0.22})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(p.r * 0.22, 0.4), 0, Math.PI * 2);
          ctx.fillStyle = `hsla(0, 0%, 100%, ${a * 0.8})`;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}