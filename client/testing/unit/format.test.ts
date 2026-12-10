import { describe, expect, it } from "vitest";

import type { Config } from "../../src/types/config.ts";
import { byteLength, errorMessage, formatDegrees, formatReading, sameConfig } from "../../src/utils/format.ts";

const CONFIG: Config = {
  mode: "monitor",
  clockFace: 0,
  background: 2,
  brightness: 30,
  rotation: 0,
  sensors: [{ label: "CPU", source: "cpu" }],
  style: { titleColor: "#ffffff", titleFont: 1, valueColor: "#ffffff", valueFont: 0 }
};

describe("byteLength", () => {
  it("counts UTF-8 bytes like the firmware label limit", () => {
    expect(byteLength("CPU")).toBe(3);
    expect(byteLength("°C")).toBe(3);
    expect(byteLength("㎓")).toBe(3);
  });
});

describe("formatReading", () => {
  it("shows one decimal or a placeholder", () => {
    expect(formatReading(48.25)).toBe("48.3");
    expect(formatReading(null)).toBe("--");
    expect(formatReading(undefined)).toBe("--");
  });
});

describe("formatDegrees", () => {
  it("rounds for the overview tiles", () => {
    expect(formatDegrees(51.6)).toBe("52");
    expect(formatDegrees(null)).toBe("--");
  });
});

describe("errorMessage", () => {
  it("reads bridge rejections and errors", () => {
    expect(errorMessage("rotation must be 0, 90, 180 or 270")).toBe("rotation must be 0, 90, 180 or 270");
    expect(errorMessage(new Error("boom"))).toBe("boom");
  });
});

describe("sameConfig", () => {
  it("detects edits", () => {
    expect(sameConfig(CONFIG, { ...CONFIG })).toBe(true);
    expect(sameConfig(CONFIG, { ...CONFIG, brightness: 31 })).toBe(false);
    expect(sameConfig(CONFIG, { ...CONFIG, sensors: [{ label: "CPU", source: "gpu" }] })).toBe(false);
  });
});
