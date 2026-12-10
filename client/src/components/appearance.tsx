import { ACCENTS, DENSITIES, THEMES } from "../constants/appearance.ts";
import type { Accent } from "../types/appearance.ts";
import type { AppearancePanelProps } from "../types/components/layout.ts";
import { Segmented } from "./controls/segmented.tsx";

export function AppearancePanel ({ appearance, error, onChange }: AppearancePanelProps) {
  return (
    <>
      <h2 className="text-[15px] font-semibold">Appearance</h2>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-ink-muted">Theme</span>
        <Segmented label="Theme" options={THEMES} value={appearance.theme} onChange={theme => onChange({ theme })} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-ink-muted">Accent</span>
        <div role="group" aria-label="Accent" className="flex gap-3">
          {(Object.keys(ACCENTS) as Accent[]).map(accent => (
            <button
              key={accent}
              type="button"
              aria-label={accent}
              aria-pressed={accent === appearance.accent}
              onClick={() => onChange({ accent })}
              style={{ background: ACCENTS[accent][appearance.theme] }}
              className={`size-6 rounded-full transition hover:scale-110 ${accent === appearance.accent ? "outline-2 outline-offset-2 outline-ink" : ""}`}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-ink-muted">Density</span>
        <Segmented label="Density" options={DENSITIES} value={appearance.density} onChange={density => onChange({ density })} />
      </div>
      {error && <p className="text-xs text-[#ff453a]">{error}</p>}
    </>
  );
}
