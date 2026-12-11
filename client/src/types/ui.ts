import type { LucideIcon } from "lucide-react";

import type { CurvePoint, Effect, Source } from "./config.ts";

export type Tone = "info" | "success" | "error";
export type Tab = "overview" | "display" | "lighting" | "cooling" | "performance";
export type Panel = "appearance" | "service";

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

export interface SensorTileOption {
  source: Source;
  label: string;
  detail: string;
  icon: LucideIcon;
}

export interface CurvePreset extends Option<string> {
  points: CurvePoint[];
}

export interface RingAnimation {
  keyframes: string;
  timing: string;
  rainbow: boolean;
  chase: boolean;
}
