import type { SegmentedProps } from "../../types/components/controls.ts";

export function Segmented<T extends string | number> ({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex w-fit flex-wrap rounded-lg bg-fill p-0.5">
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`h-7 rounded-md px-3 text-[13px] font-medium transition ${option.value === value ? "bg-selected text-ink shadow-sm shadow-black/20" : "text-ink hover:bg-ink/5"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
