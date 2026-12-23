import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggleWishlist: (id) =>
        set((wishlist) => ({
          ids: wishlist.ids.includes(id)
            ? wishlist.ids.filter((itemId) => itemId !== id)
            : [...wishlist.ids, id],
        })),
      isWishlisted: (id) => get().ids.includes(id),
    }),
    { name: "souq-wishlist" },
  ),
);
