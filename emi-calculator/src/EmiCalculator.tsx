import { useId, useMemo, useState, type ReactNode } from "react";
import { calculateEmi, validate } from "./emi";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

type Unit = "years" | "months";

export default function EmiCalculator() {
  const uid = useId();
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("20");
  const [unit, setUnit] = useState<Unit>("years");
  const [touched, setTouched] = useState({
    amount: false,
    rate: false,
    tenure: false,
  });

  const { errors, values } = useMemo(
    () => validate(amount, rate, tenure, unit),
    [amount, rate, tenure, unit],
  );
  const result = useMemo(
    () =>
      values ? calculateEmi(values.amount, values.rate, values.months) : null,
    [values],
  );

  const show = (k: keyof typeof touched) => touched[k] && errors[k];
  const blur = (k: keyof typeof touched) =>
    setTouched((t) => ({ ...t, [k]: true }));
  const interestShare = result
    ? (result.totalInterest / result.totalPayment) * 100
    : 0;

  return (
    <section className="emi" aria-labelledby={`${uid}-title`}>
      <h1 id={`${uid}-title`}>Loan EMI calculator</h1>

      <div className="emi__grid">
        <div className="emi__form">
          <Field
            id={`${uid}-amount`}
            label="Loan amount"
            prefix="₹"
            value={amount}
            onChange={setAmount}
            onBlur={() => blur("amount")}
            error={show("amount")}
            inputMode="numeric"
          />
          <Field
            id={`${uid}-rate`}
            label="Interest rate per year"
            suffix="%"
            value={rate}
            onChange={setRate}
            onBlur={() => blur("rate")}
            error={show("rate")}
            inputMode="decimal"
          />
          <Field
            id={`${uid}-tenure`}
            label="Loan tenure"
            value={tenure}
            onChange={setTenure}
            onBlur={() => blur("tenure")}
            error={show("tenure")}
            inputMode="numeric"
            trailing={
              <div className="seg" role="group" aria-label="Tenure unit">
                {(["years", "months"] as Unit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    className={unit === u ? "is-on" : ""}
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                  >
                    {u === "years" ? "Years" : "Months"}
                  </button>
                ))}
              </div>
            }
          />
        </div>

        <div className="emi__out" aria-live="polite">
          {result ? (
            <>
              <p className="emi__label">Monthly EMI</p>
              <p className="emi__emi">{inr.format(result.emi)}</p>

              <div
                className="split"
                role="img"
                aria-label={`${(100 - interestShare).toFixed(0)}% principal, ${interestShare.toFixed(0)}% interest`}
              >
                <span
                  className="split__p"
                  style={{ width: `${100 - interestShare}%` }}
                />
                <span
                  className="split__i"
                  style={{ width: `${interestShare}%` }}
                />
              </div>

              <dl className="emi__rows">
                <div>
                  <dt>
                    <i className="dot dot--p" />
                    Principal
                  </dt>
                  <dd>{inr.format(values!.amount)}</dd>
                </div>
                <div>
                  <dt>
                    <i className="dot dot--i" />
                    Total interest
                  </dt>
                  <dd>{inr.format(result.totalInterest)}</dd>
                </div>
                <div className="emi__total">
                  <dt>Total payment</dt>
                  <dd>{inr.format(result.totalPayment)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="emi__empty">
              Fill in the amount, rate and tenure to see your monthly EMI.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string | boolean;
  prefix?: string;
  suffix?: string;
  trailing?: ReactNode;
  inputMode: "numeric" | "decimal";
}

function Field(p: FieldProps) {
  const errId = `${p.id}-err`;
  return (
    <div className="field">
      <label htmlFor={p.id}>{p.label}</label>
      <div className={`field__box${p.error ? " has-error" : ""}`}>
        {p.prefix && <span className="field__affix">{p.prefix}</span>}
        <input
          id={p.id}
          type="text"
          inputMode={p.inputMode}
          value={p.value}
          onChange={(e) => p.onChange(e.target.value.replace(/,/g, ""))}
          onBlur={p.onBlur}
          aria-invalid={!!p.error}
          aria-describedby={p.error ? errId : undefined}
        />
        {p.suffix && <span className="field__affix">{p.suffix}</span>}
        {p.trailing}
      </div>
      {p.error && (
        <p id={errId} className="field__error">
          {p.error}
        </p>
      )}
    </div>
  );
}
