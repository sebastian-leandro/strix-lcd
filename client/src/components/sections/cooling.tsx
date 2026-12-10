import { Plus, Wind } from "lucide-react";

import { DEFAULT_CURVE } from "../../constants/config.ts";
import type { CoolingSectionProps } from "../../types/components/sections.ts";
import type { FanChannel } from "../../types/config.ts";
import { Card } from "../card.tsx";
import { FanCard } from "./fan.tsx";

export function CoolingSection ({ config, onChange, fans, temperatures }: CoolingSectionProps) {
  const { cooling } = config;
  const replace = (index: number, patch: Partial<FanChannel>) => onChange({ cooling: cooling.map((fan, current) => current === index ? { ...fan, ...patch } : fan) });
  const free = (fans ?? []).filter(fan => !cooling.some(channel => channel.channel === fan.channel));
  const add = (channel: number) => onChange({ cooling: [...cooling, { channel, label: `Fan ${channel}`, pump: false, source: "cpu", curve: DEFAULT_CURVE }] });

  return (
    <>
      {cooling.map((fan, index) => (
        <FanCard
          key={fan.channel}
          fan={fan}
          rpm={fans?.find(reading => reading.channel === fan.channel)?.rpm}
          celsius={temperatures[index] ?? null}
          onChange={patch => replace(index, patch)}
          onRemove={() => onChange({ cooling: cooling.filter((_, current) => current !== index) })}
        />
      ))}
      <Card title="Fan channels" icon={<Wind size={16} />} badge={fans === null ? "Looking for the controller" : `${fans.length} found`}>
        {fans !== null && fans.length === 0 && <p className="text-sm text-zinc-400">No supported fan controller (Nuvoton nct67xx) was found.</p>}
        {free.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {free.map(fan => (
              <button key={fan.channel} type="button" onClick={() => add(fan.channel)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-400 ring-1 ring-white/10 ring-dashed transition hover:text-zinc-100">
                <Plus size={15} />
                Channel {fan.channel}
                <span className="text-xs text-zinc-500 tabular-nums">{fan.rpm ?? "--"} RPM</span>
              </button>
            ))}
          </div>
        )}
        <p className="text-xs text-zinc-500">Channels without a curve stay with the BIOS. Stopping the service hands every channel back to it.</p>
      </Card>
    </>
  );
}
