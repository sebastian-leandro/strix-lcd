import { Droplets, Fan, X } from "lucide-react";

import { FAN_LABEL_MAX_BYTES, PUMP_MIN_PERCENT, SOURCES } from "../../constants/config.ts";
import type { FanCardProps } from "../../types/components/sections.ts";
import { percentAt, raiseTo } from "../../utils/curve.ts";
import { Card } from "../card.tsx";
import { Curve } from "../controls/curve.tsx";
import { Field } from "../controls/field.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Text } from "../controls/text.tsx";
import { Toggle } from "../controls/toggle.tsx";

export function FanCard ({ fan, rpm, celsius, onChange, onRemove }: FanCardProps) {
  const floor = fan.pump ? PUMP_MIN_PERCENT : 0;
  const hint = celsius === null ? "Sensor unavailable: runs at 100%" : `${celsius.toFixed(1)}°C now → ${percentAt(fan.curve, celsius)}%`;

  return (
    <Card title={fan.label || `Channel ${fan.channel}`} icon={fan.pump ? <Droplets size={16} /> : <Fan size={16} />} badge={`Channel ${fan.channel} · ${rpm ?? "--"} RPM`}>
      <div className="flex items-center gap-4">
        <Text value={fan.label} maxBytes={FAN_LABEL_MAX_BYTES} onChange={label => onChange({ label })} />
        <Toggle label="Pump" checked={fan.pump} onChange={() => onChange({ pump: !fan.pump, curve: fan.pump ? fan.curve : raiseTo(fan.curve, PUMP_MIN_PERCENT) })} />
        <button type="button" title="Hand back to the BIOS" onClick={onRemove} className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200">
          <X size={16} />
        </button>
      </div>
      <Field label="Follows">
        <Segmented options={SOURCES} value={fan.source} onChange={source => onChange({ source })} />
      </Field>
      <Field label="Curve" hint={hint}>
        <Curve curve={fan.curve} floor={floor} celsius={celsius} onChange={curve => onChange({ curve })} />
      </Field>
    </Card>
  );
}
