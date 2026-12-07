import { useEffect, useState } from "react";

import { serviceStatus, setServiceEnabled, setServiceRunning } from "../api/bridge.ts";
import { POLL_INTERVAL_MS } from "../constants/app.ts";
import type { ServiceStatus } from "../types/bridge.ts";
import { errorMessage } from "../utils/format.ts";

export function useService () {
  const [status, setStatus] = useState<ServiceStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => serviceStatus().then(setStatus).catch((failure: unknown) => setError(errorMessage(failure)));
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  async function run (action: () => Promise<null>) {
    setBusy(true);
    setError(null);
    try {
      await action();
      setStatus(await serviceStatus());
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  return {
    status,
    busy,
    error,
    toggleRunning: () => status && run(() => setServiceRunning(!status.active)),
    toggleEnabled: () => status && run(() => setServiceEnabled(!status.enabled))
  };
}
