import type { ButtonVariant } from "../types/components/controls.ts";
import type { Effect } from "../types/config.ts";
import type { RingAnimation, Tone } from "../types/ui.ts";

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent font-semibold text-white hover:brightness-110",
  secondary: "bg-fill text-ink hover:bg-ink/15"
};

export const NOTICE_TONES: Record<Tone, string> = {
  info: "text-ink-muted",
  success: "text-[#30d158]",
  error: "text-[#ff453a]"
};

export const TILE = "flex flex-col rounded-[28px] bg-surface p-(--pad) text-left ring-1 ring-line";
export const RAIL_ITEM = "group relative grid size-11 place-items-center rounded-xl transition";
export const RAIL_TIP = "pointer-events-none absolute top-1/2 left-full z-50 ml-3 -translate-x-1 -translate-y-1/2 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-canvas opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100";

export const PREVIEW_BACKGROUNDS = [
  "bg-[radial-gradient(circle_at_50%_30%,#1e3a5f,#05070d_70%)]",
  "bg-[radial-gradient(circle_at_50%_80%,#3b0d2e,#07040a_70%)]",
  "bg-[radial-gradient(circle_at_50%_50%,#1f2937,#000_75%)]"
];

export const PREVIEW_FONTS = ["font-sans font-bold tracking-tight", "font-mono font-medium"];

export const CURVE_VIEW = { width: 760, height: 300, left: 44, right: 16, top: 16, bottom: 34 };
export const CELSIUS_STEP = 20;
export const PERCENT_TICKS = [0, 25, 50, 75, 100];
export const HEAT_STOPS = ["#64d2ff", "#30d158", "#ffd60a", "#ff9f0a", "#ff453a"];
export const NUDGE_KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

export const RING_SIZE = 288;
export const RING_LEDS = 24;
export const RING_RADIUS_RATIO = 0.41;
export const RING_LED_RATIO = 0.042;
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
