import { Fragment } from "react";

import { MODES, SENSOR_UNIT } from "../constants/config.ts";
import { PREVIEW_BACKGROUNDS, PREVIEW_FONTS } from "../constants/styles.ts";
import { useClock } from "../hooks/clock.ts";
import { formatReading } from "../utils/format.ts";

import type { PreviewProps } from "../types/components/layout.ts";

export function Preview({ config, readings }: PreviewProps) {
  const now = useClock(config.mode === "clock");
  const { style } = config;
  const dual = config.sensors.length > 1;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="rounded-full bg-gradient-to-b from-zinc-500 via-zinc-800 to-zinc-950 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10">
        <div className="relative size-72 overflow-hidden rounded-full bg-black ring-4 ring-black">
          <div
            className={`absolute inset-0 transition-transform duration-500 ${PREVIEW_BACKGROUNDS[config.background]}`}
            style={{ transform: `rotate(${config.rotation}deg)` }}
          >
            {config.mode === "monitor" && (
              <div className="flex h-full flex-col items-center justify-center gap-3">
                {config.sensors.map((sensor, index) => (
                  <Fragment key={index}>
                    {index > 0 && <span className="h-px w-1/2 bg-white/20" />}
                    <div className="flex flex-col items-center leading-none">
                      <span
                        className={`mb-2 text-lg ${PREVIEW_FONTS[style.titleFont]}`}
                        style={{ color: style.titleColor }}
                      >
                        {sensor.label}
                      </span>
                      <span
                        className={`${dual ? "text-4xl" : "text-6xl"} ${PREVIEW_FONTS[style.valueFont]} tabular-nums`}
                        style={{ color: style.valueColor }}
                      >
                        {formatReading(readings[index])}
                        <span className={dual ? "text-xl" : "text-3xl"}>
                          {SENSOR_UNIT}
                        </span>
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            )}
            {config.mode === "clock" && (
              <div className="flex h-full flex-col items-center justify-center gap-2 bg-black/40">
                <span className="text-6xl font-semibold tracking-tight tabular-nums">
                  {now.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    hourCycle: "h23",
                  })}
                </span>
                <span className="text-sm text-zinc-400">
                  {now.toLocaleDateString([], {
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
            )}
            {config.mode === "animation" && (
              <div className="absolute -inset-1/4 animate-[spin_10s_linear_infinite] bg-[conic-gradient(from_0deg,#57c2fe,#c084fc,#fb7185,#facc15,#57c2fe)] opacity-80 blur-2xl" />
            )}
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-black transition-opacity"
            style={{ opacity: ((100 - config.brightness) / 100) * 0.6 }}
          />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/15 via-transparent to-transparent" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-200">
          {MODES.find((mode) => mode.value === config.mode)?.label}
        </p>
        <p className="text-xs text-zinc-500">
          Approximate preview{config.mode === "monitor" ? " · live values" : ""}
        </p>
      </div>
    </div>
  );
}
