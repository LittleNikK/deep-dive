import { useState } from "react";
import { motion } from "motion/react";
import { Anemone, Coral, Fish } from "../SeaLife";

const TRAITS = [
  { name: "Interfaces", note: "React + TypeScript, built to feel handmade.", color: "#ffb3c7" },
  { name: "Motion", note: "Buoyant easing, springs, scroll choreography.", color: "#ffd08a" },
  { name: "Illustration", note: "Flat-cute SVG creatures, drawn in code.", color: "#a7e8c6" },
  { name: "Systems", note: "Design tokens that keep a scene coherent.", color: "#bfa8ff" },
];

/** Zone 2 — the reef: pastel coral, swaying anemones, skills as reef creatures. */
export function Reef() {
  const [poked, setPoked] = useState<string | null>(null);

  return (
    <section
      id="reef"
      aria-label="The reef — about and skills"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.7_0.12_205)] via-[oklch(0.62_0.12_210)] to-[oklch(0.5_0.11_220)] py-28"
    >
      {/* dimmer, more angled light rays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {[10, 34, 62, 84].map((left, i) => (
          <div
            key={left}
            className="current-drift-slow absolute -top-1/3 h-[170%] w-24 bg-gradient-to-b from-surface-shimmer/35 to-transparent blur-lg"
            style={{ left: `${left}%`, transform: `rotate(${14 + i * 3}deg)`, animationDelay: `${i * -4}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl pl-24 pr-6 sm:pl-44">
        <h2 className="zone-heading text-surface-shimmer">The Reef</h2>
        <p className="mt-4 max-w-2xl text-sm sm:text-base font-semibold text-surface-shimmer/85 sm:text-lg">
          I'm a designer-developer who builds web experiences that behave like living places. The
          reef is where the craft lives — poke a coral cluster to see what it does.
        </p>

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAITS.map((t) => (
            <li key={t.name}>
              <motion.button
                type="button"
                onFocus={() => setPoked(t.name)}
                onBlur={() => setPoked(null)}
                onHoverStart={() => setPoked(t.name)}
                onHoverEnd={() => setPoked(null)}
                onClick={() => setPoked(t.name)}
                whileHover={{ rotate: [0, -4, 4, -2, 0], scale: 1.04 }}
                transition={{ type: "spring", stiffness: 55, damping: 14 }}
                className="glass-pod w-full rounded-[2rem] p-5 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
              >
                <Coral
                  color={poked === t.name ? "#fff2c9" : t.color}
                  label={`Coral cluster representing ${t.name}`}
                  className="current-drift h-28 w-auto"
                />
                <h3 className="mt-3 text-lg font-bold text-surface-shimmer">{t.name}</h3>
                <p className="mt-1 text-sm font-semibold text-surface-shimmer/80">{t.note}</p>
              </motion.button>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 flex w-full items-end justify-between px-4">
        <Anemone label="A swaying anemone" className="h-40 w-auto opacity-90" />
        <Fish body="#ffb27a" fin="#ffffff" label="A curious clownfish" className="current-drift mb-24 h-12 w-auto" />
        <Coral color="#a7e8c6" label="Soft coral" className="current-drift-slow h-44 w-auto opacity-90" />
        <Fish body="#ff9f5c" fin="#ffffff" label="A curious clownfish" className="current-drift mb-40 h-10 w-auto" />
        <Anemone label="A swaying anemone" className="h-32 w-auto opacity-80" />
      </div>
    </section>
  );
}