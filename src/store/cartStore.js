import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((cart) => {
          const cartKey = product.variant
            ? `${product.id}-${product.variant.size}-${product.variant.color}`
            : product.id;
          const existingItem = cart.items.find(
            (item) => item.cartKey === cartKey,
          );
          return {
            items: existingItem
              ? cart.items.map((item) =>
                  item.cartKey === cartKey
                    ? { ...item, quantity: item.quantity + quantity }
                    : item,
                )
              : [...cart.items, { ...product, cartKey, quantity }],
          };
        }),
      updateQuantity: (cartKey, quantity) =>
        set((cart) => ({
          items:
            quantity <= 0
              ? cart.items.filter((item) => item.cartKey !== cartKey)
              : cart.items.map((item) =>
                  item.cartKey === cartKey ? { ...item, quantity } : item,
                ),
        })),
      removeItem: (cartKey) =>
        set((cart) => ({
          items: cart.items.filter((item) => item.cartKey !== cartKey),
        })),
      clearCart: () => set({ items: [] }),
      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        ),
    }),
    {
      name: "souq-cart",
      partialize: (cart) => ({ items: cart.items }),
    },
  ),
);
