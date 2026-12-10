import type { GroupProps } from "../types/components/layout.ts";

export function Group ({ title, accessory, note, children }: GroupProps) {
  return (
    <section className="flex flex-col gap-2">
      {(title || accessory) && (
        <header className="mx-3 flex items-center gap-3">
          {title && <h2 className="text-[13px] font-semibold text-ink-muted">{title}</h2>}
          {accessory && <div className="ml-auto flex items-center gap-2">{accessory}</div>}
        </header>
      )}
      <div className="divide-y divide-line rounded-xl bg-surface ring-1 ring-line">{children}</div>
      {note && <p className="mx-3 text-xs text-ink-faint">{note}</p>}
    </section>
  );
}
