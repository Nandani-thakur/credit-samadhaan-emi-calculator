# Loan EMI Calculator – Credit Samadhaan Stage 2

A responsive React web component that calculates the monthly EMI, total interest and total repayment for a loan using the standard reducing-balance EMI formula.

## Features
- Inputs for principal amount, annual interest rate and tenure in years.
- Validation for blank, non-numeric, negative and out-of-range values.
- Supports a 0% interest rate.
- Live calculation as the user edits the inputs.
- Displays monthly EMI, total interest and total repayment in Indian Rupees.
- Principal/interest visual breakdown, reset action and responsive layout.
- Accessible labels and an `aria-live` result region.

## Formula
For a monthly interest rate `r`, principal `P` and number of monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where `r = annual interest rate / 12 / 100` and `n = tenure in years × 12`.

For a zero-interest loan, `EMI = P / n`.

Total repayment is `EMI × n`; total interest is `total repayment − P`.

## Run locally
Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Validation rules
- Loan amount: greater than ₹0 and at most ₹10 crore.
- Annual interest rate: 0% to 100%.
- Tenure: greater than 0 and at most 30 years, with a whole number of monthly instalments.
- Invalid values prevent the result from being calculated.

## Assumptions and limitations
- Interest is a fixed annual rate converted to a monthly rate.
- Repayments are assumed to happen monthly on a reducing-balance basis.
- Fees, taxes, insurance, rate changes, prepayments and lender-specific rounding are not included.
- Results are estimates and may differ from a lender's final repayment schedule.

## Tech stack
React, JavaScript, Vite, CSS and Lucide React icons.
