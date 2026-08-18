import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { plink } from "@/lib/ocean-audio";
import { ArrowLeft, Moon, Sun, Volume2, Compass, Waves } from "lucide-react";

// Project metadata
const PROJECTS_DATA = {
  "kelp-atlas": {
    title: "Kelp Atlas",
    tag: "Interactive Story",
    description: "A scroll-driven field guide to coastal kelp forests, exploring marine ecosystems layer by layer.",
    details: "Kelp forests are some of the most dynamic ecosystems on Earth. This Atlas visualizes the three primary vertical layers of the kelp forest: the Canopy, the Understory, and the Forest Floor. Dive into each layer to discover the unique organisms that call it home.",
  },
  "tidewatch": {
    title: "Tidewatch",
    tag: "Data Viz",
    description: "Realtime tide charts and lunar cycles with a hand-drawn, watercolor feel.",
    details: "Tides are driven by the gravitational pull of the moon and sun. This prototype demonstrates how lunar phases create Spring tides (strong, tall waves) and Neap tides (weak, gentle waves). Drag the selectors to observe the gravitational fluid simulator.",
  },
  "anemone-ui": {
    title: "Anemone UI",
    tag: "Design System",
    description: "A playful, spring-loaded React component kit designed to mimic underwater buoyancy and drag.",
    details: "Most web UIs are rigid. Anemone UI brings components to life using physical spring simulations, giving interfaces a squishy, buoyant, organic feel. Click, hover, and drag these components to feel the tension.",
  },
  "lantern-fish": {
    title: "Lantern Fish",
    tag: "Playground",
    description: "A tiny bioluminescent audio toy: click to summon glowing fish and synthesize deep-sea music.",
    details: "In the pitch-black abyss, light is a language. Tap inside the dark zone to summon glowing lantern fish. Each fish wiggles, shines, and plays a specific musical frequency based on the depth it is summoned at.",
  },
} as const;

