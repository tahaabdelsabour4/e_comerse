import { Link } from "react-router-dom";

export default function AuthCard({ title, description, children, footer }) {
  return (
    <section className="container-page grid min-h-[76vh] place-items-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-9">
        <Link
          to="/"
          className="text-xl font-black tracking-tight text-brand-700 dark:text-brand-500"
          aria-label="Souq home"
        >
          SOUQ<span className="text-accent">.</span>
        </Link>
        <h1 className="mt-8 text-3xl font-black text-slate-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {description}
        </p>
        <div className="mt-8">{children}</div>
        {footer && (
          <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
        )}
      </div>
    </section>
  );
}
