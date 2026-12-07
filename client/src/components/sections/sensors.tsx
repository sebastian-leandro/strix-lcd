import { Cpu, Plus, X } from "lucide-react";

import { LABEL_MAX_BYTES, MAX_SENSORS, SECOND_SENSOR, SOURCES } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import type { SensorSlot } from "../../types/config.ts";
import { Card } from "../card.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Text } from "../controls/text.tsx";

export function SensorsSection ({ config, onChange }: SectionProps) {
  const { sensors } = config;
  const replace = (index: number, patch: Partial<SensorSlot>) => onChange({ sensors: sensors.map((sensor, current) => current === index ? { ...sensor, ...patch } : sensor) });

  return (
    <Card title="Sensors" icon={<Cpu size={16} />} badge={config.mode === "monitor" ? undefined : "Hardware monitor only"}>
      {sensors.map((sensor, index) => (
        <div key={index} className="flex items-center gap-3">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-black/30 text-xs font-semibold text-zinc-400">{index + 1}</span>
          <Text value={sensor.label} maxBytes={LABEL_MAX_BYTES} onChange={label => replace(index, { label })} />
          <Segmented options={SOURCES} value={sensor.source} onChange={source => replace(index, { source })} />
          {sensors.length > 1 && (
            <button type="button" onClick={() => onChange({ sensors: sensors.filter((_, current) => current !== index) })} className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200">
              <X size={16} />
            </button>
          )}
        </div>
      ))}
      {sensors.length < MAX_SENSORS && (
        <button type="button" onClick={() => onChange({ sensors: [...sensors, SECOND_SENSOR] })} className="flex w-fit items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-400 ring-1 ring-white/10 ring-dashed transition hover:text-zinc-100">
          <Plus size={15} />
          Add a second sensor (splits the screen)
        </button>
      )}
    </Card>
  );
}
