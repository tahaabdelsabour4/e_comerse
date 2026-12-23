import { useState } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import CouponField from "../components/cart/CouponField";
import EmptyState from "../components/ui/EmptyState";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useCartStore } from "../store/cartStore";
import { useToastStore } from "../store/toastStore";

export default function Cart() {
  const [discountRate, setDiscountRate] = useState(0);
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getSubtotal());
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const showToast = useToastStore((state) => state.addToast);

  useDocumentMeta({
    title: "Your Cart — Souq",
    description: "Review and update items in your Souq cart.",
  });

  function removeFromCart(cartKey) {
    removeItem(cartKey);
    showToast("Item removed from your cart.");
  }

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
        Your cart
      </h1>
      {items.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Your cart is empty"
            description="Add a few favorites and they’ll appear here."
          />
          <Link
            to="/products"
            className="mt-5 inline-block text-sm font-bold text-brand-700 dark:text-brand-500"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {items.map((item) => (
              <CartItem
                key={item.cartKey}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
          <div>
            <CartSummary subtotal={subtotal} discountRate={discountRate} />
            <CouponField onApply={setDiscountRate} />
          </div>
        </div>
      )}
    </section>
  );
}
