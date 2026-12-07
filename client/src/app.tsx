import { Footer } from "./components/footer.tsx";
import { Header } from "./components/header.tsx";
import { Preview } from "./components/preview.tsx";
import { DisplaySection } from "./components/sections/display.tsx";
import { ScreenSection } from "./components/sections/screen.tsx";
import { SensorsSection } from "./components/sections/sensors.tsx";
import { StyleSection } from "./components/sections/style.tsx";

import { useConfig } from "./hooks/config.ts";
import { useSensors } from "./hooks/sensors.ts";
import { useService } from "./hooks/service.ts";

export default function App() {
  const config = useConfig();
  const service = useService();
  const { draft } = config;
  const readings = useSensors(
    draft?.sensors.map((sensor) => sensor.source) ?? [],
    draft?.mode === "monitor",
  );

  return (
    <div className="flex h-full flex-col">
      <Header
        status={service.status}
        busy={service.busy}
        error={service.error}
        onToggleRunning={service.toggleRunning}
        onToggleEnabled={service.toggleEnabled}
      />
      {draft && (
        <main className="grid min-h-0 flex-1 grid-cols-[minmax(320px,380px)_1fr] gap-6 px-6 pb-6">
          <aside className="grid place-items-center rounded-3xl bg-white/[0.02] ring-1 ring-white/5">
            <Preview config={draft} readings={readings} />
          </aside>
          <div className="flex min-h-0 flex-col gap-5 overflow-y-auto pr-1">
            <DisplaySection config={draft} onChange={config.update} />
            <SensorsSection config={draft} onChange={config.update} />
            <StyleSection config={draft} onChange={config.update} />
            <ScreenSection config={draft} onChange={config.update} />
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
