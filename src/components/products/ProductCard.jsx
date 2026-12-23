import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useCartStore } from "../../store/cartStore";
import { useToastStore } from "../../store/toastStore";
import { useWishlistStore } from "../../store/wishlistStore";
import { formatCurrency } from "../../utils/formatters";
import Button from "../ui/Button";

export default function ProductCard({ product }) {
  const { language, isArabic } = useLanguage();
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) =>
    state.ids.includes(product.id),
  );
  const showToast = useToastStore((state) => state.addToast);

  const productName = isArabic ? product.nameAr : product.name;

  function addToCart() {
    addItem(product);
    showToast(`${productName} added to your cart.`);
  }

  function toggleProductWishlist() {
    toggleWishlist(product.id);
    showToast(
      isWishlisted
        ? `${productName} removed from wishlist.`
        : `${productName} saved.`,
    );
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Link
          to={`/products/${product.id}`}
          aria-label={`View ${productName}`}
        >
          <img
            src={product.image}
            alt={productName}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </Link>
        {product.badge && (
          <span className="absolute start-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 backdrop-blur">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={toggleProductWishlist}
          className="absolute end-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg text-slate-900 shadow-sm backdrop-blur hover:bg-white"
          aria-label={
            isWishlisted
              ? `Remove ${productName} from wishlist`
              : `Save ${productName}`
          }
          aria-pressed={isWishlisted}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
          {product.category}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="mt-2 block text-base font-bold text-slate-900 hover:text-brand-700 dark:text-white dark:hover:text-brand-500"
        >
          {productName}
        </Link>
        <div className="mt-2 flex items-center gap-2 text-sm">
          <span className="text-accent" aria-label={`${product.rating} stars`}>
            ★
          </span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {product.rating}
          </span>
          <span className="text-slate-400">({product.reviews})</span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-black text-slate-900 dark:text-white">
              {formatCurrency(product.price, language)}
            </p>
            {product.oldPrice && (
              <p className="text-xs text-slate-400 line-through">
                {formatCurrency(product.oldPrice, language)}
              </p>
            )}
          </div>
          <Button onClick={addToCart} className="px-3 py-2">
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}
