import type { FanReading, Reading } from "../bridge.ts";
import type { Config, FanChannel } from "../config.ts";

export interface SectionProps {
  config: Config;
  onChange: (patch: Partial<Config>) => void;
}

export interface LightingSectionProps extends SectionProps {
  firmware: string | null | undefined;
}

export interface CoolingSectionProps extends SectionProps {
  fans: FanReading[] | null;
  temperatures: Reading[];
}

export interface FanCardProps {
  fan: FanChannel;
  rpm: number | null | undefined;
  celsius: Reading;
  onChange: (patch: Partial<FanChannel>) => void;
  onRemove: () => void;
}
