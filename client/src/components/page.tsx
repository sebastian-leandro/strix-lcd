import type { PageProps } from "../types/components/layout.ts";

export function Page ({ title, subtitle, actions, children }: PageProps) {
  return (
    <main className="flex min-w-0 flex-1 flex-col">
      <header className="flex flex-wrap items-end gap-3 px-8 pt-7 pb-5">
        <div className="mr-auto flex flex-col gap-1">
          <h1 className="text-[26px] font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="text-[13px] text-ink-muted">{subtitle}</p>}
        </div>
        {actions}
      </header>
      <div className="min-h-0 flex-1 animate-rise overflow-y-auto px-8 pb-8">{children}</div>
    </main>
  );
}
