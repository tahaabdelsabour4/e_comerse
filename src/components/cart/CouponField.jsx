import { useState } from "react";

export default function CouponField({ onApply }) {
  const [couponCode, setCouponCode] = useState("");
  const [feedback, setFeedback] = useState("");

  function applyCoupon(event) {
    event.preventDefault();
    const normalizedCode = couponCode.trim().toUpperCase();
    if (normalizedCode === "SOUQ10") {
      onApply(0.1);
      setFeedback("Coupon applied: 10% off.");
    } else {
      onApply(0);
      setFeedback("That coupon isn't valid.");
    }
  }

  return (
    <form onSubmit={applyCoupon} className="mt-6">
      <label htmlFor="coupon" className="text-sm font-bold text-slate-900 dark:text-white">
        Coupon code
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="coupon"
          value={couponCode}
          onChange={(event) => setCouponCode(event.target.value)}
          placeholder="Try SOUQ10"
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="rounded-xl border border-slate-300 px-4 text-sm font-bold dark:border-slate-700"
        >
          Apply
        </button>
      </div>
      {feedback && (
        <p className="mt-2 text-xs text-slate-500" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
