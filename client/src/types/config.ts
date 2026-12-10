export type Mode = "monitor" | "clock" | "animation";
export type Source = "cpu" | "gpu" | "nvme";
export type Effect = "off" | "static" | "breathing" | "strobe" | "spectrum" | "random" | "wave" | "spring" | "stack" | "cram" | "scan" | "neon" | "water" | "rainbow";
export type CurvePoint = [celsius: number, percent: number];

export interface SensorSlot {
  label: string;
  source: Source;
}

export interface Style {
  titleColor: string;
  titleFont: number;
  valueColor: string;
  valueFont: number;
}

export interface FanChannel {
  channel: number;
  label: string;
  pump: boolean;
  source: Source;
  curve: CurvePoint[];
}

export interface Lighting {
  effect: Effect;
  color: string;
  speed: number;
}

export interface Config {
  mode: Mode;
  clockFace: number;
  background: number;
  brightness: number;
  rotation: number;
  sensors: SensorSlot[];
  style: Style;
  cooling: FanChannel[];
  lighting: Lighting | null;
}
