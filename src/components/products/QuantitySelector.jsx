export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-slate-300 dark:border-slate-700">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="h-11 w-11 text-xl"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-bold" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(10, quantity + 1))}
        className="h-11 w-11 text-xl"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
