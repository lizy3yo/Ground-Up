import { describe, expect, it } from "vitest";
import { describeOptions, formatPrice, unitPrice } from "./pricing";

describe("unitPrice", () => {
  it("charges the base price for a small with whole milk", () => {
    expect(unitPrice(625, { size: "small", milk: "whole" })).toBe(625);
  });

  it("adds size and milk extras in cents", () => {
    expect(unitPrice(625, { size: "large", milk: "oat" })).toBe(625 + 125 + 50);
  });
});

describe("formatting", () => {
  it("formats cents as dollars", () => {
    expect(formatPrice(800)).toBe("$8.00");
  });

  it("describes options in plain words", () => {
    expect(describeOptions({ size: "medium", milk: "oat", sweet: "25" })).toBe("Medium · Oat milk · 25% sweet");
  });
});
