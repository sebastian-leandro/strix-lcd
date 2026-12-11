import { useState } from "react";

import { AppearancePanel } from "./components/appearance.tsx";
import { Changes } from "./components/changes.tsx";
import { CoolingPage } from "./components/pages/cooling.tsx";
import { DisplayPage } from "./components/pages/display.tsx";
import { LightingPage } from "./components/pages/lighting.tsx";
import { OverviewPage } from "./components/pages/overview.tsx";
import { PerformancePage } from "./components/pages/performance.tsx";
import { Popover } from "./components/popover.tsx";
import { Rail } from "./components/rail.tsx";
import { ServicePanel } from "./components/service.tsx";
import { SENSOR_TILES } from "./constants/config.ts";

import { useAppearance } from "./hooks/appearance.ts";
import { useConfig } from "./hooks/config.ts";
import { useFans } from "./hooks/fans.ts";
import { useLightingController } from "./hooks/lighting.ts";
import { usePerformance } from "./hooks/performance.ts";
import { useSensors } from "./hooks/sensors.ts";
import { useService } from "./hooks/service.ts";

import type { Panel, Tab } from "./types/ui.ts";

export default function App() {
  const [tab, setTab] = useState<Tab>("overview");
  const [panel, setPanel] = useState<Panel | null>(null);
  const config = useConfig();
  const service = useService();
  const appearance = useAppearance();
  const firmware = useLightingController();
  const { draft } = config;
  const overview = tab === "overview";
  const readings = useSensors(
    draft?.sensors.map((sensor) => sensor.source) ?? [],
    (overview || tab === "display") && draft?.mode === "monitor",
  );
  const sensors = useSensors(
    SENSOR_TILES.map((sensor) => sensor.source),
    overview,
  );
  const fans = useFans(overview || tab === "cooling");
  const { performance, history } = usePerformance(overview || tab === "performance");
  const temperatures = useSensors(
    draft?.cooling.map((fan) => fan.source) ?? [],
    overview || tab === "cooling",
  );

  const changes = (
    <Changes
      notice={config.notice}
      dirty={config.dirty}
      applying={config.applying}
      canRevert={config.canRevert}
      onDefaults={config.restoreDefaults}
      onRevert={config.revert}
      onApply={() => config.apply(service.status?.active ?? false)}
    />
  );

  return (
    <div className="flex h-full">
      <Rail tab={tab} onTab={setTab} onPanel={setPanel} status={service.status} />
      {!draft && (
        <main className="grid flex-1 place-items-center text-sm text-ink-muted">
          {config.notice?.text ?? "Loading…"}
        </main>
      )}
      {draft && tab === "overview" && (
        <OverviewPage
          config={draft}
          performance={performance}
          readings={readings}
          sensors={sensors}
          fans={fans}
          temperatures={temperatures}
          status={service.status}
          busy={service.busy}
          onToggleRunning={service.toggleRunning}
          onOpen={setTab}
        />
      )}
      {draft && tab === "display" && (
        <DisplayPage config={draft} onChange={config.update} actions={changes} readings={readings} />
      )}
      {draft && tab === "lighting" && (
        <LightingPage config={draft} onChange={config.update} actions={changes} firmware={firmware} />
      )}
      {draft && tab === "cooling" && (
        <CoolingPage config={draft} onChange={config.update} actions={changes} fans={fans} temperatures={temperatures} />
      )}
      {draft && tab === "performance" && (
        <PerformancePage performance={performance} history={history} />
      )}
      {panel === "appearance" && (
        <Popover label="Appearance" onClose={() => setPanel(null)}>
          <AppearancePanel appearance={appearance.appearance} error={appearance.error} onChange={appearance.change} />
        </Popover>
      )}
      {panel === "service" && (
        <Popover label="Service" onClose={() => setPanel(null)}>
          <ServicePanel
            status={service.status}
            busy={service.busy}
            error={service.error}
            onToggleRunning={service.toggleRunning}
            onToggleEnabled={service.toggleEnabled}
          />
        </Popover>
      )}
    </div>
  );
}
