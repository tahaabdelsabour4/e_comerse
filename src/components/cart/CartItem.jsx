import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { formatCurrency } from "../../utils/formatters";
import QuantitySelector from "../products/QuantitySelector";

export default function CartItem({ item, onQuantityChange, onRemove }) {
  const { language, isArabic } = useLanguage();
  const itemName = isArabic ? item.nameAr : item.name;

  function changeQuantity(quantity) {
    onQuantityChange(item.cartKey, quantity);
  }

  function removeFromCart() {
    onRemove(item.cartKey);
  }

  return (
    <article className="flex gap-4 border-b border-slate-200 py-6 dark:border-slate-800 sm:gap-6">
      <Link to={`/products/${item.id}`} className="h-28 w-24 flex-none overflow-hidden rounded-xl sm:h-32 sm:w-28">
        <img
          src={item.image}
          alt={itemName}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              to={`/products/${item.id}`}
              className="font-bold text-slate-900 hover:text-brand-700 dark:text-white"
            >
              {itemName}
            </Link>
            {item.variant && (
              <p className="mt-1 text-xs text-slate-500">
                {item.variant.color} · {item.variant.size}
              </p>
            )}
          </div>
          <p className="font-black text-slate-900 dark:text-white">
            {formatCurrency(item.price * item.quantity, language)}
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <QuantitySelector
            quantity={item.quantity}
            onChange={changeQuantity}
          />
          <button
            type="button"
            onClick={removeFromCart}
            className="text-sm font-bold text-red-600 hover:text-red-700"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
