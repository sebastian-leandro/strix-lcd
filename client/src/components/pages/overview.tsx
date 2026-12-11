import { SENSOR_TILES } from "../../constants/config.ts";
import type { OverviewPageProps } from "../../types/components/pages.ts";
import { average, formatGhz, formatNumber } from "../../utils/performance.ts";
import { Page } from "../page.tsx";
import { CoolingTile } from "../tiles/cooling.tsx";
import { DisplayTile } from "../tiles/display.tsx";
import { LightingTile } from "../tiles/lighting.tsx";
import { PerformanceTile } from "../tiles/performance.tsx";
import { SensorTile } from "../tiles/sensor.tsx";
import { ServiceTile } from "../tiles/service.tsx";

export function OverviewPage ({ config, performance, readings, sensors, fans, temperatures, status, busy, onToggleRunning, onOpen }: OverviewPageProps) {
  const gpu = performance?.gpu;
  const cpu = performance?.cpu;
  const captions: Record<string, string | undefined> = {
    cpu: cpu ? `${formatGhz(average(cpu.cores))} GHz · boost ${cpu.boost ? "on" : "off"}` : undefined,
    gpu: gpu ? `${formatNumber(gpu.coreClock)} MHz · ${formatNumber(gpu.power)} W` : undefined
  };

  return (
    <Page title="Overview" subtitle="Sensors refresh every 2 seconds. Open a tile to change it.">
      <div className="grid auto-rows-(--tile) grid-cols-2 gap-(--gap) lg:grid-cols-4">
        <DisplayTile config={config} readings={readings} onOpen={() => onOpen("display")} />
        {SENSOR_TILES.map((sensor, index) => <SensorTile key={sensor.source} sensor={sensor} reading={sensors[index]} caption={captions[sensor.source]} />)}
        <LightingTile lighting={config.lighting} onOpen={() => onOpen("lighting")} />
        <CoolingTile config={config} fans={fans} temperatures={temperatures} onOpen={() => onOpen("cooling")} />
        <PerformanceTile performance={performance} onOpen={() => onOpen("performance")} />
        <ServiceTile status={status} busy={busy} onToggleRunning={onToggleRunning} />
      </div>
    </Page>
  );
}
