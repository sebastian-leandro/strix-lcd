import { NOTICE_TONES } from "../constants/styles.ts";
import type { ChangesProps } from "../types/components/layout.ts";
import { Button } from "./controls/button.tsx";

export function Changes ({ notice, dirty, applying, canRevert, onDefaults, onRevert, onApply }: ChangesProps) {
  const pending = dirty && notice?.tone !== "error";
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {pending && <span className="rounded-full bg-[#ff9f0a]/15 px-2.5 py-1 text-xs font-medium text-[#ff9f0a]">Unsaved changes</span>}
      {!pending && notice && <span className={`max-w-96 truncate text-xs ${NOTICE_TONES[notice.tone]}`} title={notice.text}>{notice.text}</span>}
      <Button onClick={onDefaults}>Defaults</Button>
      <Button disabled={!canRevert} onClick={onRevert}>Revert</Button>
      <Button variant="primary" disabled={!dirty || applying} onClick={onApply}>{applying ? "Applying…" : "Apply"}</Button>
    </div>
  );
}
