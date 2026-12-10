import type { ServicePanelProps } from "../types/components/layout.ts";
import { Button } from "./controls/button.tsx";
import { Toggle } from "./controls/toggle.tsx";

export function ServicePanel ({ status, busy, error, onToggleRunning, onToggleEnabled }: ServicePanelProps) {
  const active = status?.active ?? false;
  return (
    <>
      <div className="flex items-center gap-2.5">
        <span className={`size-2.5 rounded-full ${active ? "bg-[#30d158] shadow-[0_0_8px] shadow-[#30d158]" : "bg-ink-faint"}`} />
        <h2 className="text-[15px] font-semibold">{status === null ? "Checking the service" : active ? "Service running" : "Service stopped"}</h2>
      </div>
      <p className="text-xs text-ink-muted">Drives the pump screen, the fan curves and the lights in the background.</p>
      <div className="flex items-center justify-between gap-3 text-sm">
        Start at login
        <Toggle label="Start at login" checked={status?.enabled ?? false} disabled={busy || status === null} onChange={onToggleEnabled} />
      </div>
      <Button variant={active ? "secondary" : "primary"} disabled={busy || status === null} onClick={onToggleRunning}>
        {active ? "Stop service" : "Start service"}
      </Button>
      {error && <p className="text-xs text-[#ff453a]">{error}</p>}
    </>
  );
}
