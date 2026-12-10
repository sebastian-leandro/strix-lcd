import type { LucideIcon } from "lucide-react";

import type { Effect } from "./config.ts";

export type Tone = "info" | "success" | "error";
export type Tab = "display" | "lighting" | "cooling";

export interface Option<T> {
  value: T;
  label: string;
}

export interface Notice {
  tone: Tone;
  text: string;
}

export interface EffectOption extends Option<Effect> {
  color: boolean;
  speed: boolean;
}

export interface TabOption extends Option<Tab> {
  icon: LucideIcon;
}

export interface RingAnimation {
  keyframes: string;
  timing: string;
  rainbow: boolean;
  chase: boolean;
}
