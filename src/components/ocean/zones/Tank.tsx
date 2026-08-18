import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Anemone, Crab, Fish, Octopus } from "../SeaLife";
import { plink } from "@/lib/ocean-audio";

type Reaction = { key: number; variant: number };

function useReaction() {
  const [r, setR] = useState<Reaction>({ key: 0, variant: 0 });
  const fire = useCallback((variants: number) => {
    setR((p) => ({ key: p.key + 1, variant: Math.floor(Math.random() * variants) }));
    plink(0.8 + Math.random() * 0.6);
  }, []);
  return [r, fire] as const;
}

/** Zone 3 — the interactive tank. Every creature has 2–3 distinct reactions. */
export function Tank() {
  const [crab, pokeCrab] = useReaction();
  const [fish, pokeFish] = useReaction();
  const [anemOpen, setAnemOpen] = useState(true);
  const [anemKey, setAnemKey] = useState(0);
  const [octo, pokeOcto] = useReaction();
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number }[]>([]);

  const popBubble = (id: number) => {
    setBubbles((b) => b.filter((x) => x.id !== id));
    plink(1.6);
  };

  const spawnBubbles = () => {
    setBubbles(
      Array.from({ length: 5 }, (_, i) => ({
        id: Date.now() + i,
        x: 10 + Math.random() * 80,
        y: 20 + Math.random() * 60,
      })),
    );
  };

  const crabX = [[-90, 70], [80, -60], [-40, 120]][crab.variant % 3]!;
  const fishPath = [
    { x: [0, 160, 0], y: [0, -40, 0] },
    { x: [0, -140, 0], y: [0, 30, 0] },
    { x: [0, 80, -60, 0], y: [0, -70, -20, 0] },
  ][fish.variant % 3]!;

  return (
    <section
      id="tank"
      aria-label="The tide pool tank — interactive playground"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.5_0.11_220)] via-[oklch(0.42_0.1_228)] to-[oklch(0.34_0.09_238)] py-28"
    >
      <div className="relative z-10 mx-auto max-w-5xl pl-24 pr-6 sm:pl-44">
        <h2 className="zone-heading text-surface-shimmer">The Tide Pool Tank</h2>
        <p className="mt-4 max-w-2xl text-sm sm:text-base font-semibold text-surface-shimmer/85">
          Tap anywhere in the tank. The crab scuttles, the fish darts off and loops back, the
          anemone flinches shut, and someone shy hides behind the rock. Buttons are keyboard
          operable — tab in and press Enter.
        </p>

        <div className="glass-pod relative mt-10 h-[26rem] overflow-hidden rounded-[2.5rem] sm:h-[30rem]">
          <button
            type="button"
            onClick={spawnBubbles}
            aria-label="Stir the water to release bubbles you can pop"
            className="absolute inset-0 h-full w-full cursor-pointer bg-gradient-to-b from-[oklch(0.55_0.1_215)]/40 to-[oklch(0.3_0.09_240)]/60"
          />

          {/* poppable bubbles */}
          <AnimatePresence>
            {bubbles.map((b) => (
              <motion.button
                key={b.id}
                type="button"
                aria-label="Pop this bubble"
                onClick={() => popBubble(b.id)}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1, y: [-4, -18, -4] }}
                exit={{ opacity: 0, scale: 1.8 }}
                transition={{ y: { repeat: Infinity, duration: 4, ease: "easeInOut" }, duration: 0.5 }}
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
                className="absolute h-10 w-10 rounded-full border-2 border-surface-shimmer/70 bg-surface-shimmer/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
              />
            ))}
          </AnimatePresence>

          {/* rock + octopus */}
          <div className="absolute bottom-0 left-2 sm:left-6 h-28 w-40 sm:h-40 sm:w-56">
            <motion.div
              key={`o-${octo.key}`}
              initial={{ y: 60, opacity: 0, rotate: -6 }}
              animate={
                octo.variant === 0
                  ? { y: -6, opacity: 1, rotate: 0 }
                  : octo.variant === 1
                    ? { y: [-10, 6, -10], opacity: 1, x: [0, 14, 0] }
                    : { y: -14, opacity: 1, scale: [1, 1.12, 1] }
              }
              transition={{ type: "spring", stiffness: 45, damping: 16 }}
              className="absolute bottom-10 left-10 w-16 sm:bottom-16 sm:left-16 sm:w-24"
            >
              <Octopus className="w-full" />
            </motion.div>
            <button
              type="button"
              onClick={() => pokeOcto(3)}
              aria-label="Peek behind the rock"
              className="absolute bottom-0 left-0 h-20 w-36 sm:h-28 sm:w-52 rounded-t-[4rem] sm:rounded-t-[6rem] bg-[oklch(0.36_0.04_250)] focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
            />
          </div>

          {/* anemone */}
          <button
            type="button"
            onClick={() => {
              if (anemOpen) {
                setAnemOpen(false);
                setAnemKey((k) => k + 1);
                plink(0.7);
                setTimeout(() => {
                  setAnemOpen(true);
                }, 1500);
              }
            }}
            aria-label="Touch the anemone"
            className="absolute bottom-2 right-2 sm:right-10 w-24 sm:w-36 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
          >
            <Anemone key={`a-${anemKey}`} open={anemOpen} label="An anemone that retracts when touched and slowly reopens" className="w-full" />
          </button>

          {/* crab */}
          <motion.button
            type="button"
            onClick={() => pokeCrab(3)}
            aria-label="Startle the crab"
            key={`c-${crab.key}`}
            animate={{ x: [0, crabX[0]!, crabX[1]!, 0], rotate: [0, -8, 8, 0] }}
            transition={{ duration: 2.2, ease: [0.2, 0.9, 0.2, 1] }}
            className="absolute bottom-6 left-1/2 w-16 sm:w-24 -ml-8 sm:-ml-12 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
          >
            <Crab className="w-full" />
          </motion.button>

          {/* darting fish */}
          <motion.button
            type="button"
            onClick={() => pokeFish(3)}
            aria-label="Spook the fish"
            key={`f-${fish.key}`}
            animate={fishPath}
            transition={{ duration: 2.6, ease: "easeInOut" }}
            className="absolute top-16 left-1/3 w-16 sm:w-24 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
          >
            <Fish body="#ffd08a" fin="#ffab5e" label="A fish that darts away and circles back" className="w-full" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}