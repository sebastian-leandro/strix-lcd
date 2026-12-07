export type Tone = "info" | "success" | "error";

export interface Option<T> {
  value: T;
  label: string;
}

export interface Notice {
  tone: Tone;
  text: string;
}
