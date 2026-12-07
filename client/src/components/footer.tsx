import { Check, RotateCcw, Undo2 } from "lucide-react";

import { NOTICE_TONES } from "../constants/styles.ts";
import type { FooterProps } from "../types/components/layout.ts";
import { Button } from "./controls/button.tsx";

export function Footer ({ notice, dirty, applying, canRevert, onDefaults, onRevert, onApply }: FooterProps) {
  const pending = dirty && notice?.tone !== "error";
  return (
    <footer className="flex items-center justify-between gap-6 border-t border-white/10 bg-zinc-950/60 px-6 py-4 backdrop-blur">
      <p className={`truncate text-sm ${pending ? "text-amber-300" : NOTICE_TONES[notice?.tone ?? "info"]}`}>
        {pending ? "Unsaved changes" : notice?.text ?? "Changes apply when you press Apply."}
      </p>
      <div className="flex shrink-0 gap-2">
        <Button onClick={onDefaults}>
          <RotateCcw size={15} />
          Defaults
        </Button>
        <Button disabled={!canRevert} onClick={onRevert}>
          <Undo2 size={15} />
          Revert
        </Button>
        <Button variant="primary" disabled={!dirty || applying} onClick={onApply}>
          <Check size={15} strokeWidth={3} />
          {applying ? "Applying…" : "Apply"}
        </Button>
      </div>
    </footer>
  );
}
