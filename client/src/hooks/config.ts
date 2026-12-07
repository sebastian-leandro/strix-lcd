import { useEffect, useState } from "react";

import { loadConfig, saveConfig } from "../api/bridge.ts";
import type { Config } from "../types/config.ts";
import type { Notice } from "../types/ui.ts";
import { errorMessage, sameConfig } from "../utils/format.ts";

export function useConfig () {
  const [defaults, setDefaults] = useState<Config | null>(null);
  const [saved, setSaved] = useState<Config | null>(null);
  const [draft, setDraft] = useState<Config | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    loadConfig()
      .then(({ config, defaults, error }) => {
        setDefaults(defaults);
        setDraft(config);
        setSaved(error ? null : config);
        if (error) setNotice({ tone: "error", text: `Invalid config file, showing defaults (${error})` });
      })
      .catch((error: unknown) => setNotice({ tone: "error", text: errorMessage(error) }));
  }, []);

  const dirty = draft !== null && (saved === null || !sameConfig(draft, saved));

  const update = (patch: Partial<Config>) => setDraft(current => current && { ...current, ...patch });

  async function apply (serviceActive: boolean) {
    if (!draft) return;
    setApplying(true);
    try {
      await saveConfig(draft);
      setSaved(draft);
      setNotice({ tone: "success", text: serviceActive ? "Saved. The cooler updates within 2 seconds." : "Saved. Start the service to show it on the cooler." });
    } catch (error) {
      setNotice({ tone: "error", text: errorMessage(error) });
    } finally {
      setApplying(false);
    }
  }

  return {
    draft,
    dirty,
    applying,
    notice,
    update,
    apply,
    revert: () => saved && setDraft(saved),
    restoreDefaults: () => defaults && setDraft(defaults),
    canRevert: saved !== null && dirty
  };
}
