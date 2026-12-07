import { MonitorSmartphone } from "lucide-react";

import { BACKGROUNDS, CLOCK_FACES, MODES } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import { Card } from "../card.tsx";
import { Field } from "../controls/field.tsx";
import { Segmented } from "../controls/segmented.tsx";

export function DisplaySection ({ config, onChange }: SectionProps) {
  return (
    <Card title="Display" icon={<MonitorSmartphone size={16} />}>
      <Field label="Mode">
        <Segmented options={MODES} value={config.mode} onChange={mode => onChange({ mode })} />
      </Field>
      {config.mode === "monitor" && (
        <Field label="Background">
          <Segmented options={BACKGROUNDS} value={config.background} onChange={background => onChange({ background })} />
        </Field>
      )}
      {config.mode === "clock" && (
        <Field label="Clock face">
          <Segmented options={CLOCK_FACES} value={config.clockFace} onChange={clockFace => onChange({ clockFace })} />
        </Field>
      )}
    </Card>
  );
}
