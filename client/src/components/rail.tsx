import { Palette, Power } from "lucide-react";

import icon from "../assets/icon.svg";
import { TABS } from "../constants/config.ts";
import { RAIL_ITEM, RAIL_TIP } from "../constants/styles.ts";
import type { RailProps } from "../types/components/layout.ts";

export function Rail ({ tab, onTab, onPanel, status }: RailProps) {
  const item = (selected: boolean): string => `${RAIL_ITEM} ${selected ? "bg-accent/15 text-accent" : "text-ink-muted hover:bg-ink/5 hover:text-ink"}`;
  const service = status === null ? "Checking the service" : status.active ? "Service running" : "Service stopped";

  return (
    <nav aria-label="Sections" className="flex w-16 shrink-0 flex-col items-center gap-1.5 border-r border-line bg-rail py-3.5">
      <img src={icon} alt="" className="mb-3.5 size-9" />
      {TABS.map(({ value, label, icon: Icon }) => (
        <button key={value} type="button" aria-label={label} aria-current={value === tab ? "page" : undefined} onClick={() => onTab(value)} className={item(value === tab)}>
          <Icon size={20} />
          <span className={RAIL_TIP}>{label}</span>
        </button>
      ))}
      <div className="flex-1" />
      <button type="button" aria-label="Appearance" onClick={() => onPanel("appearance")} className={item(false)}>
        <Palette size={20} />
        <span className={RAIL_TIP}>Appearance</span>
      </button>
      <button type="button" aria-label={service} onClick={() => onPanel("service")} className={item(false)}>
        <Power size={20} />
        <span className={`absolute top-2 right-2 size-2 rounded-full ring-2 ring-rail ${status?.active ? "bg-[#30d158]" : "bg-ink-faint"}`} />
        <span className={RAIL_TIP}>{service}</span>
      </button>
    </nav>
  );
}
