import { describe, expect, it } from "vitest";
import { calculateEmi, validate } from "./emi";

describe("calculateEmi", () => {
  it("matches a known value (₹10,00,000 @ 8.5% for 20 years)", () => {
    const { emi } = calculateEmi(1_000_000, 8.5, 240);
    expect(emi).toBeCloseTo(8678.23, 1);
  });
  it("handles 0% interest", () => {
    const res = calculateEmi(120_000, 0, 12);
    expect(res.emi).toBe(10_000);
    expect(res.totalInterest).toBe(0);
  });
  it("total interest = total payment - principal", () => {
    const r = calculateEmi(500_000, 10, 60);
    expect(r.totalInterest).toBeCloseTo(r.emi * 60 - 500_000, 6);
  });
});

describe("validate", () => {
  it("accepts valid input and converts years to months", () => {
    const v = validate("500000", "9", "5", "years");
    expect(v.values).toEqual({ amount: 500000, rate: 9, months: 60 });
  });
  it("flags empty, out-of-range and fractional-month values", () => {
    expect(validate("", "9", "5", "years").errors.amount).toBeTruthy();
    expect(validate("500000", "55", "5", "years").errors.rate).toBeTruthy();
    expect(validate("500000", "9", "31", "years").errors.tenure).toBeTruthy();
    expect(validate("500000", "9", "2.5", "months").errors.tenure).toBeTruthy();
  });
});
