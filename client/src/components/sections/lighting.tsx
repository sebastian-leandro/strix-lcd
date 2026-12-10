import { DEFAULT_LIGHTING, EFFECTS, LIGHT_PRESETS } from "../../constants/config.ts";
import type { LightingSectionProps } from "../../types/components/sections.ts";
import type { Lighting } from "../../types/config.ts";
import { Color } from "../controls/color.tsx";
import { Slider } from "../controls/slider.tsx";
import { Toggle } from "../controls/toggle.tsx";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";

export function LightingSection ({ config, onChange, firmware }: LightingSectionProps) {
  const { lighting } = config;
  const effect = EFFECTS.find(option => option.value === lighting?.effect);
  const change = (patch: Partial<Lighting>) => lighting && onChange({ lighting: { ...lighting, ...patch } });
  const controller = firmware === undefined ? "Looking for the controller" : firmware ? `ASRock Polychrome ${firmware}` : "Controller not found";

  return (
    <Group
      title="Motherboard ARGB"
      accessory={<span className="text-xs text-ink-faint">{controller}</span>}
      note={lighting ? "The controller runs the effect and keeps it after a reboot." : "The lights keep their last effect."}
    >
      <Row label="Control the lights">
        <Toggle label="Control the lights" checked={lighting !== null} onChange={() => onChange({ lighting: lighting ? null : DEFAULT_LIGHTING })} />
      </Row>
      {lighting && (
        <>
          <Row>
            <div role="group" aria-label="Effect" className="grid grid-cols-4 gap-2 xl:grid-cols-7">
              {EFFECTS.map(option => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={option.value === lighting.effect}
                  onClick={() => change({ effect: option.value })}
                  className={`flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-xs font-medium transition ${option.value === lighting.effect ? "bg-accent/15 text-ink ring-1 ring-accent" : "bg-fill text-ink-muted hover:text-ink"}`}
                >
                  <span
                    className="size-4 rounded-full"
                    style={{ background: option.value === "off" ? "#27272a" : option.color ? lighting.color : "conic-gradient(#f43f5e, #facc15, #22c55e, #3b82f6, #a855f7, #f43f5e)" }}
                  />
                  {option.label}
                </button>
              ))}
            </div>
          </Row>
          {effect?.color && (
            <Row label="Color">
              <Color label="Color" value={lighting.color} presets={LIGHT_PRESETS} onChange={color => change({ color })} />
            </Row>
          )}
          {effect?.speed && (
            <Row label="Speed">
              <Slider label="Speed" min={0} max={100} value={lighting.speed} suffix="%" onChange={speed => change({ speed })} />
            </Row>
          )}
        </>
      )}
    </Group>
  );
}
