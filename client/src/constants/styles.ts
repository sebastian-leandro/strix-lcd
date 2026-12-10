import type { ButtonVariant } from "../types/components/controls.ts";
import type { Effect } from "../types/config.ts";
import type { RingAnimation, Tone } from "../types/ui.ts";

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-zinc-950 shadow-lg shadow-accent/20 hover:brightness-110",
  ghost: "text-zinc-300 ring-1 ring-white/10 hover:bg-white/5 hover:text-zinc-100"
};

export const NOTICE_TONES: Record<Tone, string> = {
  info: "text-zinc-400",
  success: "text-emerald-400",
  error: "text-rose-400"
};

export const PREVIEW_BACKGROUNDS = [
  "bg-[radial-gradient(circle_at_50%_30%,#1e3a5f,#05070d_70%)]",
  "bg-[radial-gradient(circle_at_50%_80%,#3b0d2e,#07040a_70%)]",
  "bg-[radial-gradient(circle_at_50%_50%,#1f2937,#000_75%)]"
];

export const PREVIEW_FONTS = ["font-sans font-bold tracking-tight", "font-mono font-medium"];

export const CURVE_VIEW = { width: 560, height: 220, left: 34, right: 14, top: 14, bottom: 26 };
export const CELSIUS_TICKS = [0, 20, 40, 60, 80, 100];
export const PERCENT_TICKS = [0, 25, 50, 75, 100];

export const RING_LEDS = 24;
export const RING_RADIUS = 118;
export const RING_IDLE_COLOR = "#3f3f46";
export const RING_SLOWEST_SECONDS = 6;
export const RING_FASTEST_SECONDS = 0.8;

export const RING_ANIMATIONS: Partial<Record<Effect, RingAnimation>> = {
  breathing: { keyframes: "ring-breathe", timing: "ease-in-out", rainbow: false, chase: false },
  strobe: { keyframes: "ring-strobe", timing: "steps(1)", rainbow: false, chase: false },
  spectrum: { keyframes: "ring-hue", timing: "linear", rainbow: false, chase: false },
  random: { keyframes: "ring-hue", timing: "steps(6)", rainbow: true, chase: false },
  rainbow: { keyframes: "spin", timing: "linear", rainbow: true, chase: false },
  wave: { keyframes: "spin", timing: "linear", rainbow: true, chase: false },
  spring: { keyframes: "spin", timing: "ease-in-out", rainbow: false, chase: true },
  stack: { keyframes: "spin", timing: "steps(12)", rainbow: false, chase: true },
  cram: { keyframes: "spin", timing: "ease-in", rainbow: false, chase: true },
  scan: { keyframes: "spin", timing: "linear", rainbow: false, chase: true },
  neon: { keyframes: "ring-breathe", timing: "ease-in-out", rainbow: false, chase: true },
  water: { keyframes: "spin", timing: "ease-in-out", rainbow: false, chase: true }
};
