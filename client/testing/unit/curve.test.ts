import { describe as group, expect, it } from "vitest";

import { axisRange, describe, insertPoint, movePoint, percentAt, presetCurve, presetOf, raiseTo, removePoint, widestGap } from "../../src/utils/curve.ts";
import type { CurvePoint } from "../../src/types/config.ts";

const radiator: CurvePoint[] = [[40, 30], [60, 50], [80, 100]];

group("percentAt", () => {
  it("matches the daemon's interpolation", () => {
    expect(percentAt(radiator, 20)).toBe(30);
    expect(percentAt(radiator, 50)).toBe(40);
    expect(percentAt(radiator, 52.5)).toBe(43);
    expect(percentAt(radiator, 70)).toBe(75);
    expect(percentAt(radiator, 95)).toBe(100);
  });
});

group("movePoint", () => {
  it("keeps temperatures rising and speeds in range", () => {
    expect(movePoint(radiator, 1, 90, 120, 0)[1]).toEqual([79, 100]);
    expect(movePoint(radiator, 1, 10, -5, 0)[1]).toEqual([41, 0]);
    expect(movePoint(radiator, 0, -3, 20, 0)[0]).toEqual([0, 20]);
    expect(movePoint(radiator, 2, 140, 90, 0)[2]).toEqual([110, 90]);
  });

  it("keeps pump curves above the floor", () => {
    expect(movePoint(radiator, 0, 40, 10, 50)[0]).toEqual([40, 50]);
  });
});

group("widestGap and insertPoint", () => {
  it("adds a point on the curve in the widest gap", () => {
    expect(widestGap(radiator)).toBe(1);
    expect(insertPoint(radiator, 1)).toEqual([[40, 30], [50, 40], [60, 50], [80, 100]]);
    expect(widestGap([[40, 30], [60, 50], [90, 100]])).toBe(2);
  });

  it("stops when the curve is full or has no room", () => {
    const full: CurvePoint[] = [[0, 0], [10, 10], [20, 20], [30, 30], [40, 40], [50, 50], [60, 60], [70, 70]];
    expect(widestGap(full)).toBe(-1);
    expect(widestGap([[40, 30], [41, 50]])).toBe(-1);
  });
});

group("removePoint and raiseTo", () => {
  it("keeps at least two points", () => {
    expect(removePoint(radiator, 1)).toEqual([[40, 30], [80, 100]]);
    expect(removePoint([[40, 30], [80, 100]], 0)).toEqual([[40, 30], [80, 100]]);
  });

  it("raises every point to a floor", () => {
    expect(raiseTo(radiator, 50)).toEqual([[40, 50], [60, 50], [80, 100]]);
  });
});

group("presets", () => {
  it("recognizes a preset, also raised for pumps", () => {
    expect(presetOf(presetCurve("balanced", 0), 0)).toBe("balanced");
    expect(presetOf(presetCurve("silent", 50), 50)).toBe("silent");
    expect(presetCurve("silent", 50).every(([, percent]) => percent >= 50)).toBe(true);
    expect(presetOf(radiator, 0)).toBeNull();
  });
});

group("axisRange and describe", () => {
  it("widens the axis only for points outside 20–100 °C", () => {
    expect(axisRange(radiator)).toEqual([20, 100]);
    expect(axisRange([[0, 40], [110, 100]])).toEqual([0, 110]);
  });

  it("summarizes the curve", () => {
    expect(describe(radiator)).toBe("Holds 30% up to 40°C, climbs to 100% at 80°C and stays there.");
    expect(describe([[30, 100], [80, 100]])).toBe("Runs at 100% at any temperature.");
  });
});
