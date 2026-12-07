import type { Mode, SensorSlot, Source } from "../types/config.ts";
import type { Option } from "../types/ui.ts";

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
