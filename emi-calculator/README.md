# Loan EMI calculator

A small, accessible EMI calculator built with React, TypeScript and Vite.

Enter a loan amount, annual interest rate and tenure (in years or months) to see the
**monthly EMI**, **total interest** and **total payment**, plus a principal-vs-interest split.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests for the maths and validation
npm run build    # production build
```

## How it works

EMI uses the standard reducing-balance formula:

```
EMI = P · r · (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = principal, `r` = annual rate ÷ 12 ÷ 100, `n` = tenure in months
- Total payment = EMI × n; total interest = total payment − P
- A 0% rate is handled separately (EMI = P ÷ n)

## Validation

| Field  | Rule                                    |
| ------ | --------------------------------------- |
| Amount | ₹1,000 – ₹10 crore                      |
| Rate   | 0% – 40% per year                       |
| Tenure | 1 month – 30 years, whole months only   |

Errors show after a field is first left (on blur), are linked to the input with
`aria-describedby`, and results are hidden until all inputs are valid.

## Structure

```
src/
  emi.ts             pure calculation + validation (framework-free)
  emi.test.ts        Vitest tests
  EmiCalculator.tsx  the component (default export, no props needed)
  styles.css         light/dark theme, responsive
```

To reuse it in another app, copy `emi.ts`, `EmiCalculator.tsx` and `styles.css`
and render `<EmiCalculator />`.
