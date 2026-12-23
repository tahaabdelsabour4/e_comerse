import { useToastStore } from "../../store/toastStore";

const toastToneClasses = {
  success:
    "border-brand-200 bg-brand-50 text-brand-900 dark:border-brand-800 dark:bg-brand-900 dark:text-brand-100",
  error:
    "border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100",
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToastStore();

  return (
    <div
      className="fixed bottom-4 end-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex items-start justify-between gap-4 rounded-xl border p-4 shadow-soft ${toastToneClasses[toast.tone]}`}
        >
          <p className="text-sm font-semibold">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="text-lg leading-none"
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
