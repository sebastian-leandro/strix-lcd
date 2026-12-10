import { useId, useRef, useState } from "react";
import type { MouseEvent } from "react";

import { MAX_CELSIUS, MAX_PERCENT } from "../../constants/config.ts";
import { CELSIUS_TICKS, CURVE_VIEW, PERCENT_TICKS } from "../../constants/styles.ts";
import type { CurveProps } from "../../types/components/controls.ts";
import { addPoint, movePoint, percentAt, removePoint } from "../../utils/curve.ts";

const { width, height, left, right, top, bottom } = CURVE_VIEW;
const plotWidth = width - left - right;
const plotHeight = height - top - bottom;
const x = (celsius: number): number => left + celsius / MAX_CELSIUS * plotWidth;
const y = (percent: number): number => top + (1 - percent / MAX_PERCENT) * plotHeight;

export function Curve ({ curve, floor, celsius, onChange }: CurveProps) {
  const svg = useRef<SVGSVGElement>(null);
  const gradient = useId();
  const [dragging, setDragging] = useState<number | null>(null);

  const toDomain = (event: MouseEvent): [number, number] => {
    const box = svg.current?.getBoundingClientRect();
    if (!box) return [0, 0];
    const px = (event.clientX - box.left) * width / box.width;
    const py = (event.clientY - box.top) * height / box.height;
    return [(px - left) / plotWidth * MAX_CELSIUS, (1 - (py - top) / plotHeight) * MAX_PERCENT];
  };

  const last = curve[curve.length - 1];
  const line = `M${x(0)},${y(curve[0][1])} ${curve.map(([c, p]) => `L${x(c)},${y(p)}`).join(" ")} L${x(MAX_CELSIUS)},${y(last[1])}`;
  const area = `${line} L${x(MAX_CELSIUS)},${y(0)} L${x(0)},${y(0)} Z`;
  const target = celsius === null ? null : percentAt(curve, celsius);

  return (
    <div className="flex flex-col gap-2">
      <svg
        ref={svg}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full touch-none overflow-visible rounded-xl bg-black/30 ring-1 ring-white/10"
        onPointerMove={event => dragging !== null && onChange(movePoint(curve, dragging, ...toDomain(event), floor))}
        onPointerUp={() => setDragging(null)}
        onDoubleClick={event => onChange(addPoint(curve, ...toDomain(event), floor))}
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {floor > 0 && <rect x={left} y={y(floor)} width={plotWidth} height={y(0) - y(floor)} className="fill-rose-500/10" />}
        {CELSIUS_TICKS.map(tick => (
          <g key={`c${tick}`}>
            <line x1={x(tick)} x2={x(tick)} y1={top} y2={y(0)} className="stroke-white/5" />
            <text x={x(tick)} y={height - 8} textAnchor="middle" className="fill-zinc-500 text-[10px]">{tick}°</text>
          </g>
        ))}
        {PERCENT_TICKS.map(tick => (
          <g key={`p${tick}`}>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} className="stroke-white/5" />
            <text x={left - 8} y={y(tick) + 3} textAnchor="end" className="fill-zinc-500 text-[10px]">{tick}%</text>
          </g>
        ))}
        <path d={area} fill={`url(#${gradient})`} />
        <path d={line} fill="none" strokeWidth={2.5} strokeLinejoin="round" className="stroke-accent" />
        {celsius !== null && target !== null && (
          <g className="pointer-events-none">
            <line x1={x(celsius)} x2={x(celsius)} y1={top} y2={y(0)} strokeDasharray="4 4" className="stroke-glow/70" />
            <circle cx={x(celsius)} cy={y(target)} r={4.5} className="fill-glow" />
            <text x={x(celsius) + 8} y={top + 10} className="fill-glow text-[11px] font-semibold">{Math.round(celsius)}° → {target}%</text>
          </g>
        )}
        {curve.map(([c, p], index) => (
          <g key={index}>
            {dragging === index && (
              <text x={x(c)} y={y(p) - 12} textAnchor="middle" className="pointer-events-none fill-zinc-100 text-[11px] font-semibold">{c}° · {p}%</text>
            )}
            <circle
              cx={x(c)}
              cy={y(p)}
              r={dragging === index ? 7 : 6}
              className="cursor-grab fill-zinc-50 stroke-accent transition-[r]"
              strokeWidth={3}
              onPointerDown={event => {
                svg.current?.setPointerCapture(event.pointerId);
                setDragging(index);
              }}
              onDoubleClick={event => {
                event.stopPropagation();
                onChange(removePoint(curve, index));
              }}
            />
          </g>
        ))}
      </svg>
      <p className="text-xs text-zinc-500">Drag a point to move it. Double-click the chart to add a point, or a point to remove it.</p>
    </div>
  );
}
