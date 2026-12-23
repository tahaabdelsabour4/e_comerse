import { useLanguage } from "../../context/LanguageContext";
import { formatCurrency } from "../../utils/formatters";

export default function OrderHistory({ orders }) {
  const { language } = useLanguage();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
      <div className="hidden grid-cols-[1fr_1fr_1fr_1fr] bg-slate-100 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 sm:grid">
        <span>Order</span>
        <span>Date</span>
        <span>Status</span>
        <span className="text-right">Total</span>
      </div>
      {orders.map((order) => (
        <article
          key={order.id}
          className="grid gap-3 border-t border-slate-200 px-5 py-5 text-sm first:border-t-0 dark:border-slate-800 sm:grid-cols-[1fr_1fr_1fr_1fr]"
        >
          <div>
            <p className="font-bold text-slate-900 dark:text-white">
              {order.id}
            </p>
            <p className="text-xs text-slate-400">{order.items} items</p>
          </div>
          <p className="text-slate-500">{order.date}</p>
          <p>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              {order.status}
            </span>
          </p>
          <p className="font-black text-slate-900 dark:text-white sm:text-right">
            {formatCurrency(order.total, language)}
          </p>
        </article>
      ))}
    </div>
  );
}
