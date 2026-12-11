import { CircleGauge, Cpu, Fan, Gauge, Gpu, HardDrive, LayoutGrid, Lightbulb } from "lucide-react";

import type { CurvePoint, Lighting, Mode, SensorSlot, Source } from "../types/config.ts";
import type { CurvePreset, EffectOption, Option, SensorTileOption, TabOption } from "../types/ui.ts";

export const MODES: Option<Mode>[] = [
  { value: "monitor", label: "Hardware monitor" },
  { value: "clock", label: "Clock" },
  { value: "animation", label: "Animation" }
];

export const SOURCES: Option<Source>[] = [
  { value: "cpu", label: "CPU" },
  { value: "gpu", label: "GPU" },
  { value: "nvme", label: "NVMe" }
];

export const ROTATIONS: Option<number>[] = [
  { value: 0, label: "0°" },
  { value: 90, label: "90°" },
  { value: 180, label: "180°" },
  { value: 270, label: "270°" }
];

export const BACKGROUNDS: Option<number>[] = [
  { value: 0, label: "Style 1" },
  { value: 1, label: "Style 2" },
  { value: 2, label: "Style 3" }
];

export const CLOCK_FACES: Option<number>[] = [
  { value: 0, label: "Face 1" },
  { value: 1, label: "Face 2" },
  { value: 2, label: "Face 3" },
  { value: 3, label: "Face 4" }
];

export const FONTS: Option<number>[] = [
  { value: 0, label: "Font 1" },
  { value: 1, label: "Font 2" }
];

export const COLOR_PRESETS = ["#ffffff", "#57c2fe", "#4ade80", "#facc15", "#fb7185", "#c084fc"];
export const MAX_SENSORS = 2;
export const LABEL_MAX_BYTES = 18;
export const SENSOR_UNIT = "°C";
export const SECOND_SENSOR: SensorSlot = { label: "GPU", source: "gpu" };

export const TABS: TabOption[] = [
  { value: "overview", label: "Overview", icon: LayoutGrid },
  { value: "display", label: "Display", icon: CircleGauge },
  { value: "lighting", label: "Lighting", icon: Lightbulb },
  { value: "cooling", label: "Cooling", icon: Fan },
  { value: "performance", label: "Performance", icon: Gauge }
];

export const EFFECTS: EffectOption[] = [
  { value: "static", label: "Static", color: true, speed: false },
  { value: "breathing", label: "Breathing", color: true, speed: true },
  { value: "strobe", label: "Strobe", color: true, speed: true },
  { value: "spectrum", label: "Spectrum", color: false, speed: true },
  { value: "rainbow", label: "Rainbow", color: false, speed: true },
  { value: "wave", label: "Wave", color: false, speed: true },
  { value: "random", label: "Random", color: false, speed: true },
  { value: "spring", label: "Spring", color: true, speed: true },
  { value: "stack", label: "Stack", color: true, speed: true },
  { value: "cram", label: "Cram", color: true, speed: true },
  { value: "scan", label: "Scan", color: true, speed: true },
  { value: "neon", label: "Neon", color: true, speed: true },
  { value: "water", label: "Water", color: true, speed: true },
  { value: "off", label: "Off", color: false, speed: false }
];

export const DEFAULT_LIGHTING: Lighting = { effect: "static", color: "#ff0000", speed: 50 };
export const LIGHT_PRESETS = ["#ff0000", "#ff6a00", "#facc15", "#22c55e", "#00e5ff", "#3b82f6", "#a855f7", "#ffffff"];

export const DEFAULT_CURVE: CurvePoint[] = [[30, 50], [80, 100]];
export const PUMP_MIN_PERCENT = 50;
export const MAX_PERCENT = 100;
export const MAX_CELSIUS = 110;
export const MIN_CURVE_POINTS = 2;
export const MAX_CURVE_POINTS = 8;
export const FAN_LABEL_MAX_BYTES = 24;
export const AXIS_MIN_CELSIUS = 20;
export const AXIS_MAX_CELSIUS = 100;

export const CURVE_PRESETS: CurvePreset[] = [
  { value: "silent", label: "Silent", points: [[40, 25], [60, 35], [75, 60], [90, 100]] },
  { value: "balanced", label: "Balanced", points: [[35, 30], [55, 45], [70, 70], [85, 100]] },
  { value: "performance", label: "Performance", points: [[30, 45], [50, 65], [65, 85], [75, 100]] },
  { value: "full", label: "Full speed", points: [[30, 100], [80, 100]] }
];

export const SENSOR_TILES: SensorTileOption[] = [
  { source: "cpu", label: "CPU", detail: "k10temp · Tctl", icon: Cpu },
  { source: "gpu", label: "GPU", detail: "NVML", icon: Gpu },
  { source: "nvme", label: "NVMe", detail: "Composite", icon: HardDrive }
];
