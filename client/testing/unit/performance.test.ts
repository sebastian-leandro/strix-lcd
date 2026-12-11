import { describe, expect, it } from "vitest";

import { average, formatGhz, formatNumber, formatOffset, governorLabel, limitText, pushSample, sparkPath } from "../../src/utils/performance.ts";

describe("formatting", () => {
  it("formats clocks, counts and offsets", () => {
    expect(formatGhz(4193)).toBe("4.19");
    expect(formatGhz(null)).toBe("--");
    expect(formatNumber(1001.4)).toBe("1,001");
    expect(formatOffset(150)).toBe("+150");
    expect(formatOffset(-50)).toBe("-50");
    expect(formatOffset(0)).toBe("0");
    expect(formatOffset(null)).toBe("--");
  });

  it("names governors and keeps unknown ones", () => {
    expect(governorLabel("schedutil")).toBe("Balanced");
    expect(governorLabel("custom")).toBe("custom");
  });
});

describe("average", () => {
  it("averages core clocks", () => {
    expect(average([4000, 3000])).toBe(3500);
    expect(average([])).toBeNull();
  });
});

describe("limitText", () => {
  it("explains why the GPU clocks are held back", () => {
    expect(limitText(["idle"])).toBe("Idle");
    expect(limitText(["power", "thermal"])).toBe("Power limit, Temperature");
    expect(limitText(["idle", "power"])).toBe("Power limit");
    expect(limitText([])).toBe("Not limited");
  });
});

describe("history", () => {
  it("keeps the last samples and skips missing readings", () => {
    expect(pushSample([1, 2, 3], 4, 3)).toEqual([2, 3, 4]);
    expect(pushSample([1, 2], null, 3)).toEqual([1, 2]);
  });

  it("draws a sparkline scaled to the ceiling", () => {
    expect(sparkPath([0, 100], 100)).toBe("M0.0,48.0 L240.0,0.0");
    expect(sparkPath([150], 100)).toBe("");
    expect(sparkPath([0, 150], 100)).toBe("M0.0,48.0 L240.0,0.0");
  });
});
