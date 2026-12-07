import type { TextProps } from "../../types/components/controls.ts";
import { byteLength } from "../../utils/format.ts";

export function Text ({ value, maxBytes, onChange }: TextProps) {
  return (
    <div className="relative flex-1">
      <input
        type="text"
        value={value}
        spellCheck={false}
        onChange={event => byteLength(event.target.value) <= maxBytes && onChange(event.target.value)}
        className="w-full rounded-xl bg-black/30 px-3 py-2 pr-14 text-sm text-zinc-100 ring-1 ring-white/10 transition outline-none focus:ring-accent/70"
      />
      <span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-zinc-500 tabular-nums">{byteLength(value)}/{maxBytes}</span>
    </div>
  );
}
