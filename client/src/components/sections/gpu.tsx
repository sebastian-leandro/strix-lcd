import type { GpuSectionProps } from "../../types/components/sections.ts";
import { formatNumber, formatOffset, limitText } from "../../utils/performance.ts";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";
import { Sparkline } from "../sparkline.tsx";
import { Stat } from "../stat.tsx";

export function GpuSection ({ gpu, history }: GpuSectionProps) {
  if (!gpu) {
    return (
      <Group title="GPU">
        <Row><p className="text-sm text-ink-muted">No NVIDIA GPU found, or NVML is not available.</p></Row>
      </Group>
    );
  }

  return (
    <Group title="GPU" accessory={<span className="text-xs text-ink-faint">{gpu.name}</span>}>
      <Row>
        <dl className="grid grid-cols-2 gap-2 xl:grid-cols-3">
          <Stat label="Core" value={formatNumber(gpu.coreClock)} unit="MHz" />
          <Stat label="Memory" value={formatNumber(gpu.memoryClock)} unit="MHz" />
          <Stat label="Power" value={`${formatNumber(gpu.power)} / ${formatNumber(gpu.powerLimit)}`} unit="W" />
          <Stat label="Temperature" value={formatNumber(gpu.temperature)} unit="°C" />
          <Stat label="Load" value={formatNumber(gpu.utilization)} unit="%" />
          <Stat label="VRAM" value={`${formatNumber(gpu.memoryUsed / 1024)} / ${formatNumber(gpu.memoryTotal / 1024)}`} unit="GB" />
        </dl>
      </Row>
      <Row label="Limited by" hint="Why the clocks are not higher right now">
        <span className="text-sm text-ink-muted">{limitText(gpu.limits)}</span>
      </Row>
      <Row label="Power limit" hint={`Range ${formatNumber(gpu.minPowerLimit)}–${formatNumber(gpu.maxPowerLimit)} W`}>
        <span className="text-sm tabular-nums">{formatNumber(gpu.powerLimit)} W <span className="text-ink-faint">· default {formatNumber(gpu.defaultPowerLimit)} W</span></span>
      </Row>
      <Row label="Clock offsets">
        <span className="text-sm tabular-nums">Core {formatOffset(gpu.coreOffset)} MHz · Memory {formatOffset(gpu.memoryOffset)} MHz</span>
      </Row>
      <Row label="Fans" hint="Controlled by the driver">
        {gpu.fans.length === 0 && <span className="text-sm">--</span>}
        {gpu.fans.map((fan, index) => (
          <span key={index} className="text-sm tabular-nums">
            <span className="text-ink-faint">Fan {index + 1}</span> {fan.speed}%{fan.rpm === null ? "" : ` · ${formatNumber(fan.rpm)} RPM`}
          </span>
        ))}
      </Row>
      <Row>
        <div className="flex flex-wrap gap-4">
          <Sparkline label="Power" values={history.gpuPower} ceiling={gpu.powerLimit} unit="W" />
          <Sparkline label="Core clock" values={history.gpuClock} ceiling={gpu.maxCoreClock} unit="MHz" />
        </div>
      </Row>
    </Group>
  );
}
