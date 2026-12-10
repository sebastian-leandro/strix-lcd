import { AXIS_MAX_CELSIUS, AXIS_MIN_CELSIUS, CURVE_PRESETS, MAX_CELSIUS, MAX_CURVE_POINTS, MAX_PERCENT, MIN_CURVE_POINTS } from "../constants/config.ts";
import type { CurvePoint } from "../types/config.ts";

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, Math.round(value)));

export function percentAt (curve: CurvePoint[], celsius: number): number {
  const [firstCelsius, firstPercent] = curve[0];
  const [lastCelsius, lastPercent] = curve[curve.length - 1];
  if (celsius <= firstCelsius) return firstPercent;
  if (celsius >= lastCelsius) return lastPercent;

  const upper = curve.findIndex(([point]) => point >= celsius);
  const [lowCelsius, lowPercent] = curve[upper - 1];
  const [highCelsius, highPercent] = curve[upper];
  return Math.round(lowPercent + (celsius - lowCelsius) / (highCelsius - lowCelsius) * (highPercent - lowPercent));
}

export function movePoint (curve: CurvePoint[], index: number, celsius: number, percent: number, floor: number): CurvePoint[] {
  const low = index === 0 ? 0 : curve[index - 1][0] + 1;
  const high = index === curve.length - 1 ? MAX_CELSIUS : curve[index + 1][0] - 1;
  return curve.map((point, current): CurvePoint => current === index ? [clamp(celsius, low, high), clamp(percent, floor, MAX_PERCENT)] : point);
}

export function widestGap (curve: CurvePoint[]): number {
  if (curve.length >= MAX_CURVE_POINTS) return -1;

  let widest = -1;
  let span = 1;
  for (let index = 1; index < curve.length; index++) {
    const gap = curve[index][0] - curve[index - 1][0];
    if (gap > span) {
      span = gap;
      widest = index;
    }
  }
  return widest;
}

export function insertPoint (curve: CurvePoint[], index: number): CurvePoint[] {
  const celsius = Math.round((curve[index - 1][0] + curve[index][0]) / 2);
  return [...curve.slice(0, index), [celsius, percentAt(curve, celsius)], ...curve.slice(index)];
}

export const removePoint = (curve: CurvePoint[], index: number): CurvePoint[] => curve.length <= MIN_CURVE_POINTS ? curve : curve.filter((_, current) => current !== index);

export const raiseTo = (curve: CurvePoint[], floor: number): CurvePoint[] => curve.map(([celsius, percent]): CurvePoint => [celsius, Math.max(percent, floor)]);

export const axisRange = (curve: CurvePoint[]): [number, number] => [Math.min(AXIS_MIN_CELSIUS, curve[0][0]), Math.max(AXIS_MAX_CELSIUS, curve[curve.length - 1][0])];

export const presetCurve = (preset: string, floor: number): CurvePoint[] => raiseTo(CURVE_PRESETS.find(option => option.value === preset)?.points ?? CURVE_PRESETS[0].points, floor);

export function presetOf (curve: CurvePoint[], floor: number): string | null {
  const key = JSON.stringify(curve);
  return CURVE_PRESETS.find(preset => JSON.stringify(raiseTo(preset.points, floor)) === key)?.value ?? null;
}

export function describe (curve: CurvePoint[]): string {
  const [firstCelsius, firstPercent] = curve[0];
  const [lastCelsius, lastPercent] = curve[curve.length - 1];
  if (curve.every(([, percent]) => percent === firstPercent)) return `Runs at ${firstPercent}% at any temperature.`;
  return `Holds ${firstPercent}% up to ${firstCelsius}°C, climbs to ${lastPercent}% at ${lastCelsius}°C and stays there.`;
}
