import { Plus } from "lucide-react";

import { DEFAULT_CURVE } from "../../constants/config.ts";
import type { CoolingSectionProps } from "../../types/components/sections.ts";
import type { FanChannel } from "../../types/config.ts";
import { Button } from "../controls/button.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";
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
      <Group
        title="Fan channels"
        accessory={<span className="text-xs text-ink-faint">{fans === null ? "Looking for the controller" : `${fans.length} found`}</span>}
        note="Channels without a curve stay with the BIOS. Stopping the service hands every channel back to it."
      >
        {fans !== null && fans.length === 0 && <Row><p className="text-sm text-ink-muted">No supported fan controller (Nuvoton nct67xx) was found.</p></Row>}
        {free.map(fan => (
          <Row key={fan.channel} label={`Channel ${fan.channel}`} hint={`${fan.rpm ?? "--"} RPM · BIOS curve`}>
            <Button onClick={() => add(fan.channel)}>
              <Plus size={14} />
              Add a curve
            </Button>
          </Row>
        ))}
        {fans !== null && fans.length > 0 && free.length === 0 && <Row><p className="text-sm text-ink-muted">Every channel has a curve.</p></Row>}
      </Group>
    </>
  );
}
