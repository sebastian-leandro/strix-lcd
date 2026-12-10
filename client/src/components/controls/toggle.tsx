import type { ToggleProps } from "../../types/components/controls.ts";

export function Toggle ({ label, checked, disabled, onChange }: ToggleProps) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={onChange} className="flex items-center gap-2.5 text-sm whitespace-nowrap text-zinc-300 disabled:opacity-40">
      <span className={`relative h-5 w-9 rounded-full transition ${checked ? "bg-accent" : "bg-white/15"}`}>
        <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${checked ? "left-4.5" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}
