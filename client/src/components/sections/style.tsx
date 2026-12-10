import { COLOR_PRESETS, FONTS } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import type { Style } from "../../types/config.ts";
import { Color } from "../controls/color.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function StyleSection ({ config, onChange }: SectionProps) {
  const { style } = config;
  const change = (patch: Partial<Style>) => onChange({ style: { ...style, ...patch } });

  return (
    <Group title="Style" note={config.mode === "monitor" ? undefined : "Used in Hardware monitor mode."}>
      <Row label="Title color">
        <Color label="Title color" value={style.titleColor} presets={COLOR_PRESETS} onChange={titleColor => change({ titleColor })} />
      </Row>
      <Row label="Value color">
        <Color label="Value color" value={style.valueColor} presets={COLOR_PRESETS} onChange={valueColor => change({ valueColor })} />
      </Row>
      <Row label="Title font">
        <Segmented label="Title font" options={FONTS} value={style.titleFont} onChange={titleFont => change({ titleFont })} />
      </Row>
      <Row label="Value font">
        <Segmented label="Value font" options={FONTS} value={style.valueFont} onChange={valueFont => change({ valueFont })} />
      </Row>
    </Group>
  );
}
