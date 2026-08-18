import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Fish, Ray } from "../SeaLife";

const PROJECTS = [
  { id: "kelp-atlas", title: "Kelp Atlas", note: "A scroll-driven field guide to coastal forests.", tag: "Interactive story" },
  { id: "tidewatch", title: "Tidewatch", note: "Realtime tide charts with a hand-drawn feel.", tag: "Data viz" },
  { id: "anemone-ui", title: "Anemone UI", note: "A springy component kit that reacts to touch.", tag: "Design system" },
  { id: "lantern-fish", title: "Lantern Fish", note: "A tiny bioluminescent audio toy for the browser.", tag: "Playground" },
];

/** Zone 4 — the drop-off: darker water, projects resting in seafloor crevices. */
export function DropOff() {
  return (
    <section
      id="dropoff"
      aria-label="The drop-off — projects"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.34_0.09_238)] via-[oklch(0.26_0.08_244)] to-[oklch(0.19_0.06_252)] py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {[24, 68].map((left, i) => (
          <div
            key={left}
            className="current-drift-slow absolute -top-1/4 h-[150%] w-16 bg-gradient-to-b from-surface-shimmer/14 to-transparent blur-2xl"
            style={{ left: `${left}%`, transform: `rotate(${20 + i * 5}deg)` }}
          />
        ))}
        <motion.div
          initial={{ x: "-30%" }}
          animate={{ x: "120%" }}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          className="absolute top-[18%] w-56 text-[oklch(0.22_0.05_250)]"
        >
          <Ray className="w-full" />
        </motion.div>
        <motion.div
          initial={{ x: "110%" }}
          animate={{ x: "-30%" }}
          transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
          className="absolute top-[62%] w-40 opacity-40"
        >
          <Fish body="oklch(0.24 0.05 250)" fin="oklch(0.2 0.05 250)" label="A large silhouetted fish in the distance" className="w-full" />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl pl-24 pr-6 sm:pl-44">
        <h2 className="zone-heading text-surface-shimmer">The Drop-Off</h2>
        <p className="mt-4 max-w-2xl text-sm sm:text-base font-semibold text-surface-shimmer/70">
          Past the reef the floor falls away. Work rests down here in the crevices — it rises into
          the light as you pass. Click any card to explore.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Link
              key={p.title}
              to="/projects/$id"
              params={{ id: p.id }}
              className="block focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow rounded-[2rem] overflow-hidden"
            >
              <motion.article
                initial={{ opacity: 0, y: 70, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{ scale: 1.03, rotate: i % 2 ? -1 : 1 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 45, damping: 15, delay: i * 0.04 }}
                className="glass-pod rounded-[2rem] p-6 h-full text-left cursor-pointer"
              >
                <span className="text-xs font-bold tracking-[0.28em] text-teal-glow uppercase">{p.tag}</span>
                <h3 className="mt-2 text-2xl font-bold text-surface-shimmer flex items-center justify-between">
                  <span>{p.title}</span>
                  <span className="text-sm font-bold text-teal-glow opacity-80 group-hover:opacity-100 transition-opacity">Explore →</span>
                </h3>
                <p className="mt-2 text-sm font-semibold text-surface-shimmer/75">{p.note}</p>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}