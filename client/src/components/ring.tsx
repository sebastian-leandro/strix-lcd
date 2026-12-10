import { Fan } from "lucide-react";

import { RING_ANIMATIONS, RING_FASTEST_SECONDS, RING_IDLE_COLOR, RING_LED_RATIO, RING_LEDS, RING_RADIUS_RATIO, RING_SLOWEST_SECONDS } from "../constants/styles.ts";
import type { RingProps } from "../types/components/layout.ts";

export function Ring ({ lighting, size }: RingProps) {
  const effect = lighting?.effect ?? "off";
  const animation = RING_ANIMATIONS[effect];
  const lit = lighting !== null && effect !== "off";
  const seconds = RING_SLOWEST_SECONDS - (lighting?.speed ?? 0) / 100 * (RING_SLOWEST_SECONDS - RING_FASTEST_SECONDS);
  const led = Math.max(4, Math.round(size * RING_LED_RATIO));
  const color = (index: number): string => {
    if (!lit) return RING_IDLE_COLOR;
    if (animation?.rainbow) return `hsl(${index * 360 / RING_LEDS} 100% 60%)`;
    return lighting.color;
  };

  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      {lit && !animation?.rainbow && <div className="absolute inset-[8%] rounded-full opacity-25 blur-2xl" style={{ background: lighting.color }} />}
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-zinc-700/60 to-zinc-900/80 ring-1 ring-white/10" />
      <div className="absolute inset-[14%] grid place-items-center rounded-full bg-zinc-950 ring-1 ring-white/10">
        <Fan size={size / 3} strokeWidth={1} className="text-zinc-700" />
      </div>
      <div
        className="absolute inset-0"
        style={animation && lit ? { animation: `${animation.keyframes} ${seconds.toFixed(2)}s ${animation.timing} infinite` } : undefined}
      >
        {Array.from({ length: RING_LEDS }, (_, index) => (
          <span
            key={index}
            className="absolute top-1/2 left-1/2 rounded-full transition-colors"
            style={{
              width: led,
              height: led,
              margin: -led / 2,
              background: color(index),
              opacity: animation?.chase && lit ? 0.12 + 0.88 * (index / RING_LEDS) ** 2 : 1,
              boxShadow: lit ? `0 0 ${led}px ${led / 4}px ${color(index)}` : "none",
              transform: `rotate(${index * 360 / RING_LEDS}deg) translateY(-${size * RING_RADIUS_RATIO}px)`
            }}
          />
        ))}
      </div>
    </div>
  );
}
