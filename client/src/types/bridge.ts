import type { Config, Source } from "./config.ts";

export type Reading = number | null;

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
    serviceStatus: () => Promise<ServiceStatus>;
    setServiceRunning: (running: boolean) => Promise<null>;
    setServiceEnabled: (enabled: boolean) => Promise<null>;
  }
}
