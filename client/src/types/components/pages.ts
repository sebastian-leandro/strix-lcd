import type { ReactNode } from "react";

import type { FanReading, Reading, ServiceStatus } from "../bridge.ts";
import type { Config } from "../config.ts";
import type { Tab } from "../ui.ts";

export interface EditorPageProps {
  config: Config;
  onChange: (patch: Partial<Config>) => void;
  actions: ReactNode;
}

export interface DisplayPageProps extends EditorPageProps {
  readings: Reading[];
}

export interface LightingPageProps extends EditorPageProps {
  firmware: string | null | undefined;
}

export interface CoolingPageProps extends EditorPageProps {
  fans: FanReading[] | null;
  temperatures: Reading[];
}

export interface OverviewPageProps {
  config: Config;
  readings: Reading[];
  sensors: Reading[];
  fans: FanReading[] | null;
  temperatures: Reading[];
  status: ServiceStatus | null;
  busy: boolean;
  onToggleRunning: () => void;
  onOpen: (tab: Tab) => void;
}
