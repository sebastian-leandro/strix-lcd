import { useEffect, useState } from "react";

import { CLOCK_INTERVAL_MS } from "../constants/app.ts";

export function useClock (enabled: boolean): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!enabled) return;
    const timer = setInterval(() => setNow(new Date()), CLOCK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [enabled]);

  return now;
}
