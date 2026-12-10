import { useState } from "react";

import { Footer } from "./components/footer.tsx";
import { Gauges } from "./components/gauges.tsx";
import { Header } from "./components/header.tsx";
import { Preview } from "./components/preview.tsx";
import { Ring } from "./components/ring.tsx";
import { CoolingSection } from "./components/sections/cooling.tsx";
import { DisplaySection } from "./components/sections/display.tsx";
import { LightingSection } from "./components/sections/lighting.tsx";
import { ScreenSection } from "./components/sections/screen.tsx";
import { SensorsSection } from "./components/sections/sensors.tsx";
import { StyleSection } from "./components/sections/style.tsx";

import { useConfig } from "./hooks/config.ts";
import { useFans } from "./hooks/fans.ts";
import { useLightingController } from "./hooks/lighting.ts";
import { useSensors } from "./hooks/sensors.ts";
import { useService } from "./hooks/service.ts";

import type { Tab } from "./types/ui.ts";

export default function App() {
  const [tab, setTab] = useState<Tab>("display");
  const config = useConfig();
  const service = useService();
  const firmware = useLightingController();
  const { draft } = config;
  const readings = useSensors(
    draft?.sensors.map((sensor) => sensor.source) ?? [],
    tab === "display" && draft?.mode === "monitor",
  );
  const fans = useFans(tab === "cooling");
  const temperatures = useSensors(
    draft?.cooling.map((fan) => fan.source) ?? [],
    tab === "cooling",
  );

  return (
    <div className="flex h-full flex-col">
      <Header
        tab={tab}
        onTab={setTab}
        status={service.status}
        busy={service.busy}
        error={service.error}
        onToggleRunning={service.toggleRunning}
        onToggleEnabled={service.toggleEnabled}
      />
      {draft && (
        <main className="grid min-h-0 flex-1 grid-cols-[minmax(320px,380px)_1fr] gap-6 px-6 pb-6">
          <aside className="grid place-items-center overflow-y-auto rounded-3xl bg-white/[0.02] ring-1 ring-white/5">
            {tab === "display" && <Preview config={draft} readings={readings} />}
            {tab === "lighting" && <Ring lighting={draft.lighting} />}
            {tab === "cooling" && <Gauges config={draft} fans={fans} temperatures={temperatures} />}
          </aside>
          <div key={tab} className="flex min-h-0 animate-rise flex-col gap-5 overflow-y-auto pr-1">
            {tab === "display" && (
              <>
                <DisplaySection config={draft} onChange={config.update} />
                <SensorsSection config={draft} onChange={config.update} />
                <StyleSection config={draft} onChange={config.update} />
                <ScreenSection config={draft} onChange={config.update} />
              </>
            )}
            {tab === "lighting" && <LightingSection config={draft} onChange={config.update} firmware={firmware} />}
            {tab === "cooling" && <CoolingSection config={draft} onChange={config.update} fans={fans} temperatures={temperatures} />}
          </div>
        </main>
      )}
      <Footer
        notice={config.notice}
        dirty={config.dirty}
        applying={config.applying}
        canRevert={config.canRevert}
        onDefaults={config.restoreDefaults}
        onRevert={config.revert}
        onApply={() => config.apply(service.status?.active ?? false)}
      />
    </div>
  );
}
