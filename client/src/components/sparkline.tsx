import { SPARKLINE_VIEW } from "../constants/performance.ts";
import type { SparklineProps } from "../types/components/layout.ts";
import { formatNumber, sparkPath } from "../utils/performance.ts";

export function Sparkline ({ label, values, ceiling, unit }: SparklineProps) {
  const { width, height } = SPARKLINE_VIEW;
  const path = sparkPath(values, ceiling);

  return (
    <figure className="flex min-w-0 flex-1 flex-col gap-1.5">
      <figcaption className="flex justify-between text-xs text-ink-faint">
        <span>{label} · last minute</span>
        <span className="tabular-nums">{formatNumber(values.at(-1))} {unit}</span>
      </figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" className="h-12 w-full overflow-visible rounded-md bg-canvas">
        {path && <path d={`${path} L${width},${height} L0,${height} Z`} className="fill-accent/15" />}
        {path && <path d={path} fill="none" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" className="stroke-accent" />}
      </svg>
    </figure>
  );
}
