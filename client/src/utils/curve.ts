import { MAX_CELSIUS, MAX_CURVE_POINTS, MAX_PERCENT, MIN_CURVE_POINTS } from "../constants/config.ts";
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

export function addPoint (curve: CurvePoint[], celsius: number, percent: number, floor: number): CurvePoint[] {
  const rounded = clamp(celsius, 0, MAX_CELSIUS);
  if (curve.length >= MAX_CURVE_POINTS || curve.some(([point]) => point === rounded)) return curve;
  return [...curve, [rounded, clamp(percent, floor, MAX_PERCENT)] as CurvePoint].sort((left, right) => left[0] - right[0]);
}

export const removePoint = (curve: CurvePoint[], index: number): CurvePoint[] => curve.length <= MIN_CURVE_POINTS ? curve : curve.filter((_, current) => current !== index);

export const raiseTo = (curve: CurvePoint[], floor: number): CurvePoint[] => curve.map(([celsius, percent]): CurvePoint => [celsius, Math.max(percent, floor)]);
