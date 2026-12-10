import { Info, Minus, Plus } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { CURVE_PRESETS, MAX_PERCENT } from "../../constants/config.ts";
import { CELSIUS_STEP, CURVE_VIEW, HEAT_STOPS, NUDGE_KEYS, PERCENT_TICKS } from "../../constants/styles.ts";
import type { CurveProps } from "../../types/components/controls.ts";
import { axisRange, describe, insertPoint, movePoint, percentAt, presetCurve, presetOf, removePoint, widestGap } from "../../utils/curve.ts";
import { Button } from "./button.tsx";
import { Segmented } from "./segmented.tsx";

const { width, height, left, right, top, bottom } = CURVE_VIEW;
const plotWidth = width - left - right;
const plotHeight = height - top - bottom;
const y = (percent: number): number => top + (1 - percent / MAX_PERCENT) * plotHeight;

export function Curve ({ curve, floor, celsius, onChange }: CurveProps) {
  const svg = useRef<SVGSVGElement>(null);
  const id = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const [low, high] = axisRange(curve);
  const clampCelsius = (value: number): number => Math.min(high, Math.max(low, value));
  const x = (value: number): number => left + (clampCelsius(value) - low) / (high - low) * plotWidth;
  const active = selected !== null && selected < curve.length ? selected : null;
  const gap = widestGap(curve);
  const preset = presetOf(curve, floor);
  const target = celsius === null ? null : percentAt(curve, celsius);
  const first = Math.ceil(low / CELSIUS_STEP);
  const ticks = Array.from({ length: Math.floor(high / CELSIUS_STEP) - first + 1 }, (_, index) => (first + index) * CELSIUS_STEP);

  const last = curve[curve.length - 1];
  const line = `M${left},${y(curve[0][1])} ${curve.map(([c, p]) => `L${x(c)},${y(p)}`).join(" ")} L${width - right},${y(last[1])}`;
  const area = `${line} L${width - right},${y(0)} L${left},${y(0)} Z`;

  const drag = (event: PointerEvent) => {
    const box = svg.current?.getBoundingClientRect();
    if (!dragging || active === null || !box) return;
    const px = (event.clientX - box.left) * width / box.width;
    const py = (event.clientY - box.top) * height / box.height;
    onChange(movePoint(curve, active, clampCelsius(low + (px - left) / plotWidth * (high - low)), (1 - (py - top) / plotHeight) * MAX_PERCENT, floor));
  };

  const nudge = (event: KeyboardEvent, index: number) => {
    const step = NUDGE_KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    setSelected(index);
    onChange(movePoint(curve, index, curve[index][0] + step[0], curve[index][1] + step[1], floor));
  };

  const add = () => {
    onChange(insertPoint(curve, gap));
    setSelected(gap);
  };

  const remove = () => {
    if (active === null) return;
    onChange(removePoint(curve, active));
    setSelected(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          label="Profile"
          options={CURVE_PRESETS}
          value={preset}
          onChange={value => {
            onChange(presetCurve(value, floor));
            setSelected(null);
          }}
        />
        {preset === null && <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">Custom</span>}
      </div>

      <svg
        ref={svg}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full touch-none overflow-visible rounded-xl bg-canvas"
        onPointerMove={drag}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <defs>
          <linearGradient id={`${id}-heat`} x1="0" y1="0" x2="1" y2="0">
            {HEAT_STOPS.map((color, index) => <stop key={color} offset={index / (HEAT_STOPS.length - 1)} stopColor={color} />)}
          </linearGradient>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x={left} y={top} width={plotWidth} height={plotHeight} fill={`url(#${id}-heat)`} opacity={0.07} />
        <rect x={left} y={y(0) + 6} width={plotWidth} height={4} rx={2} fill={`url(#${id}-heat)`} />
        {floor > 0 && <rect x={left} y={y(floor)} width={plotWidth} height={y(0) - y(floor)} className="fill-[#ff453a]/10" />}
        {ticks.map(tick => (
          <g key={`c${tick}`}>
            <line x1={x(tick)} x2={x(tick)} y1={top} y2={y(0)} className="stroke-ink/5" />
            <text x={x(tick)} y={height - 6} textAnchor="middle" className="fill-ink-faint text-[11px]">{tick}°</text>
          </g>
        ))}
        {PERCENT_TICKS.map(tick => (
          <g key={`p${tick}`}>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} className="stroke-ink/5" />
            <text x={left - 10} y={y(tick) + 4} textAnchor="end" className="fill-ink-faint text-[11px]">{tick}%</text>
          </g>
        ))}
        <path d={area} fill={`url(#${id}-fill)`} />
        <path d={line} fill="none" strokeWidth={3} strokeLinejoin="round" className="stroke-accent" />
        {celsius !== null && target !== null && (
          <g className="pointer-events-none">
            <line x1={x(celsius)} x2={x(celsius)} y1={top} y2={y(0)} strokeDasharray="5 5" strokeWidth={1.5} className="stroke-now/70" />
            <circle cx={x(celsius)} cy={y(target)} r={6} className="fill-now stroke-now/25" strokeWidth={8} />
            <text x={x(celsius) + 10} y={top + 14} className="fill-now text-[12px] font-semibold">Now {Math.round(celsius)}°C → {target}%</text>
          </g>
        )}
        {curve.map(([c, p], index) => (
          <circle
            key={index}
            cx={x(c)}
            cy={y(p)}
            r={index === active ? 10 : 8}
            tabIndex={0}
            role="button"
            aria-label={`Point ${index + 1}: ${c}°C, ${p}%`}
            className={`cursor-grab fill-white stroke-accent outline-none transition-[r] ${index === active ? "drop-shadow-[0_0_6px_var(--accent)]" : ""}`}
            strokeWidth={3}
            onPointerDown={event => {
              svg.current?.setPointerCapture(event.pointerId);
              setSelected(index);
              setDragging(true);
            }}
            onFocus={() => setSelected(index)}
            onKeyDown={event => nudge(event, index)}
          />
        ))}
        {active !== null && (
          <g className="pointer-events-none" transform={`translate(${x(curve[active][0])} ${y(curve[active][1])})`}>
            <rect x={curve[active][1] > 80 ? -104 : -44} y={curve[active][1] > 80 ? -12 : -40} width={88} height={24} rx={6} className="fill-ink" />
            <text x={curve[active][1] > 80 ? -60 : 0} y={curve[active][1] > 80 ? 4 : -24} textAnchor="middle" className="fill-canvas text-[12px] font-semibold">{curve[active][0]}°C · {curve[active][1]}%</text>
          </g>
        )}
      </svg>

      <p className="flex items-center gap-2 text-sm text-ink-muted">
        <Info size={16} className="shrink-0 text-accent" />
        {describe(curve)}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {curve.map(([c, p], index) => (
          <button
            key={index}
            type="button"
            aria-pressed={index === active}
            onClick={() => setSelected(index)}
            className={`h-8 rounded-lg px-3 text-[13px] tabular-nums ring-1 transition ${index === active ? "bg-accent/15 ring-accent" : "bg-fill ring-transparent hover:bg-ink/10"}`}
          >
            {c}°C · {p}%
          </button>
        ))}
        <Button disabled={gap < 0} onClick={add}>
          <Plus size={14} />
          Add point
        </Button>
        <Button disabled={active === null || curve.length <= 2} onClick={remove}>
          <Minus size={14} />
          Remove point
        </Button>
      </div>
      <p className="text-xs text-ink-faint">Drag a point or pick a profile. Arrow keys move the selected point by 1°C or 1%.</p>
    </div>
  );
}
