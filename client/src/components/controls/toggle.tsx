import type { ToggleProps } from "../../types/components/controls.ts";

export function Toggle ({ label, checked, disabled, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-6.5 w-11 shrink-0 rounded-full transition disabled:opacity-40 ${checked ? "bg-[#30d158]" : "bg-ink/20"}`}
    >
      <span className={`absolute top-0.5 size-5.5 rounded-full bg-white shadow-sm shadow-black/30 transition-all ${checked ? "left-5" : "left-0.5"}`} />
    </button>
  );
}
