import type { SegmentedProps } from "../../types/components/controls.ts";

export function Segmented<T extends string | number> ({ options, value, onChange }: SegmentedProps<T>) {
  return (
    <div className="inline-flex w-fit flex-wrap gap-1 rounded-xl bg-black/30 p-1 ring-1 ring-white/10">
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${option.value === value ? "bg-white/10 text-zinc-50 shadow-sm ring-1 ring-accent/60" : "text-zinc-400 hover:text-zinc-100"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
