import type { SensorTileProps } from "../../types/components/tiles.ts";
import { formatDegrees } from "../../utils/format.ts";
import { Tile } from "./tile.tsx";

export function SensorTile ({ sensor, reading, caption }: SensorTileProps) {
  const Icon = sensor.icon;
  const percent = reading == null ? 0 : Math.min(100, Math.max(0, reading));

  return (
    <Tile label={sensor.label} icon={<Icon size={18} className="text-accent" />} className="justify-between">
      <span className="text-[54px] leading-none font-semibold tracking-tight tabular-nums">{formatDegrees(reading)}°</span>
      <div className="flex flex-col gap-2">
        <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#64d2ff] via-[#30d158] to-[#ffd60a] transition-[width] duration-700" style={{ width: `${percent}%` }} />
        </div>
        <span className="text-xs text-ink-faint">{caption ?? sensor.detail}</span>
      </div>
    </Tile>
  );
}
