import type { ReactNode } from "react";

import type { Appearance } from "../appearance.ts";
import type { Reading, ServiceStatus } from "../bridge.ts";
import type { Config, Lighting } from "../config.ts";
import type { Notice, Panel, Tab } from "../ui.ts";

export interface RailProps {
  tab: Tab;
  onTab: (tab: Tab) => void;
  onPanel: (panel: Panel) => void;
  status: ServiceStatus | null;
}

export interface PopoverProps {
  label: string;
  onClose: () => void;
  children: ReactNode;
}

export interface PageProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export interface ChangesProps {
  notice: Notice | null;
  dirty: boolean;
  applying: boolean;
  canRevert: boolean;
  onDefaults: () => void;
  onRevert: () => void;
  onApply: () => void;
}

export interface GroupProps {
  title?: string;
  accessory?: ReactNode;
  note?: string;
  children: ReactNode;
}

export interface RowProps {
  label?: string;
  hint?: string;
  children: ReactNode;
}

export interface AppearancePanelProps {
  appearance: Appearance;
  error: string | null;
  onChange: (patch: Partial<Appearance>) => void;
}

export interface ServicePanelProps {
  status: ServiceStatus | null;
  busy: boolean;
  error: string | null;
  onToggleRunning: () => void;
  onToggleEnabled: () => void;
}

export interface PreviewProps {
  config: Config;
  readings: Reading[];
}

export interface RingProps {
  lighting: Lighting | null;
  size: number;
}

export interface SparklineProps {
  label: string;
  values: number[];
  ceiling: number;
  unit: string;
}

export interface StatProps {
  label: string;
  value: string;
  unit?: string;
}
