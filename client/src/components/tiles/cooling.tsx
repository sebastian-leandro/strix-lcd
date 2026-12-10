import { Fan } from "lucide-react";

import { SOURCES } from "../../constants/config.ts";
import type { CoolingTileProps } from "../../types/components/tiles.ts";
import { percentAt } from "../../utils/curve.ts";
import { formatDegrees } from "../../utils/format.ts";
import { Tile } from "./tile.tsx";

export function CoolingTile ({ config, fans, temperatures, onOpen }: CoolingTileProps) {
  const rpm = (channel: number): string => {
    const reading = fans?.find(fan => fan.channel === channel)?.rpm;
    return reading == null ? "--" : reading.toLocaleString("en-US");
  };
  const controlled = config.cooling.length > 0;

  return (
    <Tile label="Cooling" icon={<Fan size={18} className="text-accent" />} onOpen={onOpen} className="col-span-2 gap-4 lg:col-span-3">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4 overflow-hidden">
        {controlled && config.cooling.map((fan, index) => {
          const celsius = temperatures[index] ?? null;
          const target = celsius === null ? 100 : percentAt(fan.curve, celsius);
          return (
            <div key={fan.channel} className="flex min-w-0 flex-col gap-2">
              <span className="truncate text-[13px] text-ink-muted">{fan.label}</span>
              <span className="text-3xl leading-none font-semibold tabular-nums">{rpm(fan.channel)}<span className="ml-1 text-xs font-medium text-ink-faint">RPM</span></span>
              <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${target}%` }} />
              </div>
              <span className="text-xs text-ink-faint tabular-nums">{SOURCES.find(source => source.value === fan.source)?.label} {formatDegrees(celsius)}°C → {target}%</span>
            </div>
          );
        })}
        {!controlled && (fans ?? []).map(fan => (
          <div key={fan.channel} className="flex flex-col gap-2">
            <span className="text-[13px] text-ink-muted">Channel {fan.channel}</span>
            <span className="text-3xl leading-none font-semibold tabular-nums">{rpm(fan.channel)}<span className="ml-1 text-xs font-medium text-ink-faint">RPM</span></span>
            <span className="text-xs text-ink-faint">BIOS curve</span>
          </div>
        ))}
      </div>
    </Tile>
  );
}
