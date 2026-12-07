import type { CardProps } from "../types/components/layout.ts";

export function Card ({ title, icon, badge, children }: CardProps) {
  return (
    <section className="rounded-2xl bg-white/[0.03] p-5 ring-1 ring-white/10 backdrop-blur">
      <header className="mb-4 flex items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-lg bg-white/5 text-accent">{icon}</span>
        <h2 className="text-sm font-semibold text-zinc-100">{title}</h2>
        {badge && <span className="ml-auto rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-zinc-400">{badge}</span>}
      </header>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}
