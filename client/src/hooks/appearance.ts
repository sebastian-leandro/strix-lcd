import { useEffect, useState } from "react";

import { loadAppearance, saveAppearance } from "../api/bridge.ts";
import { ACCENTS, DEFAULT_APPEARANCE } from "../constants/appearance.ts";
import type { Appearance } from "../types/appearance.ts";
import { errorMessage } from "../utils/format.ts";

export function useAppearance () {
  const [appearance, setAppearance] = useState<Appearance>(DEFAULT_APPEARANCE);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAppearance().then(setAppearance).catch((failure: unknown) => setError(errorMessage(failure)));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = appearance.theme;
    root.dataset.density = appearance.density;
    root.style.setProperty("--accent", ACCENTS[appearance.accent][appearance.theme]);
  }, [appearance]);

  function change (patch: Partial<Appearance>) {
    const next = { ...appearance, ...patch };
    setAppearance(next);
    setError(null);
    saveAppearance(next).catch((failure: unknown) => setError(errorMessage(failure)));
  }

  return { appearance, error, change };
}
