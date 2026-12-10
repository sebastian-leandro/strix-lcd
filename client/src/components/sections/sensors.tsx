import { Plus, X } from "lucide-react";

import { LABEL_MAX_BYTES, MAX_SENSORS, SECOND_SENSOR, SOURCES } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import type { SensorSlot } from "../../types/config.ts";
import { Button } from "../controls/button.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Text } from "../controls/text.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function SensorsSection ({ config, onChange }: SectionProps) {
  const { sensors } = config;
  const replace = (index: number, patch: Partial<SensorSlot>) => onChange({ sensors: sensors.map((sensor, current) => current === index ? { ...sensor, ...patch } : sensor) });
  const name = (index: number): string => sensors.length === 1 ? "Sensor" : index === 0 ? "Top" : "Bottom";

  return (
    <Group title="Sensors" note={config.mode === "monitor" ? undefined : "Shown in Hardware monitor mode."}>
      {sensors.map((sensor, index) => (
        <Row key={index} label={name(index)}>
          <Text label={`${name(index)} label`} value={sensor.label} maxBytes={LABEL_MAX_BYTES} onChange={label => replace(index, { label })} />
          <Segmented label={`${name(index)} source`} options={SOURCES} value={sensor.source} onChange={source => replace(index, { source })} />
          {sensors.length > 1 && (
            <button type="button" aria-label={`Remove the ${name(index).toLowerCase()} sensor`} onClick={() => onChange({ sensors: sensors.filter((_, current) => current !== index) })} className="rounded-md p-1.5 text-ink-faint transition hover:bg-ink/10 hover:text-ink">
              <X size={16} />
            </button>
          )}
        </Row>
      ))}
      {sensors.length < MAX_SENSORS && (
        <Row label="Second sensor" hint="Splits the screen in two">
          <Button onClick={() => onChange({ sensors: [...sensors, SECOND_SENSOR] })}>
            <Plus size={14} />
            Add
          </Button>
        </Row>
      )}
    </Group>
  );
}
