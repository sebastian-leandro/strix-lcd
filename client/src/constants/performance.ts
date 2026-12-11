import type { GpuLimit, PerformanceHistory } from "../types/performance.ts";

export const HISTORY_SAMPLES = 30;
export const EMPTY_HISTORY: PerformanceHistory = { gpuPower: [], gpuClock: [], cpuClock: [] };

export const LIMIT_LABELS: Record<GpuLimit, string> = {
  idle: "Idle",
  applications: "Application clocks",
  power: "Power limit",
  thermal: "Temperature",
  hardware: "Hardware slowdown"
};

export const GOVERNOR_LABELS: Record<string, string> = {
  powersave: "Saver",
  schedutil: "Balanced",
  performance: "Performance",
  ondemand: "On demand",
  conservative: "Conservative",
  userspace: "Userspace"
};

export const SPARKLINE_VIEW = { width: 240, height: 48 };
