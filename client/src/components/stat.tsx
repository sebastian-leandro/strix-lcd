import type { StatProps } from "../types/components/layout.ts";

export function Stat ({ label, value, unit }: StatProps) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-xl bg-canvas px-3 py-2.5">
      <dt className="text-[11px] text-ink-faint">{label}</dt>
      <dd className="truncate text-base font-semibold tabular-nums">
        {value}
        {unit && <span className="ml-1 text-xs font-medium text-ink-faint">{unit}</span>}
      </dd>
    </div>
  );
}
