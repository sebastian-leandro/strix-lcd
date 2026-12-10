import { Droplets, Fan } from "lucide-react";

import { SOURCES } from "../constants/config.ts";
import type { GaugesProps } from "../types/components/layout.ts";
import { percentAt } from "../utils/curve.ts";
import { formatReading } from "../utils/format.ts";

export function Gauges ({ config, fans, temperatures }: GaugesProps) {
  const rpm = (channel: number): string => {
    const reading = fans?.find(fan => fan.channel === channel)?.rpm;
    return reading == null ? "--" : String(reading);
  };

  if (config.cooling.length === 0) {
    return (
      <div className="flex w-full flex-col gap-3 p-6">
        <p className="text-sm font-medium text-zinc-200">BIOS control</p>
        <p className="text-xs text-zinc-500">No curve is set; the BIOS drives every fan.</p>
        {(fans ?? []).map(fan => (
          <div key={fan.channel} className="flex items-center justify-between rounded-xl bg-black/30 px-4 py-3 ring-1 ring-white/10">
            <span className="text-sm text-zinc-400">Channel {fan.channel}</span>
            <span className="text-sm font-medium text-zinc-200 tabular-nums">{rpm(fan.channel)} RPM</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-4 p-6">
      {config.cooling.map((fan, index) => {
        const celsius = temperatures[index] ?? null;
        const target = celsius === null ? 100 : percentAt(fan.curve, celsius);
        const Icon = fan.pump ? Droplets : Fan;
        return (
          <div key={fan.channel} className="flex items-center gap-4 rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
            <div className="relative grid size-16 shrink-0 place-items-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3" className="stroke-white/10" />
                <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray={`${target} 100`} className="stroke-accent transition-all duration-700" />
              </svg>
              <Icon size={22} className={`text-zinc-300 ${fan.pump ? "" : "animate-spin [animation-duration:2s]"}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-100">{fan.label}</p>
              <p className="text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">{rpm(fan.channel)}<span className="ml-1 text-xs font-normal text-zinc-500">RPM</span></p>
              <p className="text-xs text-zinc-500 tabular-nums">
                {SOURCES.find(source => source.value === fan.source)?.label} {formatReading(celsius)}°C · target {target}%
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
