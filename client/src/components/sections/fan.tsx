import { X } from "lucide-react";

import { FAN_LABEL_MAX_BYTES, PUMP_MIN_PERCENT, SOURCES } from "../../constants/config.ts";
import type { FanCardProps } from "../../types/components/sections.ts";
import { raiseTo } from "../../utils/curve.ts";
import { Curve } from "../controls/curve.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Text } from "../controls/text.tsx";
import { Toggle } from "../controls/toggle.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function FanCard ({ fan, rpm, celsius, onChange, onRemove }: FanCardProps) {
  const name = fan.label || `Channel ${fan.channel}`;
  return (
    <Group
      title={name}
      accessory={
        <>
          <span className="text-xs text-ink-faint tabular-nums">Channel {fan.channel} · {rpm ?? "--"} RPM</span>
          <button type="button" aria-label={`Hand ${name} back to the BIOS`} title="Hand back to the BIOS" onClick={onRemove} className="rounded-md p-1 text-ink-faint transition hover:bg-ink/10 hover:text-ink">
            <X size={15} />
          </button>
        </>
      }
      note={celsius === null ? "Sensor unavailable: the fan runs at 100%." : undefined}
    >
      <Row label="Name">
        <Text label="Name" value={fan.label} maxBytes={FAN_LABEL_MAX_BYTES} onChange={label => onChange({ label })} />
      </Row>
      <Row label="Pump" hint={`Never below ${PUMP_MIN_PERCENT}%`}>
        <Toggle label="Pump" checked={fan.pump} onChange={() => onChange({ pump: !fan.pump, curve: fan.pump ? fan.curve : raiseTo(fan.curve, PUMP_MIN_PERCENT) })} />
      </Row>
      <Row label="Follows">
        <Segmented label="Follows" options={SOURCES} value={fan.source} onChange={source => onChange({ source })} />
      </Row>
      <Row>
        <Curve curve={fan.curve} floor={fan.pump ? PUMP_MIN_PERCENT : 0} celsius={celsius} onChange={curve => onChange({ curve })} />
      </Row>
    </Group>
  );
}
