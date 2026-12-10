import { ChevronRight } from "lucide-react";

import { TILE } from "../../constants/styles.ts";
import type { TileProps } from "../../types/components/tiles.ts";

export function Tile ({ label, icon, onOpen, className = "", children }: TileProps) {
  const header = (
    <span className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
      {icon}
      {label}
      {onOpen && <ChevronRight size={16} className="ml-auto text-ink-faint opacity-0 transition group-hover:opacity-100" />}
    </span>
  );

  if (!onOpen) {
    return (
      <section aria-label={label} className={`${TILE} ${className}`}>
        {header}
        {children}
      </section>
    );
  }

  return (
    <button type="button" onClick={onOpen} className={`group ${TILE} transition hover:bg-raised ${className}`}>
      {header}
      {children}
    </button>
  );
}
