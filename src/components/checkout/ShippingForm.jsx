const shippingFields = [
  ["fullName", "Full name", "text"],
  ["email", "Email", "email"],
  ["phone", "Phone", "tel"],
  ["address", "Street address", "text"],
  ["city", "City", "text"],
  ["postalCode", "Postal code", "text"],
];

export default function ShippingForm({ values, errors, onChange }) {
  return (
    <fieldset>
      <legend className="text-2xl font-black text-slate-900 dark:text-white">
        Shipping details
      </legend>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {shippingFields.map(([fieldName, fieldLabel, fieldType]) => (
          <label
            key={fieldName}
            className={`text-sm font-bold text-slate-700 dark:text-slate-200 ${
              fieldName === "address" ? "sm:col-span-2" : ""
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
