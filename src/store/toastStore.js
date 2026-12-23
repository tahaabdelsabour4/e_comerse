import { create } from "zustand";

let nextToastId = 0;

export const useToastStore = create((set) => ({
  toasts: [],
  addToast: (message, tone = "success") => {
    const toastId = ++nextToastId;
    set((state) => ({
      toasts: [...state.toasts, { id: toastId, message, tone }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((toast) => toast.id !== toastId),
      }));
    }, 3200);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));
