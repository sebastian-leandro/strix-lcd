import { Gauge } from "lucide-react";

import type { PerformanceTileProps } from "../../types/components/tiles.ts";
import { average, formatGhz, formatNumber, governorLabel, limitText } from "../../utils/performance.ts";
import { Tile } from "./tile.tsx";

export function PerformanceTile ({ performance, onOpen }: PerformanceTileProps) {
  const gpu = performance?.gpu;
  const cpu = performance?.cpu;

  return (
    <Tile label="Performance" icon={<Gauge size={18} className="text-accent" />} onOpen={onOpen} className="justify-between">
      <div className="flex flex-col gap-1.5">
        <span className="flex items-baseline justify-between gap-2 text-sm">
          <span className="text-ink-muted">GPU</span>
          <span className="font-semibold tabular-nums">{gpu ? `${formatNumber(gpu.power)} W · ${formatNumber(gpu.coreClock)} MHz` : "--"}</span>
        </span>
        <span className="flex items-baseline justify-between gap-2 text-sm">
          <span className="text-ink-muted">CPU</span>
          <span className="font-semibold tabular-nums">{cpu ? `${formatGhz(average(cpu.cores))} GHz · ${governorLabel(cpu.governor)}` : "--"}</span>
        </span>
      </div>
      <span className="truncate text-xs text-ink-faint">{gpu ? `GPU limited by: ${limitText(gpu.limits)}` : "Live clocks and power"}</span>
    </Tile>
  );
}
