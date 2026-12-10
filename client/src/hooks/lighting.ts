import { useEffect, useState } from "react";

import { lightingController } from "../api/bridge.ts";

export function useLightingController (): string | null | undefined {
  const [firmware, setFirmware] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    lightingController().then(setFirmware).catch(() => setFirmware(null));
  }, []);

  return firmware;
}
