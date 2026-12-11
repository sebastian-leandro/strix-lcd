import type { CpuSectionProps } from "../../types/components/sections.ts";
import { average, formatGhz, formatNumber, governorLabel } from "../../utils/performance.ts";
import { Group } from "../group.tsx";
import { Row } from "../row.tsx";
import { Sparkline } from "../sparkline.tsx";
import { Stat } from "../stat.tsx";

export function CpuSection ({ cpu, history }: CpuSectionProps) {
  if (!cpu) {
    return (
      <Group title="CPU">
        <Row><p className="text-sm text-ink-muted">cpufreq is not available on this system.</p></Row>
      </Group>
    );
  }

  const fastest = Math.max(...cpu.cores);
  const ceiling = Math.max(fastest, cpu.maxFrequency);

  return (
    <Group
      title="CPU"
      accessory={<span className="text-xs text-ink-faint">{cpu.model}</span>}
      note="PBO, Curve Optimizer and voltages stay in the BIOS: Linux cannot change them safely on this CPU."
    >
      <Row>
        <dl className="grid grid-cols-3 gap-2">
          <Stat label="Average clock" value={formatGhz(average(cpu.cores))} unit="GHz" />
          <Stat label="Fastest core" value={formatGhz(fastest)} unit="GHz" />
          <Stat label="Temperature" value={formatNumber(cpu.temperature)} unit="°C" />
        </dl>
      </Row>
      <Row label="Boost" hint={cpu.driver}>
        <span className="text-sm">{cpu.boost === null ? "Not available" : cpu.boost ? "On" : "Off"}</span>
      </Row>
      <Row label="Energy" hint={`Governor ${cpu.governor}`}>
        <span className="text-sm">{governorLabel(cpu.governor)}</span>
      </Row>
      <Row label="Max base clock" hint={cpu.frequencies.length > 0 ? `Steps ${cpu.frequencies.map(formatGhz).join(", ")} GHz` : undefined}>
        <span className="text-sm tabular-nums">{formatGhz(cpu.maxFrequency)} GHz</span>
      </Row>
      <Row>
        <div className="grid grid-cols-6 gap-x-3 gap-y-2">
          {cpu.cores.map((megahertz, index) => (
            <div key={index} className="flex flex-col gap-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${Math.min(100, megahertz / ceiling * 100)}%` }} />
              </div>
              <span className="text-[11px] text-ink-faint tabular-nums">{index} · {formatGhz(megahertz)}</span>
            </div>
          ))}
        </div>
      </Row>
      <Row>
        <Sparkline label="Average clock" values={history.cpuClock} ceiling={ceiling} unit="MHz" />
      </Row>
    </Group>
  );
}
