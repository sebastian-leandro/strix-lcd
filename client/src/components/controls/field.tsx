import type { FieldProps } from "../../types/components/controls.ts";

export function Field ({ label, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium tracking-wide text-zinc-400 uppercase">{label}</span>
        {hint && <span className="text-xs text-zinc-500 tabular-nums">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
