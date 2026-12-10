import { Power } from "lucide-react";

import type { ServiceTileProps } from "../../types/components/tiles.ts";
import { Tile } from "./tile.tsx";

export function ServiceTile ({ status, busy, onToggleRunning }: ServiceTileProps) {
  const active = status?.active ?? false;
  return (
    <Tile label="Service" icon={<Power size={18} className="text-accent" />} className="items-center justify-between text-center">
      <button
        type="button"
        aria-label={active ? "Stop the service" : "Start the service"}
        disabled={busy || status === null}
        onClick={onToggleRunning}
        className={`grid size-15 place-items-center rounded-full transition disabled:opacity-40 ${active ? "bg-[#30d158] text-black shadow-[0_0_24px] shadow-[#30d158]/40" : "bg-fill text-ink hover:bg-ink/15"}`}
      >
        <Power size={24} strokeWidth={2.5} />
      </button>
      <div className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold">{status === null ? "Checking" : active ? "Running" : "Stopped"}</span>
        <span className="text-xs text-ink-faint">{status?.enabled ? "Starts at login" : "Starts manually"}</span>
      </div>
    </Tile>
  );
}
