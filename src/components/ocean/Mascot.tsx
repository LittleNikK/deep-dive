import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from "motion/react";
import { Jellyfish } from "./Jellyfish";
import { plink } from "@/lib/ocean-audio";

const LINES = [
  { at: 0, text: "Hi! I'm Blip. Ready to dive? Just keep scrolling down." },
  { at: 0.2, text: "The reef! Hover the coral — they're ticklish." },
  { at: 0.42, text: "Tap inside the tide pool tank. Something's hiding." },
  { at: 0.64, text: "It's getting dark... treasures rest down here." },
  { at: 0.85, text: "The deep! I glow here. Say hello before you surface." },
];

const BOOPS = [
  "Boop! That tickles! 🪼",
  "Did you know 95% of my body is just water? 💧",
  "Wobble wobble... wheee! 🌊",
  "Keep scrolling, adventure awaits! 🤿",
  "Hey! Don't poke my bells! 😂",
  "I'm glowing! Do you like my bioluminescence? ✨",
];

/** Blip swims alongside the scroll, bobbing and reacting to scroll speed. */
export function Mascot() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const velocity = useVelocity(scrollYProgress);
  const smoothVel = useSpring(velocity, { stiffness: 40, damping: 22, mass: 1.4 });

  const rawY = useTransform(scrollYProgress, [0, 1], ["14vh", "62vh"]);
  const y = useSpring(rawY, { stiffness: 28, damping: 20, mass: 1.6 });
  const rawX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["4vw", "9vw", "3vw", "10vw", "5vw"]);
  const x = useSpring(rawX, { stiffness: 22, damping: 22, mass: 2 });
  const tilt = useTransform(smoothVel, [-1.4, 0, 1.4], [16, 0, -16]);
  const squish = useTransform(smoothVel, [-1.4, 0, 1.4], [1.12, 1, 0.9]);

  const [depthLine, setDepthLine] = useState(LINES[0]!.text);
  const [activeLine, setActiveLine] = useState(LINES[0]!.text);
  const [deep, setDeep] = useState(false);
  const [boopIndex, setBoopIndex] = useState(-1);
  const [spin, setSpin] = useState(0);

  // Scroll logic for dialog
  useEffect(() => {
    return scrollYProgress.on("change", (p) => {
      const match = [...LINES].reverse().find((l) => p >= l.at);
      if (match) {
        setDepthLine(match.text);
        // Only set active line from scroll if we aren't currently showing a boop comment
        if (boopIndex === -1) {
          setActiveLine(match.text);
        }
      }
      setDeep(p > 0.72);
    });
  }, [scrollYProgress, boopIndex]);

  // Boop timeout resetter
  useEffect(() => {
    if (boopIndex === -1) return;
    const timeout = setTimeout(() => {
      setBoopIndex(-1);
      setActiveLine(depthLine);
    }, 3000);
    return () => clearTimeout(timeout);
  }, [boopIndex, depthLine]);

  const handleMascotPoke = () => {
    plink(1.4 + Math.random() * 0.4);
    setSpin((prev) => prev + 360);
    const nextIdx = Math.floor(Math.random() * BOOPS.length);
    setBoopIndex(nextIdx);
    setActiveLine(BOOPS[nextIdx]!);
  };

  return (
    <motion.div
      aria-live="polite"
      style={reduced ? { top: "16vh", left: "5vw" } : { top: y, left: x, rotate: tilt }}
      className="pointer-events-none fixed z-[45] flex items-start gap-2.5 sm:gap-3"
    >
      <motion.button
        type="button"
        onClick={handleMascotPoke}
        aria-label="Poke Blip the jellyfish mascot for a reaction"
        style={{ scaleY: reduced ? 1 : squish }}
        animate={reduced ? {} : { rotate: spin }}
        transition={{ type: "spring", stiffness: 45, damping: 14 }}
        className={`pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow rounded-full ${reduced ? "" : "buoyant"}`}
      >
        <Jellyfish glow={deep} className="h-24 w-18 sm:h-32 sm:w-24 md:h-44 md:w-32" />
      </motion.button>

      <motion.p
        key={activeLine}
        initial={{ opacity: 0, y: 12, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
        className={`glass-pod mt-2 sm:mt-4 max-w-[9rem] sm:max-w-[15rem] rounded-3xl rounded-bl-sm px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-foreground ${
          boopIndex !== -1 ? "block" : "hidden sm:block"
        }`}
      >
        {activeLine}
      </motion.p>
    </motion.div>
  );
}