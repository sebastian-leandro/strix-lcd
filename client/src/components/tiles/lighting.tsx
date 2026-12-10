import { Lightbulb } from "lucide-react";

import { EFFECTS } from "../../constants/config.ts";
import type { LightingTileProps } from "../../types/components/tiles.ts";
import { Ring } from "../ring.tsx";
import { Tile } from "./tile.tsx";

export function LightingTile ({ lighting, onOpen }: LightingTileProps) {
  return (
    <Tile label="Lighting" icon={<Lightbulb size={18} className="text-accent" />} onOpen={onOpen} className="gap-3">
      <div className="flex flex-1 items-center gap-4">
        <Ring lighting={lighting} size={88} />
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xl font-semibold">{lighting ? EFFECTS.find(effect => effect.value === lighting.effect)?.label : "Not controlled"}</span>
          <span className="font-mono text-xs text-ink-faint uppercase">{lighting ? lighting.color : "Last effect kept"}</span>
        </div>
      </div>
    </Tile>
  );
}
