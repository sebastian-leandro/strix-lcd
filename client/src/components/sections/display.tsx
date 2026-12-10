import { BACKGROUNDS, CLOCK_FACES, MODES } from "../../constants/config.ts";
import type { SectionProps } from "../../types/components/sections.ts";
import { Segmented } from "../controls/segmented.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function DisplaySection ({ config, onChange }: SectionProps) {
  return (
    <Group title="Mode">
      <Row label="Shows">
        <Segmented label="Mode" options={MODES} value={config.mode} onChange={mode => onChange({ mode })} />
      </Row>
      {config.mode === "monitor" && (
        <Row label="Background">
          <Segmented label="Background" options={BACKGROUNDS} value={config.background} onChange={background => onChange({ background })} />
        </Row>
      )}
      {config.mode === "clock" && (
        <Row label="Clock face">
          <Segmented label="Clock face" options={CLOCK_FACES} value={config.clockFace} onChange={clockFace => onChange({ clockFace })} />
        </Row>
      )}
    </Group>
  );
}
