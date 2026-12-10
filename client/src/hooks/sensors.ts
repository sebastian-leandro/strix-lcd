import { useEffect, useState } from "react";

import { readSensors } from "../api/bridge.ts";
import { POLL_INTERVAL_MS } from "../constants/app.ts";
import type { Reading } from "../types/bridge.ts";
import type { Source } from "../types/config.ts";

export function useSensors (sources: Source[], enabled: boolean): Reading[] {
  const [readings, setReadings] = useState<Reading[]>([]);
  const key = sources.join(",");

  useEffect(() => {
    if (!enabled || key === "") return;
    const list = key.split(",") as Source[];
    const refresh = () => readSensors(list).then(setReadings).catch(() => setReadings(list.map(() => null)));
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [key, enabled]);

  return readings;
}