type ProjectId = keyof typeof PROJECTS_DATA;

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const id = params.id as ProjectId;
    if (!PROJECTS_DATA[id]) {
      throw notFound();
    }
    return PROJECTS_DATA[id];
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { id } = Route.useParams();
  const data = PROJECTS_DATA[id as ProjectId];

  return (
    <main className="min-h-screen bg-abyss text-surface-shimmer font-sans overflow-x-hidden">
      {/* Decorative background glow */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-teal-glow/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-violet-glow/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-12 md:py-20">
        {/* Navigation Header */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-teal-glow hover:text-teal-glow/85 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-glow rounded-md px-2 py-1"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tide Pool
        </Link>

        {/* Project Intro */}
        <div className="mt-8 md:mt-12">
          <span className="text-xs font-bold tracking-[0.28em] text-teal-glow uppercase">{data.tag}</span>
          <h1 className="mt-2 text-4xl md:text-6xl font-display font-extrabold text-surface-shimmer">{data.title}</h1>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-surface-shimmer/85">{data.description}</p>
        </div>

        {/* Prototype & Details Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Interactive Prototype Sandbox */}
          <div className="lg:col-span-8">
            <h2 className="text-sm font-bold tracking-widest text-teal-glow uppercase mb-4">Interactive Prototype</h2>
            <div className="glass-pod rounded-[2.5rem] border border-surface-shimmer/20 overflow-hidden shadow-2xl h-[28rem] md:h-[32rem] relative bg-abyss/80">
              {id === "kelp-atlas" && <KelpAtlasPrototype />}
              {id === "tidewatch" && <TidewatchPrototype />}
              {id === "anemone-ui" && <AnemoneUiPrototype />}
              {id === "lantern-fish" && <LanternFishPrototype />}
            </div>
          </div>

          {/* Project Details Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="glass-pod rounded-[2.5rem] p-6 border border-surface-shimmer/10 bg-surface-shimmer/5">
              <h3 className="text-lg font-bold text-teal-glow flex items-center gap-2">
                <Compass className="h-5 w-5" /> About the Craft
              </h3>
              <p className="mt-4 text-sm font-semibold text-surface-shimmer/75 leading-relaxed">
                {data.details}
              </p>
              <div className="mt-6 border-t border-surface-shimmer/10 pt-6 space-y-3 text-xs font-bold text-teal-glow/85">
                <div className="flex justify-between">
                  <span>Stack:</span>
                  <span className="text-surface-shimmer">React + Framer Motion</span>
                </div>
                <div className="flex justify-between">
                  <span>Rendering:</span>
                  <span className="text-surface-shimmer">Custom SVGs & Audio API</span>
                </div>
                <div className="flex justify-between">
                  <span>Theme:</span>
                  <span className="text-surface-shimmer">Living Ecosystem</span>
                </div>
              </div>
            </div>

            {/* Quick tips */}
            <div className="mt-6 p-4 rounded-2xl bg-teal-glow/5 border border-teal-glow/20 text-xs font-semibold text-teal-glow/90 flex gap-2">
              <span className="text-base">💡</span>
              <span>Click and interact with the panel on the left to test the live code sandbox!</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ----------------------------------------------------
// 1. KELP ATLAS INTERACTIVE FORESTS
// ----------------------------------------------------
const KELP_FOREST_LAYERS = [
  {
    id: "canopy",
    name: "The Canopy",
    depth: "0m – 8m",
    color: "from-[oklch(0.7_0.12_205)] to-[oklch(0.55_0.11_215)]",
    desc: "Sunlit surface layer. Giant kelp blades float here, supported by gas-filled bladders. Sea otters wrap themselves in the kelp to sleep.",
    fact: "🦦 Sea otters sleep wrapped in kelp so they don't drift away in currents.",
  },
  {
    id: "understory",
    name: "The Understory",
    depth: "8m – 22m",
    color: "from-[oklch(0.55_0.11_215)] to-[oklch(0.42_0.1_228)]",
    desc: "Dimmer midwater zone where schools of rockfish hide. Fronds block out much of the sunlight, creating a quiet cathedral-like forest.",
    fact: "🐟 Schools of fish use kelp forests as nurseries to hide from large predators.",
  },
  {
    id: "floor",
    name: "Forest Floor",
    depth: "22m – 40m",
    color: "from-[oklch(0.42_0.1_228)] to-[oklch(0.24_0.07_244)]",
    desc: "Dark seafloor where kelp holdfasts (root-like clutches) anchor to the rocks. Urchins, sea stars, and crabs scour the floor.",
    fact: "🪸 Sea urchins eat kelp holdfasts. If unchecked, they can destroy entire forests.",
  },
];

function KelpAtlasPrototype() {
  const [activeLayer, setActiveLayer] = useState<(typeof KELP_FOREST_LAYERS)[number]>(KELP_FOREST_LAYERS[0]!);

  const handleLayerSelect = (layer: typeof KELP_FOREST_LAYERS[number]) => {
    plink(0.95 + KELP_FOREST_LAYERS.indexOf(layer) * 0.15);
    setActiveLayer(layer);
  };

  return (
    <div className="absolute inset-0 flex flex-col h-full bg-gradient-to-b from-teal-950/20 to-blue-950/40">
      {/* Interactive Kelp Column */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left Side: Kelp SVG Column / Mobile top row */}
        <div className="w-full sm:w-1/3 border-b sm:border-b-0 sm:border-r border-surface-shimmer/10 relative flex flex-row sm:flex-col justify-start sm:justify-around p-3 sm:p-4 gap-2 sm:gap-0 overflow-x-auto sm:overflow-x-visible select-none shrink-0 scrollbar-none">
          {KELP_FOREST_LAYERS.map((layer) => {
            const isActive = activeLayer.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleLayerSelect(layer)}
                className={`w-[120px] sm:w-full shrink-0 rounded-2xl p-2 sm:p-2.5 text-left border transition-all focus:outline-none ${
                  isActive
                    ? "bg-teal-glow/20 border-teal-glow text-teal-glow shadow-md shadow-teal-glow/10"
                    : "bg-surface-shimmer/5 border-transparent text-surface-shimmer/60 hover:bg-surface-shimmer/10"
                }`}
              >
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">{layer.depth}</div>
                <div className="text-xs sm:text-sm font-bold mt-0.5">{layer.name}</div>
              </button>
            );
          })}

          {/* SVG Kelp Forest stalk */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 top-0 w-2.5 bg-gradient-to-b from-emerald-600 to-amber-800/80 -z-10 rounded-full opacity-60 hidden sm:block">
            {/* Animated Kelp leaves */}
            {[20, 45, 70].map((top, idx) => (
              <motion.svg
                key={idx}
                viewBox="0 0 50 30"
                style={{ top: `${top}%`, left: idx % 2 === 0 ? "70%" : "-150%" }}
                animate={{ rotate: idx % 2 === 0 ? [0, 8, -4, 0] : [0, -8, 4, 0] }}
                transition={{ duration: 6 + idx, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-12 h-auto text-emerald-600 fill-current opacity-85 cursor-pointer hover:text-teal-glow"
                onClick={() => {
                  plink(1.3);
                  setActiveLayer(KELP_FOREST_LAYERS[idx % KELP_FOREST_LAYERS.length]!);
                }}
              >
                <path d="M 0 15 C 20 0, 40 5, 50 15 C 30 30, 10 25, 0 15 Z" />
              </motion.svg>
            ))}
          </div>
        </div>

        {/* Right Side: Information display */}
        <div className="w-full sm:w-2/3 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLayer.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="inline-block rounded-full bg-teal-glow/15 px-3 py-1 text-xs font-bold text-teal-glow uppercase tracking-widest border border-teal-glow/20">
                {activeLayer.depth}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-surface-shimmer">{activeLayer.name}</h3>
              <p className="text-xs sm:text-sm font-semibold text-surface-shimmer/75 leading-relaxed">
                {activeLayer.desc}
              </p>

              {/* Fact bubble */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3 sm:p-4 mt-3 sm:mt-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Kelp Fact</h4>
                <p className="mt-1 text-[11px] sm:text-xs font-semibold text-surface-shimmer/85 italic leading-relaxed">
                  {activeLayer.fact}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="text-[9px] sm:text-[10px] text-surface-shimmer/40 text-right mt-4 font-mono">
            Kelp Atlas v1.0.0 · Interactive Guide
          </p>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. TIDEWATCH INTERACTIVE WAVE CHART
// ----------------------------------------------------
function TidewatchPrototype() {
  const [tideLevel, setTideLevel] = useState<number>(50); // 0 (low) to 100 (high)
  const [moonPhase, setMoonPhase] = useState<number>(0); // 0 (new), 25 (quarter), 50 (full), 75 (quarter), 100 (new)
  const [time, setTime] = useState<number>(0);
  const animationRef = useRef<number>(0);

  // Animate the wave drift
  useEffect(() => {
    const animate = () => {
      setTime((t) => t + 0.05);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  // Calculate moon phase string
  const getMoonPhaseLabel = () => {
    if (moonPhase <= 10 || moonPhase >= 90) return "New Moon (Spring Tide)";
    if (moonPhase > 10 && moonPhase < 40) return "First Quarter (Neap Tide)";
    if (moonPhase >= 40 && moonPhase <= 60) return "Full Moon (Spring Tide)";
    return "Third Quarter (Neap Tide)";
  };

  // Determine wave intensity based on moon phase
  const getGravityMultiplier = () => {
    // Spring tide at new moon (0/100) and full moon (50) -> larger waves
    const distToSpring = Math.min(moonPhase, Math.abs(moonPhase - 50), 100 - moonPhase);
    // Normalized to 0 (neap) - 1 (spring)
    const norm = 1 - distToSpring / 25;
    return 0.4 + Math.max(norm, 0) * 0.6;
  };

  const mult = getGravityMultiplier();
  const heightOffset = 180 - (tideLevel / 100) * 80; // wave height offset
  const amplitude = 28 * mult;
  const wavePoints = Array.from({ length: 41 }, (_, i) => {
    const x = (i / 40) * 400;
    const angle = (i / 40) * Math.PI * 4 + time;
    const y = heightOffset + Math.sin(angle) * amplitude;
    return `${x},${y}`;
  }).join(" ");

  const secondaryPoints = Array.from({ length: 41 }, (_, i) => {
    const x = (i / 40) * 400;
    const angle = (i / 40) * Math.PI * 3.5 - time * 0.8;
    const y = heightOffset + 8 + Math.cos(angle) * (amplitude * 0.7);
    return `${x},${y}`;
  }).join(" ");

  const handleTideChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTideLevel(Number(e.target.value));
    if (Number(e.target.value) % 15 === 0) {
      plink(0.8 + (Number(e.target.value) / 100) * 0.5);
    }
  };

  const handleMoonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMoonPhase(Number(e.target.value));
    if (Number(e.target.value) % 15 === 0) {
      plink(1.0 + (Number(e.target.value) / 100) * 0.4);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col h-full p-6 justify-between bg-gradient-to-b from-blue-950/20 to-sky-950/20">
      <div className="flex justify-between items-center select-none">
        <div>
          <span className="text-xs font-bold text-teal-glow uppercase tracking-wider">Chart Output</span>
          <h3 className="text-xl font-bold text-surface-shimmer mt-0.5">{getMoonPhaseLabel()}</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-teal-glow uppercase tracking-wider">Tide Height</span>
          <h4 className="text-xl font-bold text-surface-shimmer mt-0.5 font-mono">{tideLevel}%</h4>
        </div>
      </div>

      {/* SVG Wave Visualization */}
      <div className="flex-1 min-h-[14rem] border border-surface-shimmer/10 rounded-3xl relative overflow-hidden bg-abyss/45 flex items-center justify-center my-4">
        {/* Sky / Moon Display */}
        <div className="absolute top-4 left-6 flex items-center gap-2 text-xs font-bold text-teal-glow/70">
          <Moon className="h-4 w-4 fill-current text-amber-200" />
          <span>Lunar Gravity: {(mult * 1.5).toFixed(1)}G</span>
        </div>

        <svg viewBox="0 0 400 240" preserveAspectRatio="none" className="w-full h-full absolute inset-0 select-none">
          {/* Grid lines */}
          <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(140,240,255,0.06)" strokeDasharray="4 4" />
          <line x1="0" y1="120" x2="400" y2="120" stroke="rgba(140,240,255,0.06)" strokeDasharray="4 4" />
          <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(140,240,255,0.06)" strokeDasharray="4 4" />

          {/* Deep fills */}
          <path
            d={`M 0,240 L 0,${heightOffset} Q 100,${heightOffset - 20} 200,${heightOffset} T 400,${heightOffset} L 400,240 Z`}
            fill="url(#waveGrad)"
            opacity="0.8"
          />

          {/* Secondary Wave */}
          <polyline points={`0,240 ${secondaryPoints} 400,240`} fill="rgba(100,220,255,0.15)" />

          {/* Primary Wave Line */}
          <polyline points={`0,240 ${wavePoints} 400,240`} fill="rgba(140,240,255,0.15)" stroke="rgba(140,240,255,0.7)" strokeWidth="3" />

          <defs>
            <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(20,160,180,0.4)" />
              <stop offset="100%" stopColor="rgba(5,20,40,0.95)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Control sliders */}
      <div className="space-y-4">
        {/* Tide level slider */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs font-bold text-surface-shimmer/80">
            <span>Low Tide</span>
            <span>Tide Controller</span>
            <span>High Tide</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={tideLevel}
            onChange={handleTideChange}
            className="w-full accent-teal-glow h-1.5 bg-surface-shimmer/15 rounded-lg cursor-pointer"
          />
        </div>

        {/* Moon Phase slider */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs font-bold text-surface-shimmer/80">
            <span>New Moon</span>
            <span>Lunar Phase Gravitational pull</span>
            <span>Full Moon</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={moonPhase}
            onChange={handleMoonChange}
            className="w-full accent-violet-glow h-1.5 bg-surface-shimmer/15 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 3. ANEMONE UI BUOYANT COMPONENTS
// ----------------------------------------------------
function AnemoneUiPrototype() {
  const [toggleState, setToggleState] = useState(false);
  const [inputText, setInputText] = useState("");
  const [wobbleInput, setWobbleInput] = useState(0);

  const handleBtnClick = () => {
    plink(1.3 + Math.random() * 0.4);
  };

  const handleToggleClick = () => {
    plink(toggleState ? 0.9 : 1.6);
    setToggleState(!toggleState);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    setWobbleInput((w) => w + 5);
    plink(1.1 + (e.target.value.length % 10) * 0.08);
  };

  useEffect(() => {
    if (wobbleInput <= 0) return;
    const t = setTimeout(() => setWobbleInput(0), 400);
    return () => clearTimeout(t);
  }, [wobbleInput]);

  return (
    <div className="absolute inset-0 flex flex-col h-full p-6 justify-between bg-gradient-to-b from-violet-950/20 to-indigo-950/20 overflow-y-auto">
      <div className="select-none">
        <span className="text-xs font-bold text-teal-glow uppercase tracking-wider">Spring & Drag Sandbox</span>
        <h3 className="text-xl font-bold text-surface-shimmer mt-0.5">Test Buoyancy Physics</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 my-auto pt-4">
        {/* Squishy Button */}
        <div className="flex flex-col gap-2 glass-pod p-4 rounded-3xl border border-surface-shimmer/10 items-center justify-center">
          <span className="text-[10px] font-bold text-surface-shimmer/60 uppercase tracking-widest">Squishy Button</span>
          <motion.button
            whileHover={{ scale: 1.15, rotate: [0, -3, 3, 0] }}
            whileTap={{ scale: 0.85, skewX: 5 }}
            onClick={handleBtnClick}
            className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full font-bold text-xs text-abyss shadow-lg shadow-teal-500/15 cursor-pointer focus:outline-none"
          >
            Touch Me 🫧
          </motion.button>
        </div>

        {/* Morphing Toggle */}
        <div className="flex flex-col gap-2 glass-pod p-4 rounded-3xl border border-surface-shimmer/10 items-center justify-center">
          <span className="text-[10px] font-bold text-surface-shimmer/60 uppercase tracking-widest">Morph Toggle</span>
          <button
            type="button"
            onClick={handleToggleClick}
            className="focus:outline-none cursor-pointer"
          >
            <motion.div
              animate={{
                backgroundColor: toggleState ? "var(--teal-glow)" : "rgba(255,255,255,0.1)",
                width: 60,
                height: 32,
              }}
              className="rounded-full p-1 border border-surface-shimmer/10 flex items-center relative overflow-hidden"
            >
              <motion.div
                layout
                animate={toggleState ? { x: 26, scaleY: [1, 0.7, 1.2, 1] } : { x: 0, scaleY: [1, 0.7, 1.2, 1] }}
                transition={{ type: "spring", stiffness: 180, damping: 12 }}
                className="w-6 h-6 bg-abyss rounded-full flex items-center justify-center text-[10px] border border-surface-shimmer/10"
              >
                {toggleState ? "🪼" : "🪸"}
              </motion.div>
            </motion.div>
          </button>
        </div>

        {/* Wobble Text Input */}
        <div className="col-span-2 flex flex-col gap-2 glass-pod p-4 rounded-3xl border border-surface-shimmer/10">
          <span className="text-[10px] font-bold text-surface-shimmer/60 uppercase tracking-widest text-center">Wobbly Input</span>
          <motion.div
            animate={{
              x: wobbleInput ? [0, -wobbleInput, wobbleInput, 0] : 0,
            }}
            transition={{ type: "spring", stiffness: 350, damping: 10 }}
          >
            <input
              type="text"
              value={inputText}
              onChange={handleInputChange}
              placeholder="Type to wobble and bubble..."
              className="w-full bg-abyss/60 border border-surface-shimmer/20 rounded-2xl px-4 py-2.5 text-xs text-surface-shimmer placeholder:text-surface-shimmer/30 focus:outline-none focus:border-teal-glow focus:ring-1 focus:ring-teal-glow transition-all"
            />
          </motion.div>
        </div>
      </div>

      {/* Buoyant draggable item */}
      <div className="flex justify-center select-none pt-4">
        <motion.div
          drag
          dragConstraints={{ left: -100, right: 100, top: -40, bottom: 40 }}
          whileDrag={{ scale: 1.1, cursor: "grabbing" }}
          dragElastic={0.4}
          onDragStart={() => plink(1.2)}
          onDragEnd={() => plink(0.95)}
          className="buoyant glass-pod border border-teal-glow/30 px-5 py-3 rounded-full cursor-grab font-bold text-xs text-teal-glow shadow-md"
        >
          ↕️ Drag me around (Elastic float) ⚓
        </motion.div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. LANTERN FISH SYNTH AUDIO CANVAS
// ----------------------------------------------------
type LanternFish = { id: number; x: number; y: number; pitch: number; hue: number };

function LanternFishPrototype() {
  const [fishList, setFishList] = useState<LanternFish[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Pitch maps Y location -> Y bottom (low pitch) to Y top (high pitch)
    const pitch = 0.5 + (1 - y / rect.height) * 1.5;
    const hue = 160 + Math.random() * 120; // range of bioluminescent hues (teal to violet)

    plink(pitch);

    const newFish: LanternFish = {
      id: Date.now() + Math.random(),
      x,
      y,
      pitch,
      hue,
    };

    setFishList((prev) => [...prev.slice(-10), newFish]);
  };

  useEffect(() => {
    if (fishList.length === 0) return;
    const timeout = setTimeout(() => {
      setFishList((prev) => prev.slice(1));
    }, 4000);
    return () => clearTimeout(timeout);
  }, [fishList]);

  return (
    <div
      ref={containerRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 bg-black cursor-crosshair overflow-hidden flex flex-col justify-between p-6 select-none"
    >
      <div className="z-10 text-teal-glow opacity-80 pointer-events-none">
        <span className="text-xs font-bold uppercase tracking-wider">Abyssal Synthesizer</span>
        <h3 className="text-lg font-bold text-surface-shimmer">Tap to spawn glowing fish</h3>
        <p className="text-[10px] text-surface-shimmer/40 mt-1">Height controls pitch, click coords spawn bioluminescence</p>
      </div>

      {/* Bioluminescent fish nodes */}
      <AnimatePresence>
        {fishList.map((fish) => (
          <motion.div
            key={fish.id}
            initial={{ opacity: 0, scale: 0.1, x: fish.x - 30, y: fish.y - 30 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.1, 1.2, 1, 0.2],
              x: [fish.x - 30, fish.x - 10 + (Math.random() - 0.5) * 80, fish.x + 30 + (Math.random() - 0.5) * 100],
              y: [fish.y - 30, fish.y - 50, fish.y - 90],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3.5, ease: "easeOut" }}
            className="absolute pointer-events-none w-16 h-16 flex items-center justify-center"
          >
            {/* Glowing Aura */}
            <div
              className="absolute w-12 h-12 rounded-full blur-xl opacity-60 animate-pulse"
              style={{
                background: `radial-gradient(circle, hsla(${fish.hue}, 95%, 70%, 1) 0%, transparent 70%)`,
              }}
            />
            {/* Lantern Fish SVG */}
            <svg viewBox="0 0 60 40" className="w-12 h-auto text-current fill-current relative" style={{ color: `hsla(${fish.hue}, 90%, 80%, 1)` }}>
              {/* Fish body */}
              <path d="M 12,20 C 24,10 40,8 48,20 C 40,32 24,30 12,20 Z" />
              {/* Fish tail */}
              <path d="M 12,20 L 2,12 L 2,28 Z" />
              {/* Lantern stalk */}
              <path d="M 44,14 Q 50,2 58,10" fill="none" stroke={`hsla(${fish.hue}, 90%, 80%, 1)`} strokeWidth="2.5" strokeLinecap="round" />
              {/* Glowing lantern bulb */}
              <circle cx="58" cy="10" r="4.5" fill="#fff" className="animate-ping" style={{ boxShadow: `0 0 15px hsla(${fish.hue}, 100%, 80%, 1)` }} />
              {/* Glowing eye */}
              <circle cx="42" cy="17" r="2.5" fill="black" />
              <circle cx="42.5" cy="16.5" r="1" fill="#fff" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      <p className="z-10 text-[9px] text-surface-shimmer/30 text-right pointer-events-none font-mono">
        Active Fish Nodes: {fishList.length} / 10
      </p>
    </div>
  );
}
