import type { FanReading, LoadedConfig, Reading, ServiceStatus } from "../types/bridge.ts";
import type { Config, Source } from "../types/config.ts";

export const loadConfig = (): Promise<LoadedConfig> => window.loadConfig();
export const saveConfig = (config: Config): Promise<null> => window.saveConfig(config);
export const readSensors = (sources: Source[]): Promise<Reading[]> => window.readSensors(sources);
export const readFans = (): Promise<FanReading[]> => window.readFans();
export const lightingController = (): Promise<string | null> => window.lightingController();
export const serviceStatus = (): Promise<ServiceStatus> => window.serviceStatus();
export const setServiceRunning = (running: boolean): Promise<null> => window.setServiceRunning(running);
export const setServiceEnabled = (enabled: boolean): Promise<null> => window.setServiceEnabled(enabled);
