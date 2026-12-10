import type { TextProps } from "../../types/components/controls.ts";
import { byteLength } from "../../utils/format.ts";

export function Text ({ label, value, maxBytes, onChange }: TextProps) {
  return (
    <div className="relative w-44">
      <input
        type="text"
        aria-label={label}
        value={value}
        spellCheck={false}
        onChange={event => byteLength(event.target.value) <= maxBytes && onChange(event.target.value)}
        className="h-8 w-full rounded-md bg-fill px-2.5 pr-12 text-[13px] text-ink transition outline-none focus:ring-2 focus:ring-accent/60"
      />
      <span className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[11px] text-ink-faint tabular-nums">{byteLength(value)}/{maxBytes}</span>
    </div>
  );
}
