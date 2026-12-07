import { BUTTON_VARIANTS } from "../../constants/styles.ts";
import type { ButtonProps } from "../../types/components/controls.ts";

export function Button ({ variant = "ghost", disabled, onClick, children }: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-40 ${BUTTON_VARIANTS[variant]}`}
    >
      {children}
    </button>
  );
}
