import { Gauge, Power } from "lucide-react";

import { TABS } from "../constants/config.ts";
import type { HeaderProps } from "../types/components/layout.ts";
import { Button } from "./controls/button.tsx";
import { Toggle } from "./controls/toggle.tsx";

export function Header ({ tab, onTab, status, busy, error, onToggleRunning, onToggleEnabled }: HeaderProps) {
  const active = status?.active ?? false;
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-glow text-zinc-950 shadow-lg shadow-glow/20">
          <Gauge size={20} strokeWidth={2.5} />
        </span>
        <div>
          <h1 className="text-base font-semibold tracking-tight">Strix LCD</h1>
          <p className="text-xs text-zinc-500">ROG Strix LC III LCD</p>
        </div>
      </div>
      <nav className="flex gap-1 rounded-2xl bg-black/40 p-1 ring-1 ring-white/10">
        {TABS.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => onTab(value)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${value === tab ? "bg-white/10 text-zinc-50 shadow-sm ring-1 ring-accent/50" : "text-zinc-400 hover:text-zinc-100"}`}
          >
            <Icon size={16} className={value === tab ? "text-accent" : ""} />
            {label}
          </button>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-4">
        {error && <span className="max-w-48 truncate text-xs text-rose-400" title={error}>{error}</span>}
        <span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium ring-1 ring-white/10">
          <span className={`size-2 rounded-full ${active ? "bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" : "bg-zinc-500"}`} />
          {status === null ? "Checking" : active ? "Running" : "Stopped"}
        </span>
        <Toggle label="At login" checked={status?.enabled ?? false} disabled={busy || status === null} onChange={onToggleEnabled} />
        <Button disabled={busy || status === null} onClick={onToggleRunning}>
          <Power size={15} />
          {active ? "Stop" : "Start"}
        </Button>
      </div>
    </header>
  );
}
