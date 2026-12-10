import type { RowProps } from "../types/components/layout.ts";

export function Row ({ label, hint, children }: RowProps) {
  if (label === undefined) return <div className="px-4 py-3">{children}</div>;

  return (
    <div className="flex min-h-(--row) flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2">
      <div className="flex flex-col">
        <span className="text-sm">{label}</span>
        {hint && <span className="text-xs text-ink-faint">{hint}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  );
}
