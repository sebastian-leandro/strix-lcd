import { Gauge, Power } from "lucide-react";

import type { HeaderProps } from "../types/components/layout.ts";
import { Button } from "./controls/button.tsx";
import { Toggle } from "./controls/toggle.tsx";

export function Header ({ status, busy, error, onToggleRunning, onToggleEnabled }: HeaderProps) {
  const active = status?.active ?? false;
  return (
    <header className="flex items-center justify-between gap-6 px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-glow text-zinc-950 shadow-lg shadow-glow/20">
          <Gauge size={20} strokeWidth={2.5} />
        </span>
        <div>
          <h1 className="text-base font-semibold tracking-tight">Strix LCD</h1>
          <p className="text-xs text-zinc-500">ROG Strix LC III LCD</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        {error && <span className="max-w-64 truncate text-xs text-rose-400" title={error}>{error}</span>}
        <span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium ring-1 ring-white/10">
          <span className={`size-2 rounded-full ${active ? "bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" : "bg-zinc-500"}`} />
          {status === null ? "Checking service" : active ? "Service running" : "Service stopped"}
        </span>
        <Toggle label="Start at login" checked={status?.enabled ?? false} disabled={busy || status === null} onChange={onToggleEnabled} />
        <Button disabled={busy || status === null} onClick={onToggleRunning}>
          <Power size={15} />
          {active ? "Stop" : "Start"}
        </Button>
      </div>
    </header>
  );
}
