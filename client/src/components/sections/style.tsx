import { Palette } from "lucide-react";

import { COLOR_PRESETS, FONTS } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import type { Style } from "../../types/config.ts";
import { Card } from "../card.tsx";
import { Color } from "../controls/color.tsx";
import { Field } from "../controls/field.tsx";
import { Segmented } from "../controls/segmented.tsx";

export function StyleSection ({ config, onChange }: SectionProps) {
  const { style } = config;
  const change = (patch: Partial<Style>) => onChange({ style: { ...style, ...patch } });

  return (
    <Card title="Style" icon={<Palette size={16} />} badge={config.mode === "monitor" ? undefined : "Hardware monitor only"}>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Field label="Title">
          <Color value={style.titleColor} presets={COLOR_PRESETS} onChange={titleColor => change({ titleColor })} />
          <Segmented options={FONTS} value={style.titleFont} onChange={titleFont => change({ titleFont })} />
        </Field>
        <Field label="Value">
          <Color value={style.valueColor} presets={COLOR_PRESETS} onChange={valueColor => change({ valueColor })} />
          <Segmented options={FONTS} value={style.valueFont} onChange={valueFont => change({ valueFont })} />
        </Field>
      </div>
    </Card>
  );
}
