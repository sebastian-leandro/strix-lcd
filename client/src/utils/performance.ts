import { GOVERNOR_LABELS, LIMIT_LABELS, SPARKLINE_VIEW } from "../constants/performance.ts";
import type { GpuLimit } from "../types/performance.ts";

export const average = (values: number[]): number | null => values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length;

export const formatGhz = (megahertz: number | null | undefined): string => megahertz == null ? "--" : (megahertz / 1000).toFixed(2);

export const formatNumber = (value: number | null | undefined): string => value == null ? "--" : Math.round(value).toLocaleString("en-US");

export const formatOffset = (megahertz: number | null): string => megahertz == null ? "--" : `${megahertz > 0 ? "+" : ""}${megahertz}`;

export const governorLabel = (governor: string): string => GOVERNOR_LABELS[governor] ?? governor;

export function limitText (limits: GpuLimit[]): string {
  const active = limits.filter(limit => limit !== "idle");
  if (active.length > 0) return active.map(limit => LIMIT_LABELS[limit]).join(", ");
  return limits.includes("idle") ? LIMIT_LABELS.idle : "Not limited";
}

export const pushSample = (history: number[], value: number | null | undefined, size: number): number[] => value == null ? history : [...history.slice(-(size - 1)), value];

export function sparkPath (values: number[], ceiling: number): string {
  if (values.length < 2 || ceiling <= 0) return "";

  const { width, height } = SPARKLINE_VIEW;
  const step = width / (values.length - 1);
  return values.map((value, index) => `${index === 0 ? "M" : "L"}${(index * step).toFixed(1)},${(height - Math.min(value, ceiling) / ceiling * height).toFixed(1)}`).join(" ");
}
