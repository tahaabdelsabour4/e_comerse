const paymentFields = [
  ["cardholder", "Cardholder name", "text"],
  ["cardNumber", "Card number", "text"],
  ["expiry", "Expiry (MM/YY)", "text"],
  ["cvc", "CVC", "text"],
];

export default function PaymentForm({ values, errors, onChange }) {
  return (
    <fieldset>
      <legend className="text-2xl font-black text-slate-900 dark:text-white">
        Mock payment
      </legend>
      <p className="mt-2 text-sm text-slate-500">
        This demo does not process or store real card details.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {paymentFields.map(([fieldName, fieldLabel, fieldType]) => (
          <label
            key={fieldName}
            className={`text-sm font-bold text-slate-700 dark:text-slate-200 ${
              fieldName === "cardholder" || fieldName === "cardNumber"
                ? "sm:col-span-2"
                : ""
            }`}
          >
            {fieldLabel}
            <input
              name={fieldName}
              type={fieldType}
              value={values[fieldName]}
              onChange={(event) =>
                onChange(fieldName, event.target.value)
              }
              aria-invalid={Boolean(errors[fieldName])}
              aria-describedby={
                errors[fieldName] ? `${fieldName}-error` : undefined
              }
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            {errors[fieldName] && (
              <span
                id={`${fieldName}-error`}
                className="mt-1 block text-xs text-red-600"
              >
                {errors[fieldName]}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
