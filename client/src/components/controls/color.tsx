import type { ColorProps } from "../../types/components/controls.ts";

export function Color ({ label, value, presets, onChange }: ColorProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2.5">
      {presets.map(preset => (
        <button
          key={preset}
          type="button"
          aria-label={preset}
          aria-pressed={preset === value.toLowerCase()}
          onClick={() => onChange(preset)}
          style={{ background: preset }}
          className={`size-5 rounded-full ring-1 ring-ink/15 transition hover:scale-110 ${preset === value.toLowerCase() ? "outline-2 outline-offset-2 outline-accent" : ""}`}
        />
      ))}
      <label
        title="Custom color"
        className="relative size-5 cursor-pointer overflow-hidden rounded-full bg-[conic-gradient(#ff453a,#ffd60a,#30d158,#64d2ff,#bf5af2,#ff453a)] ring-1 ring-ink/15"
      >
        <input type="color" aria-label={`${label}: custom`} value={value} onChange={event => onChange(event.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
      </label>
      <span className="w-16 font-mono text-xs text-ink-faint uppercase">{value}</span>
    </div>
  );
}
