import type { ReactNode } from "react";

import type { CurvePoint } from "../config.ts";
import type { Option } from "../ui.ts";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps {
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export interface SegmentedProps<T> {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
}

export interface SliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  suffix: string;
  onChange: (value: number) => void;
}

export interface ColorProps {
  label: string;
  value: string;
  presets: string[];
  onChange: (value: string) => void;
}

export interface ToggleProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

export interface TextProps {
  label: string;
  value: string;
  maxBytes: number;
  onChange: (value: string) => void;
}

export interface CurveProps {
  curve: CurvePoint[];
  floor: number;
  celsius: number | null;
  onChange: (curve: CurvePoint[]) => void;
}
