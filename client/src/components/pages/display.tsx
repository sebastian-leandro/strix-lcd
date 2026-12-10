import { MODES } from "../../constants/config.ts";
import type { DisplayPageProps } from "../../types/components/pages.ts";
import { Page } from "../page.tsx";
import { Preview } from "../preview.tsx";
import { DisplaySection } from "../sections/display.tsx";
import { ScreenSection } from "../sections/screen.tsx";
import { SensorsSection } from "../sections/sensors.tsx";
import { StyleSection } from "../sections/style.tsx";

export function DisplayPage ({ config, onChange, actions, readings }: DisplayPageProps) {
  return (
    <Page title="Display" subtitle="The round screen on the pump." actions={actions}>
      <div className="flex flex-wrap items-start gap-6">
        <aside aria-label="Preview" className="sticky top-0 flex max-w-sm flex-[1_1_300px] flex-col items-center gap-4 rounded-3xl bg-surface px-6 py-8 ring-1 ring-line">
          <Preview config={config} readings={readings} />
          <div className="text-center">
            <p className="text-sm font-medium">{MODES.find(mode => mode.value === config.mode)?.label}</p>
            <p className="text-xs text-ink-faint">Approximate preview{config.mode === "monitor" ? " · live values" : ""}</p>
          </div>
        </aside>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
          <DisplaySection config={config} onChange={onChange} />
          <SensorsSection config={config} onChange={onChange} />
          <StyleSection config={config} onChange={onChange} />
          <ScreenSection config={config} onChange={onChange} />
        </div>
      </div>
    </Page>
  );
}
