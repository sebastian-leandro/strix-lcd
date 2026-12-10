import type { Accent, AccentColors, Appearance, Density, Theme } from "../types/appearance.ts";
import type { Option } from "../types/ui.ts";

export const DEFAULT_APPEARANCE: Appearance = { theme: "dark", accent: "blue", density: "comfortable" };

export const THEMES: Option<Theme>[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" }
];

export const DENSITIES: Option<Density>[] = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" }
];

export const ACCENTS: Record<Accent, AccentColors> = {
  blue: { dark: "#0a84ff", light: "#007aff" },
  purple: { dark: "#bf5af2", light: "#af52de" },
  pink: { dark: "#ff375f", light: "#ff2d55" },
  orange: { dark: "#ff9f0a", light: "#f56300" },
  green: { dark: "#30d158", light: "#28a745" },
  graphite: { dark: "#98989d", light: "#6e6e73" }
};
