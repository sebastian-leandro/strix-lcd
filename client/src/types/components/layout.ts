import type { ReactNode } from "react";

import type { FanReading, Reading, ServiceStatus } from "../bridge.ts";
import type { Config, Lighting } from "../config.ts";
import type { Notice, Tab } from "../ui.ts";

export interface CardProps {
  title: string;
  icon: ReactNode;
  badge?: string;
  children: ReactNode;
}

export interface HeaderProps {
  tab: Tab;
  onTab: (tab: Tab) => void;
  status: ServiceStatus | null;
  busy: boolean;
  error: string | null;
  onToggleRunning: () => void;
  onToggleEnabled: () => void;
}

export interface FooterProps {
  notice: Notice | null;
  dirty: boolean;
  applying: boolean;
  canRevert: boolean;
  onDefaults: () => void;
  onRevert: () => void;
  onApply: () => void;
}

export interface PreviewProps {
  config: Config;
  readings: Reading[];
}

export interface RingProps {
  lighting: Lighting | null;
}

export interface GaugesProps {
  config: Config;
  fans: FanReading[] | null;
  temperatures: Reading[];
}
