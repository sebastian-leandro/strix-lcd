import type { ButtonVariant } from "../types/components/controls.ts";
import type { Tone } from "../types/ui.ts";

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
