import { describe, expect, it } from "vitest";
import { getDiscount } from "./pricing";
import { formatINR } from "./format";

describe("getDiscount", () => {
  it("works out the amount and percent", () => {
    // ₹56,861 → ₹48,413 saves ₹8,448 (about 15%)
    expect(getDiscount(48_413_00, 56_861_00)).toEqual({ amountPaise: 8_448_00, percent: 15 });
  });

  it("returns null when there is no old price", () => {
    expect(getDiscount(48_413_00)).toBeNull();
  });

  it("returns null when the old price is not higher (no fake discount)", () => {
    expect(getDiscount(50_000_00, 50_000_00)).toBeNull();
    expect(getDiscount(50_000_00, 40_000_00)).toBeNull();
  });

  it("rejects decimals and negative numbers", () => {
    expect(() => getDiscount(484.13)).toThrow(RangeError);
    expect(() => getDiscount(-1)).toThrow(RangeError);
    expect(() => getDiscount(100, 99.5)).toThrow(RangeError);
  });
});

describe("formatINR", () => {
  it("uses Indian digit grouping", () => {
    expect(formatINR(2_99_574_00)).toBe("₹2,99,574");
    expect(formatINR(1_24_761_00)).toBe("₹1,24,761");
  });

  it("handles small amounts and zero", () => {
    expect(formatINR(48_413_00)).toBe("₹48,413");
    expect(formatINR(0)).toBe("₹0");
  });
});
