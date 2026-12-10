import type { ReactNode } from "react";

import type { FanReading, Reading, ServiceStatus } from "../bridge.ts";
import type { Config, Lighting } from "../config.ts";
import type { SensorTileOption } from "../ui.ts";

export interface TileProps {
  label: string;
  icon: ReactNode;
  onOpen?: () => void;
  className?: string;
  children: ReactNode;
}

export interface DisplayTileProps {
  config: Config;
  readings: Reading[];
  onOpen: () => void;
}

export interface SensorTileProps {
  sensor: SensorTileOption;
  reading: Reading | undefined;
}

export interface LightingTileProps {
  lighting: Lighting | null;
  onOpen: () => void;
}

export interface CoolingTileProps {
  config: Config;
  fans: FanReading[] | null;
  temperatures: Reading[];
  onOpen: () => void;
}

export interface ServiceTileProps {
  status: ServiceStatus | null;
  busy: boolean;
  onToggleRunning: () => void;
}
