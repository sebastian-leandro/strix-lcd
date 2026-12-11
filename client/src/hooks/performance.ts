import { useEffect, useState } from "react";

import { readPerformance } from "../api/bridge.ts";
import { POLL_INTERVAL_MS } from "../constants/app.ts";
import { EMPTY_HISTORY, HISTORY_SAMPLES } from "../constants/performance.ts";
import type { Performance, PerformanceHistory } from "../types/performance.ts";
import { average, pushSample } from "../utils/performance.ts";

export function usePerformance (enabled: boolean) {
  const [performance, setPerformance] = useState<Performance | null>(null);
  const [history, setHistory] = useState<PerformanceHistory>(EMPTY_HISTORY);

  useEffect(() => {
    if (!enabled) return;
    const refresh = () => readPerformance()
      .then(next => {
        setPerformance(next);
        setHistory(current => ({
          gpuPower: pushSample(current.gpuPower, next.gpu?.power, HISTORY_SAMPLES),
          gpuClock: pushSample(current.gpuClock, next.gpu?.coreClock, HISTORY_SAMPLES),
          cpuClock: pushSample(current.cpuClock, next.cpu ? average(next.cpu.cores) : null, HISTORY_SAMPLES)
        }));
      })
      .catch(() => setPerformance({ gpu: null, cpu: null }));
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [enabled]);

  return { performance, history };
}
