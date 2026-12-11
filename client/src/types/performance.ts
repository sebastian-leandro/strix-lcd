export type GpuLimit = "idle" | "applications" | "power" | "thermal" | "hardware";

export interface GpuFan {
  speed: number;
  rpm: number | null;
}

export interface GpuTelemetry {
  name: string;
  temperature: number;
  coreClock: number;
  memoryClock: number;
  maxCoreClock: number;
  maxMemoryClock: number;
  power: number;
  powerLimit: number;
  defaultPowerLimit: number;
  minPowerLimit: number;
  maxPowerLimit: number;
  utilization: number;
  memoryUtilization: number;
  memoryUsed: number;
  memoryTotal: number;
  pstate: number;
  fans: GpuFan[];
  coreOffset: number | null;
  memoryOffset: number | null;
  limits: GpuLimit[];
}

export interface CpuTelemetry {
  model: string;
  driver: string;
  governor: string;
  governors: string[];
  frequencies: number[];
  maxFrequency: number;
  boost: boolean | null;
  cores: number[];
  temperature: number | null;
}

export interface Performance {
  gpu: GpuTelemetry | null;
  cpu: CpuTelemetry | null;
}

export interface PerformanceHistory {
  gpuPower: number[];
  gpuClock: number[];
  cpuClock: number[];
}
