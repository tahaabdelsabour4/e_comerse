import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import Button from "../components/ui/Button";

export default function NotFound() {
  useDocumentMeta({
    title: "Page Not Found — Souq",
    description: "The requested page could not be found.",
  });

  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-16 text-center">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-600">
          Error 404
        </p>
        <h1 className="mt-4 text-5xl font-black text-slate-900 dark:text-white sm:text-7xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-slate-500 dark:text-slate-400">
          The address may have changed, or the page may no longer exist.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button>Back to home</Button>
        </Link>
      </div>
    </section>
  );
}
