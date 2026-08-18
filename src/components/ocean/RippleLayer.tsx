import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { plink } from "@/lib/ocean-audio";

type Ripple = { id: number; x: number; y: number };

/** Soft expanding ring wherever the visitor clicks, like a water disturbance. */
export function RippleLayer() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let id = 0;
    const onDown = (e: PointerEvent) => {
      const r = { id: id++, x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-6), r]);
      plink(0.9 + Math.random() * 0.4);
      window.setTimeout(() => setRipples((prev) => prev.filter((p) => p.id !== r.id)), 1000);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.55, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: r.x, top: r.y }}
            className="absolute -ml-[70px] -mt-[70px] h-[140px] w-[140px] rounded-full border-2 border-teal-glow"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}