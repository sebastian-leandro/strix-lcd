import type { Config } from "../config.ts";

export interface SectionProps {
  config: Config;
  onChange: (patch: Partial<Config>) => void;
}
