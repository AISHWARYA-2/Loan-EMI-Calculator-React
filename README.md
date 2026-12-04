<div align="center">

# 💸 Loan EMI Calculator

**Know your monthly payment before you borrow.**

A fast, accessible EMI calculator built with React, TypeScript and Vite.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

[Live demo](#https://loan-emi-calculator-react.vercel.app/) · [Report a bug](https://github.com/AISHWARYA-2/Loan-EMI-Calculator-React/issues)

</div>

---

## 📸 Preview

<img width="1254" height="737" alt="Screenshot 2026-12-04 180902" src="https://github.com/user-attachments/assets/65469365-9717-478a-bfd9-24910b198502" />

<!-- ![Loan EMI Calculator screenshot](docs/screenshot.png) -->

## ✨ Features

- **Instant results**: monthly EMI, total interest and total payment update as you type
- **Principal vs interest split**: a simple bar shows how much of what you repay is interest
- **Flexible tenure**: enter it in years or months
- **Smart validation**: clear, specific error messages, shown after you leave a field
- **Indian currency formatting**: amounts appear as ₹ with lakh/crore grouping (e.g. ₹10,00,000)
- **0% interest support**: handled correctly without dividing by zero
- **Accessible**: labelled inputs, `aria-describedby` errors, live-updating results and visible keyboard focus
- **Responsive, with light and dark themes**: follows your system setting
- **Tested**: unit tests cover the calculation and validation logic

## 🧮 How the EMI is calculated

The calculator uses the standard reducing-balance formula:

```
EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)
```

| Symbol | Meaning |
| ------ | ------- |
| `P` | Loan amount (principal) |
| `r` | Monthly interest rate = annual rate ÷ 12 ÷ 100 |
| `n` | Tenure in months |

- **Total payment** = EMI × n
- **Total interest** = total payment − P

**Example:** ₹10,00,000 at 8.5% for 20 years gives an EMI of about **₹8,678**, with total interest of about **₹10.83 lakh**.

## ✅ Validation rules

| Field | Allowed range |
| ----- | ------------- |
| Loan amount | ₹1,000 – ₹10 crore |
| Interest rate | 0% – 40% per year |
| Tenure | 1 month – 30 years (whole months only) |

## 🚀 Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or later

```bash
# 1. Clone the repository
git clone https://github.com/AISHWARYA-2/Loan-EMI-Calculator-React.git
cd Loan-EMI-Calculator-React

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open **http://localhost:5173**.

> **Windows PowerShell:** if you see a "running scripts is disabled" error, use `npm.cmd` instead of `npm`, or run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

## 📜 Scripts

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the unit tests |
| `npm run lint` | Check the code with ESLint |

## 🗂️ Project structure

```
src/
├── emi.ts              # Pure calculation and validation logic (no React)
├── emi.test.ts         # Vitest unit tests
├── EmiCalculator.tsx   # The calculator component
├── styles.css          # Styling, with light and dark themes
└── main.tsx            # App entry point
```

The calculation logic is kept separate from the UI so it can be tested on its own and reused elsewhere.

## ♻️ Reuse it in your own app

Copy `emi.ts`, `EmiCalculator.tsx` and `styles.css` into your project, then:

```tsx
import EmiCalculator from "./EmiCalculator";

export default function App() {
  return <EmiCalculator />;
}
```

## 🛠️ Built with

- [React](https://react.dev/): UI
- [TypeScript](https://www.typescriptlang.org/): type safety
- [Vite](https://vitejs.dev/): dev server and build
- [Vitest](https://vitest.dev/): unit testing

## 🔮 Ideas for the future

- [ ] Year-by-year amortization schedule
- [ ] Sliders alongside the input fields
- [ ] Prepayment and extra-EMI scenarios
- [ ] Export results as PDF

## 👩‍💻 Author

**Aishwarya G**, Frontend Developer
[GitHub](https://github.com/AISHWARYA-2)

---

<div align="center">

If you found this useful, consider giving it a ⭐

</div>
