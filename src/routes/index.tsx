import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { BubbleCanvas } from "@/components/ocean/BubbleCanvas";
import { DepthGrade } from "@/components/ocean/DepthGrade";
import { Mascot } from "@/components/ocean/Mascot";
import { RippleLayer } from "@/components/ocean/RippleLayer";
import { SoundToggle } from "@/components/ocean/SoundToggle";
import { Shallows } from "@/components/ocean/zones/Shallows";
import { NavigationDock } from "@/components/ocean/NavigationDock";

// Deeper zones load lazily so the dive-in (shallows) paints fast.
const Reef = lazy(() => import("@/components/ocean/zones/Reef").then((m) => ({ default: m.Reef })));
const Tank = lazy(() => import("@/components/ocean/zones/Tank").then((m) => ({ default: m.Tank })));
const DropOff = lazy(() =>
  import("@/components/ocean/zones/DropOff").then((m) => ({ default: m.DropOff })),
);
const Deep = lazy(() => import("@/components/ocean/zones/Deep").then((m) => ({ default: m.Deep })));

const TITLE = "The Tide Pool — a dive from sunlit shallows to the glowing deep";
const DESC =
  "An immersive underwater personal site: dive past caustic light, a coral reef, an interactive tide pool tank, and the drop-off into bioluminescent water.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Index,
});

function ZoneFallback() {
  return <div aria-hidden className="min-h-screen bg-reef/50" />;
}

function Index() {
  return (
    <main className="relative">
      <SoundToggle />
      <DepthGrade />
      <BubbleCanvas />
      <RippleLayer />
      <NavigationDock />
      <Mascot />
      <Shallows />
      <Suspense fallback={<ZoneFallback />}>
        <Reef />
        <Tank />
        <DropOff />
        <Deep />
      </Suspense>
    </main>
  );
}

