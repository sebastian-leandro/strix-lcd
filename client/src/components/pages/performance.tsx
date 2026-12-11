import type { PerformancePageProps } from "../../types/components/pages.ts";
import { Page } from "../page.tsx";
import { CpuSection } from "../sections/cpu.tsx";
import { GpuSection } from "../sections/gpu.tsx";

export function PerformancePage ({ performance, history }: PerformancePageProps) {
  return (
    <Page title="Performance" subtitle="Live clocks, power and limits of the GPU and CPU.">
      {performance === null && <p className="text-sm text-ink-muted">Reading the hardware…</p>}
      {performance !== null && (
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <GpuSection gpu={performance.gpu} history={history} />
          <CpuSection cpu={performance.cpu} history={history} />
        </div>
      )}
    </Page>
  );
}
