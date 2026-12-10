import { ROTATIONS } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import { Segmented } from "../controls/segmented.tsx";
import { Slider } from "../controls/slider.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function ScreenSection ({ config, onChange }: SectionProps) {
  return (
    <Group title="Screen">
      <Row label="Brightness">
        <Slider label="Brightness" min={0} max={100} value={config.brightness} suffix="%" onChange={brightness => onChange({ brightness })} />
      </Row>
      <Row label="Rotation">
        <Segmented label="Rotation" options={ROTATIONS} value={config.rotation} onChange={rotation => onChange({ rotation })} />
      </Row>
    </Group>
  );
}
