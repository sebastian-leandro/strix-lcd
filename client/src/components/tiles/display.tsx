import { CircleGauge } from "lucide-react";

import { BACKGROUNDS, CLOCK_FACES, MODES, SOURCES } from "../../constants/config.ts";
import type { DisplayTileProps } from "../../types/components/tiles.ts";
import { Preview } from "../preview.tsx";
import { Tile } from "./tile.tsx";

export function DisplayTile ({ config, readings, onOpen }: DisplayTileProps) {
  const sources = config.sensors.map(sensor => SOURCES.find(source => source.value === sensor.source)?.label).join(" and ");
  const look = config.mode === "clock" ? CLOCK_FACES[config.clockFace]?.label : `${sources} · ${BACKGROUNDS[config.background]?.label}`;

  return (
    <Tile label="Pump display" icon={<CircleGauge size={18} className="text-accent" />} onOpen={onOpen} className="col-span-2 row-span-2 gap-3">
      <div className="flex flex-1 items-center gap-5">
        <div className="size-[270px] shrink-0">
          <div className="w-78 origin-top-left scale-[0.865]">
            <Preview config={config} readings={readings} />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="text-2xl font-semibold tracking-tight">{MODES.find(mode => mode.value === config.mode)?.label}</span>
          {config.mode !== "animation" && <span className="text-sm text-ink-muted">{look}</span>}
          <span className="text-sm text-ink-muted">Brightness {config.brightness}% · {config.rotation}°</span>
        </div>
      </div>
    </Tile>
  );
}
