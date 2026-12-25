export const LIMITS = {
  amount: { label: "Loan amount (₹)", min: 1000, max: 100000000 },
  rate: { label: "Annual interest rate (%)", min: 0, max: 50 },
  years: { label: "Tenure (years)", min: 1, max: 30, integer: true },
};

export function validate(name, value) {
  const { min, max, integer } = LIMITS[name];
  if (value.trim() === "") return "This field is required.";
  const n = Number(value);
  if (!Number.isFinite(n)) return "Enter a valid number.";
  if (n < min || n > max)
    return `Enter a value from ${min.toLocaleString("en-IN")} to ${max.toLocaleString("en-IN")}.`;
  if (integer && !Number.isInteger(n)) return "Enter whole years only.";
  return "";
}

export function calculateEmi(amount, annualRate, years) {
  const months = years * 12;
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? amount / months
      : (amount * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const totalPayment = emi * months;
  return { emi, totalInterest: totalPayment - amount, totalPayment };
}