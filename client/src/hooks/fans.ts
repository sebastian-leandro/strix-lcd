import { useEffect, useState } from "react";

import { readFans } from "../api/bridge.ts";
import { POLL_INTERVAL_MS } from "../constants/app.ts";
import type { FanReading } from "../types/bridge.ts";

export function useFans (enabled: boolean): FanReading[] | null {
  const [fans, setFans] = useState<FanReading[] | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const refresh = () => readFans().then(setFans).catch(() => setFans([]));
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [enabled]);

  return fans;
}
