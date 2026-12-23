const steps = ["Shipping", "Payment", "Review"];

export default function CheckoutSteps({ currentStep }) {
  return (
    <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Checkout progress">
      {steps.map((step, index) => (
        <li key={step} className="text-center">
          <span
            className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-sm font-bold ${
              index <= currentStep
                ? "bg-brand-600 text-white"
                : "bg-slate-200 text-slate-500 dark:bg-slate-800"
            }`}
          >
            {index + 1}
          </span>
          <span className="mt-2 block text-xs font-bold text-slate-500">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
