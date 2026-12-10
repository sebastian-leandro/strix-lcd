import type { Reading } from "../types/bridge.ts";
import type { Config } from "../types/config.ts";

export const byteLength = (text: string): number => new TextEncoder().encode(text).length;

export const formatReading = (reading: Reading | undefined): string => reading == null ? "--" : reading.toFixed(1);

export const formatDegrees = (reading: Reading | undefined): string => reading == null ? "--" : String(Math.round(reading));

export const errorMessage = (error: unknown): string => error instanceof Error ? error.message : String(error);

export const sameConfig = (left: Config, right: Config): boolean => JSON.stringify(left) === JSON.stringify(right);
