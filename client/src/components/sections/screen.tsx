import { SunMedium } from "lucide-react";

import { ROTATIONS } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import { Card } from "../card.tsx";
import { Field } from "../controls/field.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Slider } from "../controls/slider.tsx";

export function ScreenSection ({ config, onChange }: SectionProps) {
  return (
    <Card title="Screen" icon={<SunMedium size={16} />}>
      <Field label="Brightness">
        <Slider min={0} max={100} value={config.brightness} suffix="%" onChange={brightness => onChange({ brightness })} />
      </Field>
      <Field label="Rotation">
        <Segmented options={ROTATIONS} value={config.rotation} onChange={rotation => onChange({ rotation })} />
      </Field>
    </Card>
  );
}
