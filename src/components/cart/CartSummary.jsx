import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { formatCurrency } from "../../utils/formatters";
import Button from "../ui/Button";

export default function CartSummary({
  subtotal,
  discountRate = 0,
  checkout = false,
}) {
  const { language } = useLanguage();
  const discountAmount = subtotal * discountRate;
  const shippingCost = subtotal >= 100 ? 0 : 12;
  const orderTotal = subtotal - discountAmount + shippingCost;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-black text-slate-900 dark:text-white">
        Order summary
      </h2>
      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-500">Subtotal</dt>
          <dd className="font-bold">{formatCurrency(subtotal, language)}</dd>
        </div>
        {discountRate > 0 && (
          <div className="flex justify-between text-brand-700 dark:text-brand-500">
            <dt>Coupon discount</dt>
            <dd className="font-bold">
              −{formatCurrency(discountAmount, language)}
            </dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-slate-500">Shipping</dt>
          <dd className="font-bold">
            {shippingCost === 0
              ? "Free"
              : formatCurrency(shippingCost, language)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
          <dt className="font-black text-slate-900 dark:text-white">Total</dt>
          <dd className="text-lg font-black text-slate-900 dark:text-white">
            {formatCurrency(orderTotal, language)}
          </dd>
        </div>
      </dl>
      {!checkout && (
        <Link to="/checkout" className="mt-6 block">
          <Button className="w-full">Proceed to checkout</Button>
        </Link>
      )}
    </aside>
  );
}
