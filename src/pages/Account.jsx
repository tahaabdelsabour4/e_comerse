import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OrderHistory from "../components/account/OrderHistory";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { getOrderHistory } from "../services/orderService";

export default function Account() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useDocumentMeta({
    title: "My Account — Souq",
    description: "View your Souq profile and order history.",
  });

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const orderList = await getOrderHistory();
      setOrders(orderList);
      setLoading(false);
    } catch {
      setError("We couldn't load your order history.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-brand-600">
            My account
          </p>
          <h1 className="mt-2 text-4xl font-black text-slate-900 dark:text-white">
            Welcome, guest
          </h1>
          <p className="mt-3 text-slate-500">
            This demo account is UI-only and does not store personal data.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/login"
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold dark:border-slate-700"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white"
          >
            Register
          </Link>
        </div>
      </div>

      <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white dark:bg-brand-950">
        <p className="text-sm text-slate-300">Souq member</p>
        <p className="mt-2 text-2xl font-black">Guest profile</p>
        <p className="mt-2 text-sm text-slate-300">
          Sign in to connect this dashboard to a real account.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="mb-6 text-2xl font-black text-slate-900 dark:text-white">
          Order history
        </h2>
        {loading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        ) : error ? (
          <ErrorState message={error} onRetry={loadOrders} />
        ) : orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="Your future purchases will appear here."
          />
        ) : (
          <OrderHistory orders={orders} />
        )}
      </section>
    </section>
  );
}
