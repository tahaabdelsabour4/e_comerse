export default function ReviewStep({
  shipping,
  payment,
  total,
}) {
  return (
    <div>
      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
        Review your order
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Shipping
          </p>
          <p className="mt-3 font-bold text-slate-900 dark:text-white">
            {shipping.fullName}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {shipping.address}, {shipping.city} {shipping.postalCode}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Payment
          </p>
          <p className="mt-3 font-bold text-slate-900 dark:text-white">
            Card ending in {payment.cardNumber.slice(-4)}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Mock payment · no real charge
          </p>
        </div>
      </div>
      <p className="mt-6 text-right text-xl font-black text-slate-900 dark:text-white">
        Total: {total}
      </p>
    </div>
  );
}
