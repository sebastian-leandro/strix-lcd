export type Theme = "dark" | "light";
export type Density = "comfortable" | "compact";
export type Accent = "blue" | "purple" | "pink" | "orange" | "green" | "graphite";

export interface Appearance {
  theme: Theme;
  accent: Accent;
  density: Density;
}

export interface AccentColors {
  dark: string;
  light: string;
}
