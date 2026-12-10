import { BUTTON_VARIANTS } from "../../constants/styles.ts";
import type { ButtonProps } from "../../types/components/controls.ts";

export function Button ({ variant = "secondary", disabled, onClick, children }: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium transition disabled:pointer-events-none disabled:opacity-40 ${BUTTON_VARIANTS[variant]}`}
    >
      {children}
    </button>
  );
}
