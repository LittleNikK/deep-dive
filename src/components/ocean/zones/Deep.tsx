import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { Jellyfish, } from "../Jellyfish";
import { TreasureChest } from "../SeaLife";

const FIELDS = [
  { id: "name", label: "Your name", type: "text", placeholder: "Coral Reeves" },
  { id: "email", label: "Your email", type: "email", placeholder: "hello@tidepool.sea" },
] as const;

const COINS = [
  { x: -34, y: -60, r: 180, c: "#f0c96b" },
  { x: 30, y: -72, r: -160, c: "#bff3ff" },
  { x: 4, y: -92, r: 220, c: "#ffd2f0" },
  { x: -52, y: -40, r: -120, c: "#ffe9a8" },
  { x: 50, y: -46, r: 140, c: "#9be8ff" },
  { x: 16, y: -54, r: -200, c: "#f0c96b" },
] as const;

/** Zone 5 — the deep sea: bioluminescence, glowing contact bottle, chest easter egg. */
export function Deep() {
  const [filled, setFilled] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState("");
  const [chestOpen, setChestOpen] = useState(false);
  const [found, setFound] = useState(false);
  const [hintOn, setHintOn] = useState(false);
  const chestRef = useRef<HTMLDivElement | null>(null);
  
  const [submitted, setSubmitted] = useState(false);
  const [animating, setAnimating] = useState(false);

  const trackProximity = (e: React.PointerEvent) => {
    const el = chestRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setHintOn(Math.hypot(dx, dy) < 320);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setAnimating(true);
    toast.success("Your message is sealed in the bottle and floating up! 🍾");
    setTimeout(() => {
      setAnimating(false);
    }, 4500);
  };

  return (
    <section
      id="deep"
      aria-label="The deep sea — contact"
      onPointerMove={trackProximity}
      onPointerLeave={() => setHintOn(false)}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.19_0.06_252)] via-[oklch(0.13_0.05_260)] to-[oklch(0.09_0.04_265)] py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[
          { l: "12%", t: "22%", c: "var(--teal-glow)" },
          { l: "78%", t: "34%", c: "var(--violet-glow)" },
          { l: "44%", t: "72%", c: "var(--electric)" },
        ].map((g) => (
          <div
            key={g.l}
            className="bio-glow absolute h-64 w-64 rounded-full blur-3xl opacity-40"
            style={{ left: g.l, top: g.t, background: g.c }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl pl-24 pr-6 sm:pl-44">
        <h2 className="zone-heading text-teal-glow">The Deep Sea</h2>
        <p className="mt-4 max-w-2xl text-sm sm:text-base font-semibold text-surface-shimmer/70">
          The pressure is real down here and so is the glow. Send a message up in a bottle — each
          field lights as you fill it.
        </p>

        <AnimatePresence mode="wait">
          {!submitted && (
            <motion.form
              key="form"
              onSubmit={handleFormSubmit}
              exit={{ opacity: 0, y: -20 }}
              className="glass-pod mt-12 space-y-5 rounded-[2.5rem] p-7"
              style={{ boxShadow: "0 0 70px -20px color-mix(in oklab, var(--teal-glow) 55%, transparent)" }}
            >
              {FIELDS.map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="text-sm font-bold text-teal-glow">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    onChange={(e) => setFilled((p) => ({ ...p, [f.id]: e.target.value.length > 1 }))}
                    className="mt-2 w-full rounded-2xl border border-input bg-abyss/60 px-4 py-3 text-surface-shimmer placeholder:text-surface-shimmer/35 focus:outline-none"
                    style={
                      filled[f.id]
                        ? { boxShadow: "0 0 0 2px var(--teal-glow), 0 0 24px -2px var(--teal-glow)" }
                        : undefined
                    }
                  />
                </div>
              ))}
              <div>
                <label htmlFor="msg" className="text-sm font-bold text-teal-glow">
                  Your message
                </label>
                <textarea
                  id="msg"
                  name="msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what you'd like to build..."
                  className="mt-2 w-full rounded-2xl border border-input bg-abyss/60 px-4 py-3 text-surface-shimmer placeholder:text-surface-shimmer/35 focus:outline-none"
                  style={
                    message.length > 2
                      ? { boxShadow: "0 0 0 2px var(--violet-glow), 0 0 24px -2px var(--violet-glow)" }
                      : undefined
                  }
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 50, damping: 16 }}
                className="bio-glow w-full rounded-full bg-electric px-6 py-3 text-base font-bold text-abyss cursor-pointer"
              >
                Send it up ↑
              </motion.button>
            </motion.form>
          )}

          {submitted && animating && (
            <motion.div
              key="animating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative mt-12 flex h-80 flex-col items-center justify-center overflow-hidden rounded-[2.5rem] glass-pod"
            >
              {/* Floating bottle */}
              <motion.div
                initial={{ y: 220, opacity: 0.1, scale: 0.6, rotate: 10 }}
                animate={{
                  y: -300,
                  opacity: [0, 1, 1, 0],
                  scale: [0.6, 1.1, 1.1, 0.7],
                  rotate: [10, -10, 15, -5, 10],
                }}
                transition={{ duration: 4.2, ease: "easeInOut" }}
                className="absolute"
              >
                <BottleSVG className="h-44 w-auto drop-shadow-[0_0_25px_var(--teal-glow)]" />
              </motion.div>

              {/* Bubbly background trail for bottle */}
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ x: (Math.random() - 0.5) * 80, y: 180, scale: 0.2 + Math.random() * 0.5, opacity: 0.8 }}
                  animate={{
                    y: -220,
                    x: (Math.random() - 0.5) * 120,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 2.2 + Math.random() * 1.5,
                    delay: i * 0.2,
                    ease: "easeOut",
                    repeat: Infinity,
                  }}
                  className="absolute h-3 w-3 rounded-full border border-teal-glow/50 bg-teal-glow/10"
                />
              ))}

              <p className="z-10 mt-44 font-bold text-teal-glow animate-pulse">Releasing bottle into the current...</p>
            </motion.div>
          )}

          {submitted && !animating && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-pod mt-12 flex flex-col items-center justify-center p-8 text-center rounded-[2.5rem]"
              style={{ boxShadow: "0 0 70px -20px color-mix(in oklab, var(--teal-glow) 55%, transparent)" }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-glow/20 border border-teal-glow/40 text-3xl">
                🍾
              </div>
              <h3 className="mt-4 text-2xl font-bold text-teal-glow">Safe Travels!</h3>
              <p className="mt-2 max-w-sm text-sm font-semibold text-surface-shimmer/85">
                Your bottle has floated past the drop-off and reef, and is drifting safely on the surface waves. I'll read it soon!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                  setFilled({});
                }}
                className="mt-6 rounded-full bg-electric px-6 py-2.5 text-sm font-bold text-abyss cursor-pointer"
              >
                Send Another Bottle
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 flex items-end justify-between gap-4">
          <div className="buoyant w-20 sm:w-28">
            <Jellyfish glow title="Blip glowing in the deep water" className="w-full" />
          </div>
          <AnimatePresence>
            {hintOn && !chestOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ type: "spring", stiffness: 40, damping: 18 }}
                className="pointer-events-none ml-auto mb-2 hidden items-center gap-2 sm:flex"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-teal-glow/70">
                  X marks the spot
                </p>
                <svg
                  viewBox="0 0 120 60"
                  role="img"
                  aria-label="A faded treasure map hint with a dashed trail leading to an X"
                  className="w-28 text-teal-glow/60"
                >
                  <title>A faded treasure map hint with a dashed trail leading to an X</title>
                  <motion.path
                    d="M6 46C26 46 30 12 56 14s26 28 52 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="5 8"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                  <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                    <path d="M102 32l12 12M114 32l-12 12" />
                  </g>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chestRef} className="relative w-20 sm:w-28 shrink-0">
            <AnimatePresence>
              {chestOpen && (
                <>
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 0.6, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={{ type: "spring", stiffness: 40, damping: 18 }}
                    className="pointer-events-none absolute -inset-8 rounded-full blur-2xl"
                    style={{ background: "radial-gradient(circle, #ffe9a8 0%, transparent 70%)" }}
                  />
                  {COINS.map((c, i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                      animate={{ opacity: [0, 1, 1, 0], x: c.x, y: c.y, scale: 1, rotate: c.r }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2.6, delay: i * 0.12, ease: "easeOut" }}
                      className="pointer-events-none absolute left-1/2 top-2 h-2.5 w-2.5 rounded-full"
                      style={{ background: c.c, boxShadow: `0 0 10px ${c.c}` }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>
            <motion.button
              type="button"
              onClick={() => {
                const next = !chestOpen;
                setChestOpen(next);
                if (next) {
                  setFound(true);
                  toast("You found the sunken chest! 🪙", {
                    description: "Sea glass, one pearl, and a thank-you for diving all the way down.",
                  });
                }
              }}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.95 }}
              animate={chestOpen ? { rotate: [0, -3, 3, 0] } : { y: [0, -3, 0] }}
              transition={
                chestOpen
                  ? { duration: 0.6 }
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
              aria-label={chestOpen ? "Close the hidden treasure chest" : "Open the hidden treasure chest"}
              aria-pressed={chestOpen}
              className={`relative w-20 sm:w-28 rounded-xl transition-opacity focus:opacity-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow ${
                chestOpen || found ? "opacity-100" : "opacity-25 hover:opacity-100"
              }`}
            >
              <TreasureChest open={chestOpen} className="w-full" />
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {chestOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 45, damping: 18 }}
              role="status"
              className="bio-glow mx-auto mt-8 max-w-md rounded-3xl border border-teal-glow/40 bg-[oklch(0.16_0.05_258)]/80 px-6 py-5 text-center"
            >
              <p className="text-lg font-bold text-teal-glow">Deep-sea treasure unlocked</p>
              <p className="mt-2 text-sm font-semibold text-surface-shimmer/75">
                Two centuries of silt, three pieces of sea glass, one stubborn pearl — and proof
                you're the kind of visitor who reads all the way to the bottom. Blip is impressed.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-14 text-center text-xs font-semibold tracking-[0.3em] text-surface-shimmer/40 uppercase">
          The Tide Pool · surface safely
        </p>
      </div>
    </section>
  );
}

function BottleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 200" className={className} fill="none">
      {/* Cork */}
      <rect x="42" y="10" width="16" height="15" rx="3" fill="#b0845a" />
      {/* Neck */}
      <path d="M38 25 h24 v40 h-24 z" fill="rgba(140,240,255,0.25)" stroke="rgba(140,240,255,0.6)" strokeWidth="3" />
      {/* Bottle Body */}
      <path d="M38 65 c -15 10, -23 25, -23 45 v 65 c 0 12, 10 20, 20 20 h 30 c 10 0, 20 -8, 20 -20 v -65 c 0 -20, -8 -35, -23 -45 z" fill="rgba(140,240,255,0.2)" stroke="rgba(140,240,255,0.6)" strokeWidth="3" />
      {/* Scroll of paper inside */}
      <rect x="35" y="100" width="30" height="60" rx="4" transform="rotate(-15 50 130)" fill="#ffecd1" stroke="#cfa87b" strokeWidth="2.5" />
      <line x1="42" y1="120" x2="58" y2="115" stroke="#cfa87b" strokeWidth="2" transform="rotate(-15 50 130)" />
      <line x1="42" y1="135" x2="58" y2="130" stroke="#cfa87b" strokeWidth="2" transform="rotate(-15 50 130)" />
      {/* Light highlights inside glass */}
      <path d="M22 100 q 5 -20 10 -25" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
      <path d="M78 140 v 20" stroke="white" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
    </svg>
  );
}