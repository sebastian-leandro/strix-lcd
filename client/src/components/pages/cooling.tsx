import type { CoolingPageProps } from "../../types/components/pages.ts";
import { Page } from "../page.tsx";
import { CoolingSection } from "../sections/cooling.tsx";

export function CoolingPage ({ config, onChange, actions, fans, temperatures }: CoolingPageProps) {
  return (
    <Page title="Cooling" subtitle="One curve per fan header. The service follows it every 2 seconds." actions={actions}>
      <div className="flex max-w-5xl flex-col gap-6">
        <CoolingSection config={config} onChange={onChange} fans={fans} temperatures={temperatures} />
      </div>
    </Page>
  );
}
