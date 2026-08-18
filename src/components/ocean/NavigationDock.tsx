import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { plink } from "@/lib/ocean-audio";

const ZONES = [
  { id: "shallows", label: "Shallows", depth: 0, icon: "☀️" },
  { id: "reef", label: "The Reef", depth: 200, icon: "🪸" },
  { id: "tank", label: "Tide Pool", depth: 800, icon: "🧪" },
  { id: "dropoff", label: "Drop-Off", depth: 2000, icon: "🕳️" },
  { id: "deep", label: "Deep Sea", depth: 4000, icon: "🌌" },
] as const;

export function NavigationDock() {
  const [activeZone, setActiveZone] = useState<string>("shallows");
  const [currentDepth, setCurrentDepth] = useState<number>(0);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      // Interpolate depth based on progress (0m at shallows to 4000m at deep)
      setCurrentDepth(Math.round(progress * 4000));

      // Determine active zone based on position
      const viewportMiddle = scrollY + window.innerHeight / 2;
      let active: string = ZONES[0].id;

      for (const zone of ZONES) {
        const el = document.getElementById(zone.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollY;
          if (viewportMiddle >= top) {
            active = zone.id;
          }
        }
      }
      setActiveZone(active);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Init values
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToZone = (id: string) => {
    plink(1.1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 sm:top-1/2 sm:-translate-y-1/2 z-50 flex flex-row sm:flex-col items-center gap-3 sm:gap-4 select-none">
      {/* Live Depth Indicator Bubble */}
      <motion.div
        layout
        className="glass-pod flex flex-col items-center justify-center rounded-2xl px-2.5 py-1 sm:py-1.5 text-center text-xs font-bold text-surface-shimmer shadow-lg"
        style={{
          boxShadow: "0 0 20px rgba(140,240,255,0.2)",
        }}
      >
        <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-teal-glow opacity-80">Depth</span>
        <motion.span key={currentDepth} className="font-mono text-xs sm:text-sm">
          {currentDepth}m
        </motion.span>
      </motion.div>

      {/* Bubble Navigation Container */}
      <div className="glass-pod flex flex-row sm:flex-col items-center gap-2 sm:gap-3 rounded-full px-3 py-2 sm:px-2 sm:py-4">
        {ZONES.map((zone) => {
          const isActive = activeZone === zone.id;
          return (
            <div
              key={zone.id}
              className="relative flex items-center justify-center"
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
            >
              {/* Tooltip text */}
              <AnimatePresence>
                {hoveredZone === zone.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="absolute bottom-full mb-3 sm:bottom-auto sm:right-full sm:mr-3 sm:mb-0 whitespace-nowrap rounded-lg bg-abyss/85 px-3 py-1 text-xs font-bold text-surface-shimmer pointer-events-none"
                  >
                    {zone.label} <span className="font-mono text-[10px] text-teal-glow">({zone.depth}m)</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bubbly Link Button */}
              <motion.button
                type="button"
                onClick={() => scrollToZone(zone.id)}
                aria-label={`Scroll to ${zone.label}`}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className={`relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full text-xs sm:text-base border transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow ${
                  isActive
                    ? "bg-teal-glow border-teal-glow text-abyss shadow-[0_0_15px_var(--teal-glow)]"
                    : "bg-surface-shimmer/10 border-surface-shimmer/20 text-surface-shimmer hover:bg-surface-shimmer/20"
                }`}
              >
                <span>{zone.icon}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeGlow"
                    className="absolute -inset-1 rounded-full border border-teal-glow opacity-65 animate-pulse"
                    transition={{ type: "spring", stiffness: 45, damping: 15 }}
                  />
                )}
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
