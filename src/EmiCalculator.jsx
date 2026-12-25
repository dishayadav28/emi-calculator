import { useState } from "react";
import { LIMITS, validate, calculateEmi } from "./emi";
import "./EmiCalculator.css";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const HINTS = {
  amount: "e.g. 500000",
  rate: "e.g. 9",
  years: "e.g. 5",
};

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: "", rate: "", years: "" });
  const [touched, setTouched] = useState({});

  const errors = Object.fromEntries(
    Object.keys(LIMITS).map((key) => [key, validate(key, values[key])])
  );
  const isValid = Object.values(errors).every((e) => e === "");
  const result = isValid
    ? calculateEmi(Number(values.amount), Number(values.rate), Number(values.years))
    : null;

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleBlur = (e) =>
    setTouched({ ...touched, [e.target.name]: true });

  return (
    <main className="emi">
      <h1>Loan EMI calculator</h1>

      {Object.entries(LIMITS).map(([key, { label }]) => {
        const error = touched[key] ? errors[key] : "";
        return (
          <div className="field" key={key}>
            <label htmlFor={key}>{label}</label>
            <input
              id={key}
              name={key}
              type="text"
              inputMode="decimal"
              placeholder={HINTS[key]}
              value={values[key]}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(error)}
              aria-describedby={`${key}-error`}
            />
            <p className="error" id={`${key}-error`}>{error}</p>
          </div>
        );
      })}

      <section className="result" aria-live="polite">
        {result ? (
          <>
            <p>Monthly EMI</p>
            <strong>{money.format(result.emi)}</strong>
            <p>Total interest: {money.format(result.totalInterest)}</p>
            <p>Total payment: {money.format(result.totalPayment)}</p>
          </>
        ) : (
          <p>Enter valid loan details to see your EMI.</p>
        )}
      </section>
    </main>
  );
}