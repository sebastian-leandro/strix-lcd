import type { Appearance } from "./appearance.ts";
import type { Config, Source } from "./config.ts";
import type { Performance } from "./performance.ts";

export type Reading = number | null;

export interface FanReading {
  channel: number;
  rpm: number | null;
}

export interface LoadedConfig {
  config: Config;
  defaults: Config;
  error: string | null;
}

export interface ServiceStatus {
  active: boolean;
  enabled: boolean;
}

declare global {
  interface Window {
    loadConfig: () => Promise<LoadedConfig>;
    saveConfig: (config: Config) => Promise<null>;
    readSensors: (sources: Source[]) => Promise<Reading[]>;
    readFans: () => Promise<FanReading[]>;
    readPerformance: () => Promise<Performance>;
    lightingController: () => Promise<string | null>;
    serviceStatus: () => Promise<ServiceStatus>;
    setServiceRunning: (running: boolean) => Promise<null>;
    setServiceEnabled: (enabled: boolean) => Promise<null>;
    loadAppearance: () => Promise<Appearance>;
    saveAppearance: (appearance: Appearance) => Promise<null>;
  }
}
