import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Fish } from "../SeaLife";
import { plink } from "@/lib/ocean-audio";

function useTimeOfDay() {
  const [tod, setTod] = useState<"day" | "dusk" | "night">("day");
  useEffect(() => {
    const h = new Date().getHours();
    setTod(h >= 20 || h < 5 ? "night" : h >= 17 || h < 7 ? "dusk" : "day");
  }, []);
  return tod;
}

/** Zone 1 — sunlit shallows: caustics, surface shimmer, parallax fish schools. */
export function Shallows() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const systemTod = useTimeOfDay();
  const [manualTod, setManualTod] = useState<"day" | "dusk" | "night" | null>(null);
  const tod = manualTod ?? systemTod;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fgX = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);
  const midX = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-9%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0px", "120px"]);

  const sky =
    tod === "night"
      ? "from-[oklch(0.42_0.09_235)] via-[oklch(0.5_0.1_215)] to-[oklch(0.44_0.1_225)]"
      : tod === "dusk"
        ? "from-[oklch(0.86_0.09_60)] via-[oklch(0.78_0.11_190)] to-[oklch(0.66_0.12_210)]"
        : "from-[oklch(0.94_0.06_195)] via-[oklch(0.83_0.11_197)] to-[oklch(0.7_0.12_205)]";

  const handleTodChange = (type: "day" | "dusk" | "night") => {
    plink(1.3);
    setManualTod(type);
  };

  const isDarkBg = tod === "night";
  const taglineColor = isDarkBg ? "text-teal-glow" : "text-primary/95 font-bold";
  const titleColor = isDarkBg ? "text-surface-shimmer" : "text-foreground";
  const descColor = isDarkBg ? "text-surface-shimmer/85" : "text-foreground/90 font-medium";
  const panelLabelColor = isDarkBg ? "text-surface-shimmer/80" : "text-foreground/80";
  const panelBg = isDarkBg 
    ? "bg-surface-shimmer/10 border-surface-shimmer/20" 
    : "bg-foreground/5 border-foreground/10";

  return (
    <section
      ref={ref}
      id="shallows"
      aria-label="Sunlit shallows — welcome"
      className={`relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b transition-colors duration-1000 ${sky}`}
    >
      {/* surface shimmer just below the waterline */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="shimmer-band absolute inset-x-[-20%] rounded-full bg-surface-shimmer/60 blur-md"
            style={{ top: 8 + i * 22, height: 10 + i * 4, animationDelay: `${i * 1.4}s` }}
          />
        ))}
      </div>

      {/* Time-of-day Control Panel (Top-Left) */}
      <div className={`absolute left-4 top-20 z-40 flex flex-col gap-2 rounded-2xl p-2.5 backdrop-blur-md border text-xs sm:left-6 sm:top-6 sm:flex-row sm:items-center sm:gap-3 transition-colors duration-1000 ${panelBg}`}>
        <span className={`font-bold ${panelLabelColor}`}>Ambient Light:</span>
        <div className="flex gap-1">
          {(["day", "dusk", "night"] as const).map((t) => {
            const isActive = tod === t;
            let btnClass = "";
            if (isActive) {
              btnClass = isDarkBg 
                ? "bg-surface-shimmer text-abyss" 
                : "bg-foreground text-surface-shimmer";
            } else {
              btnClass = isDarkBg
                ? "bg-surface-shimmer/10 text-surface-shimmer hover:bg-surface-shimmer/25"
                : "bg-foreground/10 text-foreground hover:bg-foreground/20";
            }
            return (
              <button
                key={t}
                type="button"
                onClick={() => handleTodChange(t)}
                className={`rounded-full px-2.5 py-1 font-bold transition-all capitalize focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-glow cursor-pointer ${btnClass}`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* animated caustic light patterns */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            viewBox="0 0 400 400"
            preserveAspectRatio="none"
            className="caustics absolute inset-0 h-full w-full"
            style={{ animationDelay: `${i * -6}s`, opacity: 0.5 - i * 0.12 }}
          >
            <filter id={`turb${i}`}>
              <feTurbulence type="fractalNoise" baseFrequency={`${0.012 + i * 0.006} ${0.03 + i * 0.01}`} numOctaves="2" seed={i * 7 + 3} />
              <feColorMatrix values="0 0 0 0 0.85 0 0 0 0 0.99 0 0 0 0 1 0 0 0 -1.4 0.75" />
            </filter>
            <rect width="400" height="400" filter={`url(#turb${i})`} />
          </svg>
        ))}
      </div>

      {/* parallax fish schools */}
      {[
        { x: bgX, top: "22%", size: "h-6", n: 7, color: "#bfe9ff", fin: "#8ed4f5" },
        { x: midX, top: "58%", size: "h-10", n: 5, color: "#ffd08a", fin: "#ffab5e" },
        { x: fgX, top: "78%", size: "h-16", n: 3, color: "#ff9f7d", fin: "#f57a5a" },
      ].map((layer, li) => (
        <motion.div
          key={li}
          aria-hidden={li > 0}
          style={{ x: reduced ? 0 : layer.x }}
          className="pointer-events-none absolute left-0 flex w-[160%] items-center gap-[6vw]"
        >
          <div className="flex w-full items-center justify-around" style={{ marginTop: layer.top }}>
            {Array.from({ length: reduced ? 2 : layer.n }).map((_, i) => (
              <Fish
                key={i}
                body={layer.color}
                fin={layer.fin}
                label={li === 0 ? "A school of small fish drifting past" : ""}
                className={`${layer.size} w-auto ${reduced ? "" : "buoyant"}`}
              />
            ))}
          </div>
        </motion.div>
      ))}

      <motion.div style={{ y: reduced ? 0 : titleY }} className="relative z-10 mx-auto max-w-3xl pl-24 pr-6 pt-24 text-left sm:text-center sm:pl-48 sm:pr-6">
        <p className={`mb-3 text-xs sm:text-sm font-bold tracking-[0.35em] uppercase transition-colors duration-1000 ${taglineColor}`}>
          {tod === "night" ? "Moonlit water" : tod === "dusk" ? "Golden hour water" : "Sunlit water"}
        </p>
        <h1 className={`zone-heading transition-colors duration-1000 ${titleColor}`}>The Tide Pool</h1>
        <p className={`mx-auto mt-5 max-w-xl text-sm sm:text-base transition-colors duration-1000 ${descColor}`}>
          A slow dive with Blip the jellyfish — from bright shallows, past the reef, over the
          drop-off, down into the glowing deep. Scroll to descend.
        </p>
        <a
          href="#reef"
          className="glass-pod mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-bold text-foreground transition-transform hover:scale-105"
        >
          Dive in ↓
        </a>
      </motion.div>
    </section>
  );
}