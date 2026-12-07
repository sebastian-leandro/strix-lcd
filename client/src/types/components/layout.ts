import type { ReactNode } from "react";

import type { Reading, ServiceStatus } from "../bridge.ts";
import type { Config } from "../config.ts";
import type { Notice } from "../ui.ts";

export interface CardProps {
  title: string;
  icon: ReactNode;
  badge?: string;
  children: ReactNode;
}

export interface HeaderProps {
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
