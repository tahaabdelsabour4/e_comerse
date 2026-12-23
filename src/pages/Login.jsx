import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Button from "../components/ui/Button";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useToastStore } from "../store/toastStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const showToast = useToastStore((state) => state.addToast);

  useDocumentMeta({
    title: "Login — Souq",
    description: "Sign in to your Souq account.",
  });

  function submitLogin(event) {
    event.preventDefault();
    showToast("Demo login submitted. No account was created.");
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to view your orders and saved items."
      footer={
        <>
          New to Souq?{" "}
          <Link
            to="/register"
            className="font-bold text-brand-700 dark:text-brand-500"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submitLogin} className="space-y-5">
        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
          Password
          <input
            type="password"
            required
            minLength="6"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>
    </AuthCard>
  );
}
