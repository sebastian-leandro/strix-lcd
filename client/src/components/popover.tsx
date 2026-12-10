import type { PopoverProps } from "../types/components/layout.ts";

export function Popover ({ label, onClose, children }: PopoverProps) {
  return (
    <>
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="fixed inset-0 z-40 cursor-default" />
      <div
        role="dialog"
        aria-label={label}
        onKeyDown={event => event.key === "Escape" && onClose()}
        className="fixed bottom-3 left-19 z-50 flex w-80 animate-rise flex-col gap-4 rounded-2xl bg-surface p-5 shadow-2xl shadow-black/40 ring-1 ring-line"
      >
        {children}
      </div>
    </>
  );
}
