import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Button from "../components/ui/Button";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useToastStore } from "../store/toastStore";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const showToast = useToastStore((state) => state.addToast);

  useDocumentMeta({
    title: "Create Account — Souq",
    description: "Create a Souq account for a faster shopping experience.",
  });

  function submitRegistration(event) {
    event.preventDefault();
    showToast("Demo registration submitted. No account was created.");
  }

  return (
    <AuthCard
      title="Create an account"
      description="Save favorites, follow orders, and enjoy a faster checkout."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-brand-700 dark:text-brand-500"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submitRegistration} className="space-y-5">
        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
          Full name
          <input
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </label>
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
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
