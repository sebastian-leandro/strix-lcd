import { Lightbulb } from "lucide-react";

import { DEFAULT_LIGHTING, EFFECTS, LIGHT_PRESETS } from "../../constants/config.ts";
import type { LightingSectionProps } from "../../types/components/sections.ts";
import type { Lighting } from "../../types/config.ts";
import { Card } from "../card.tsx";
import { Color } from "../controls/color.tsx";
import { Field } from "../controls/field.tsx";
import { Slider } from "../controls/slider.tsx";
import { Toggle } from "../controls/toggle.tsx";

export function LightingSection ({ config, onChange, firmware }: LightingSectionProps) {
  const { lighting } = config;
  const effect = EFFECTS.find(option => option.value === lighting?.effect);
  const change = (patch: Partial<Lighting>) => lighting && onChange({ lighting: { ...lighting, ...patch } });
  const badge = firmware === undefined ? "Looking for the controller" : firmware ? `ASRock Polychrome ${firmware}` : "Controller not found";

  return (
    <Card title="Motherboard ARGB" icon={<Lightbulb size={16} />} badge={badge}>
      <Toggle label="Control the lights from Strix LCD" checked={lighting !== null} onChange={() => onChange({ lighting: lighting ? null : DEFAULT_LIGHTING })} />
      {lighting && (
        <>
          <Field label="Effect">
            <div className="grid grid-cols-4 gap-2 xl:grid-cols-7">
              {EFFECTS.map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => change({ effect: option.value })}
                  className={`flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-xs font-medium transition ${option.value === lighting.effect ? "bg-white/10 text-zinc-50 ring-1 ring-accent/60" : "bg-black/30 text-zinc-400 ring-1 ring-white/10 hover:text-zinc-100"}`}
                >
                  <span
                    className="size-4 rounded-full"
                    style={{ background: option.value === "off" ? "#27272a" : option.color ? lighting.color : "conic-gradient(#f43f5e, #facc15, #22c55e, #3b82f6, #a855f7, #f43f5e)" }}
                  />
                  {option.label}
                </button>
              ))}
            </div>
          </Field>
          {effect?.color && (
            <Field label="Color">
              <Color value={lighting.color} presets={LIGHT_PRESETS} onChange={color => change({ color })} />
            </Field>
          )}
          {effect?.speed && (
            <Field label="Speed">
              <Slider min={0} max={100} value={lighting.speed} suffix="%" onChange={speed => change({ speed })} />
            </Field>
          )}
        </>
      )}
      <p className="text-xs text-zinc-500">
        {lighting ? "The controller runs the effect and keeps it after a reboot." : "The lights keep their last effect."}
      </p>
    </Card>
  );
}
