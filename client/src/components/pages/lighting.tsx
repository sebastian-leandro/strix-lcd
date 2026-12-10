import { EFFECTS } from "../../constants/config.ts";
import { RING_SIZE } from "../../constants/styles.ts";
import type { LightingPageProps } from "../../types/components/pages.ts";
import { Page } from "../page.tsx";
import { Ring } from "../ring.tsx";
import { LightingSection } from "../sections/lighting.tsx";

export function LightingPage ({ config, onChange, actions, firmware }: LightingPageProps) {
  const { lighting } = config;
  return (
    <Page title="Lighting" subtitle="The ARGB header on the motherboard." actions={actions}>
      <div className="flex flex-wrap items-start gap-6">
        <aside aria-label="Preview" className="sticky top-0 flex max-w-sm flex-[1_1_300px] flex-col items-center gap-5 rounded-3xl bg-surface px-6 py-8 ring-1 ring-line">
          <Ring lighting={lighting} size={RING_SIZE} />
          <div className="text-center">
            <p className="text-sm font-medium">{lighting ? EFFECTS.find(option => option.value === lighting.effect)?.label : "Not controlled"}</p>
            <p className="text-xs text-ink-faint">{lighting ? "Approximate preview" : "The lights keep their last effect"}</p>
          </div>
        </aside>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
          <LightingSection config={config} onChange={onChange} firmware={firmware} />
        </div>
      </div>
    </Page>
  );
}
