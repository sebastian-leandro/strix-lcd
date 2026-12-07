import type { ColorProps } from "../../types/components/controls.ts";

export function Color ({ value, presets, onChange }: ColorProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="relative size-9 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-1 ring-white/20" style={{ background: value }}>
        <input type="color" value={value} onChange={event => onChange(event.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
      </label>
      <span className="w-16 font-mono text-xs text-zinc-400 uppercase">{value}</span>
      <div className="flex gap-1.5">
        {presets.map(preset => (
          <button
            key={preset}
            type="button"
            onClick={() => onChange(preset)}
            style={{ background: preset }}
            className={`size-5 rounded-full transition hover:scale-110 ${preset === value.toLowerCase() ? "ring-2 ring-white ring-offset-2 ring-offset-zinc-900" : "ring-1 ring-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
