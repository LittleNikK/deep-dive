let ctx: AudioContext | null = null;
let muted = true;

export function setMuted(next: boolean) {
  muted = next;
  if (!next) void ensureCtx()?.resume();
}

export function isMuted() {
  return muted;
}

function ensureCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  return ctx;
}

/** Soft water-drop "plink" synthesized on the fly (no assets). */
export function plink(pitch = 1) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(900 * pitch, t);
  osc.frequency.exponentialRampToValueAtTime(220 * pitch, t + 0.18);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.12, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + 0.34);
}