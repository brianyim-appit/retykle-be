import { describe, it, expect } from "vitest";
import { calculateImpact } from "./calculate-impact.js";

describe("calculateImpact Service", () => {
  it("should return correct impact values for a known SKU", () => {
    const sku = "PNT_DEN_285";
    const impact = calculateImpact(sku);
    expect(impact).toEqual({ co2: 89.52, water: 6.88 });
  });

  it("should return zero impact for an unknown SKU", () => {
    const sku = "UNKNOWN_SKU";
    const impact = calculateImpact(sku);
    expect(impact).toEqual({ co2: 0, water: 0 });
  });

  it("should return zero impact for an empty SKU", () => {
    const sku = "";
    const impact = calculateImpact(sku);
    expect(impact).toEqual({ co2: 0, water: 0 });
  });
});
