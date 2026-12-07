export type Mode = "monitor" | "clock" | "animation";
export type Source = "cpu" | "gpu" | "nvme";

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

export interface Config {
  mode: Mode;
  clockFace: number;
  background: number;
  brightness: number;
  rotation: number;
  sensors: SensorSlot[];
  style: Style;
}
