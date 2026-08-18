import { useState } from "react";
import { isMuted, setMuted } from "@/lib/ocean-audio";

/** Optional water-drop sounds, muted by default. */
export function SoundToggle() {
  const [muted, setLocal] = useState(isMuted());
  return (
    <button
      type="button"
      onClick={() => {
        const next = !muted;
        setMuted(next);
        setLocal(next);
      }}
      aria-pressed={!muted}
      className="glass-pod fixed top-4 right-4 z-50 rounded-full px-4 py-2 text-xs font-bold text-surface-shimmer focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-glow"
    >
      {muted ? "🔇 Sound off" : "🔊 Sound on"}
    </button>
  );
}