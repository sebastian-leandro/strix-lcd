import { Fan } from "lucide-react";

import { EFFECTS } from "../constants/config.ts";
import { RING_ANIMATIONS, RING_FASTEST_SECONDS, RING_IDLE_COLOR, RING_LEDS, RING_RADIUS, RING_SLOWEST_SECONDS } from "../constants/styles.ts";
import type { RingProps } from "../types/components/layout.ts";

export function Ring ({ lighting }: RingProps) {
  const effect = lighting?.effect ?? "off";
  const animation = RING_ANIMATIONS[effect];
  const lit = lighting !== null && effect !== "off";
  const seconds = RING_SLOWEST_SECONDS - (lighting?.speed ?? 0) / 100 * (RING_SLOWEST_SECONDS - RING_FASTEST_SECONDS);
  const color = (index: number): string => {
    if (!lit) return RING_IDLE_COLOR;
    if (animation?.rainbow) return `hsl(${index * 360 / RING_LEDS} 100% 60%)`;
    return lighting.color;
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative grid size-72 place-items-center">
        {lit && !animation?.rainbow && <div className="absolute inset-6 rounded-full opacity-25 blur-3xl" style={{ background: lighting.color }} />}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-zinc-700/60 to-zinc-900/80 ring-1 ring-white/10" />
        <div className="absolute inset-10 grid place-items-center rounded-full bg-zinc-950 ring-1 ring-white/10">
          <Fan size={96} strokeWidth={1} className="text-zinc-700" />
        </div>
        <div
          className="absolute inset-0"
          style={animation && lit ? { animation: `${animation.keyframes} ${seconds.toFixed(2)}s ${animation.timing} infinite` } : undefined}
        >
          {Array.from({ length: RING_LEDS }, (_, index) => (
            <span
              key={index}
              className="absolute top-1/2 left-1/2 -mt-1.5 -ml-1.5 size-3 rounded-full transition-colors"
              style={{
                background: color(index),
                opacity: animation?.chase && lit ? 0.12 + 0.88 * (index / RING_LEDS) ** 2 : 1,
                boxShadow: lit ? `0 0 10px 2px ${color(index)}` : "none",
                transform: `rotate(${index * 360 / RING_LEDS}deg) translateY(-${RING_RADIUS}px)`
              }}
            />
          ))}
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-200">{lighting ? EFFECTS.find(option => option.value === effect)?.label : "Not controlled"}</p>
        <p className="text-xs text-zinc-500">{lighting ? "Approximate preview · ADDR_LED header" : "The lights keep their last effect"}</p>
      </div>
    </div>
  );
}
