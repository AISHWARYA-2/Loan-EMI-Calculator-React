export interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

/**
 * Standard reducing-balance EMI:
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * where r is the monthly rate (annual % / 12 / 100) and n is the tenure in months.
 * A 0% rate is handled separately (EMI = P / n).
 */
export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  months: number
): EmiResult {
  const r = annualRatePercent / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) /
        (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export const LIMITS = {
  amount: { min: 1_000, max: 100_000_000 },
  rate: { min: 0, max: 40 },
  months: { min: 1, max: 360 },
} as const;

export interface Errors {
  amount?: string;
  rate?: string;
  tenure?: string;
}

export function validate(
  amount: string,
  rate: string,
  tenure: string,
  unit: "years" | "months"
): { errors: Errors; values: { amount: number; rate: number; months: number } | null } {
  const errors: Errors = {};
  const a = Number(amount);
  const r = Number(rate);
  const t = Number(tenure);

  if (amount.trim() === "") errors.amount = "Enter the loan amount.";
  else if (!Number.isFinite(a)) errors.amount = "Use numbers only.";
  else if (a < LIMITS.amount.min || a > LIMITS.amount.max)
    errors.amount = "Amount must be between ₹1,000 and ₹10 crore.";

  if (rate.trim() === "") errors.rate = "Enter the annual interest rate.";
  else if (!Number.isFinite(r)) errors.rate = "Use numbers only.";
  else if (r < LIMITS.rate.min || r > LIMITS.rate.max)
    errors.rate = "Rate must be between 0% and 40%.";

  const months = unit === "years" ? t * 12 : t;
  if (tenure.trim() === "") errors.tenure = "Enter the loan tenure.";
  else if (!Number.isFinite(t)) errors.tenure = "Use numbers only.";
  else if (!Number.isInteger(months))
    errors.tenure = "Tenure must be a whole number of months.";
  else if (months < LIMITS.months.min || months > LIMITS.months.max)
    errors.tenure = "Tenure must be between 1 month and 30 years.";

  return Object.keys(errors).length
    ? { errors, values: null }
    : { errors, values: { amount: a, rate: r, months } };
}
