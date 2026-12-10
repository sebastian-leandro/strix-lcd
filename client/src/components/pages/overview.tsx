import { SENSOR_TILES } from "../../constants/config.ts";
import type { OverviewPageProps } from "../../types/components/pages.ts";
import { Page } from "../page.tsx";
import { CoolingTile } from "../tiles/cooling.tsx";
import { DisplayTile } from "../tiles/display.tsx";
import { LightingTile } from "../tiles/lighting.tsx";
import { SensorTile } from "../tiles/sensor.tsx";
import { ServiceTile } from "../tiles/service.tsx";

export function OverviewPage ({ config, readings, sensors, fans, temperatures, status, busy, onToggleRunning, onOpen }: OverviewPageProps) {
  return (
    <Page title="Overview" subtitle="Sensors refresh every 2 seconds. Open a tile to change it.">
      <div className="grid auto-rows-(--tile) grid-cols-2 gap-(--gap) lg:grid-cols-4">
        <DisplayTile config={config} readings={readings} onOpen={() => onOpen("display")} />
        {SENSOR_TILES.map((sensor, index) => <SensorTile key={sensor.source} sensor={sensor} reading={sensors[index]} />)}
        <LightingTile lighting={config.lighting} onOpen={() => onOpen("lighting")} />
        <CoolingTile config={config} fans={fans} temperatures={temperatures} onOpen={() => onOpen("cooling")} />
        <ServiceTile status={status} busy={busy} onToggleRunning={onToggleRunning} />
      </div>
    </Page>
  );
}
