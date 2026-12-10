import type { SliderProps } from "../../types/components/controls.ts";

export function Slider ({ label, min, max, value, suffix, onChange }: SliderProps) {
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex w-64 max-w-full items-center gap-3">
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        style={{ background: `linear-gradient(to right, var(--accent) ${progress}%, color-mix(in oklab, var(--ink) 16%, transparent) ${progress}%)` }}
        className="h-1 flex-1 cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:shadow-black/40"
      />
      <span className="w-11 text-right text-[13px] text-ink-muted tabular-nums">{value}{suffix}</span>
    </div>
  );
}
