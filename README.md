# Loan EMI Calculator

A React component showing monthly EMI, total interest and total payment. I have also added a color theme.

## Run locally
    npm install
    npm run dev

## Formula
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
P = amount, r = annual rate / 12 / 100, n = months. At 0%, EMI = P / n.

## Validation
- Amount: ₹1,000 to ₹10,00,00,000
- Annual rate: 0% to 50%
- Tenure: 1 to 30 whole years

## Assumptions
Fixed rate, monthly repayments, no fees or prepayments.

![Loan EMI calculator UI](emi-ui.png)
