import type { SliderProps } from "../../types/components/controls.ts";

export function Slider ({ min, max, value, suffix, onChange }: SliderProps) {
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex items-center gap-4">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        style={{ background: `linear-gradient(to right, var(--color-accent) ${progress}%, rgb(255 255 255 / 0.1) ${progress}%)` }}
        className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
      />
      <span className="w-12 text-right text-sm font-medium text-zinc-200 tabular-nums">{value}{suffix}</span>
    </div>
  );
}
