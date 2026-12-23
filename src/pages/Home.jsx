import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import {
  getCategories,
  getFeaturedProducts,
  getNewProducts,
} from "../services/productService";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import ProductGrid from "../components/products/ProductGrid";
import SectionHeading from "../components/layout/SectionHeading";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import { ProductGridSkeleton } from "../components/ui/Skeleton";

export default function Home() {
  const { isArabic } = useLanguage();
  const [categories, setCategories] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useDocumentMeta({
    title: "Souq — Modern Shopping",
    description:
      "Discover curated fashion, electronics, home, and beauty essentials.",
  });

  const loadHome = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [categoryList, sellerList, arrivalList] = await Promise.all([
        getCategories(),
        getFeaturedProducts(),
        getNewProducts(),
      ]);
      setCategories(categoryList);
      setBestSellers(sellerList);
      setNewArrivals(arrivalList);
      setLoading(false);
    } catch {
      setError("We couldn't load the latest collection. Please try again.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHome();
  }, [loadHome]);

  return (
    <>
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="container-page grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-500">
              New season · New energy
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Everyday pieces,
              <span className="text-brand-500"> thoughtfully chosen.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Curated essentials for a more beautiful daily life, with fair
              pricing and delivery you can count on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products">
                <Button>Shop collection</Button>
              </Link>
              <Link to="/products?sort=newest">
                <Button variant="outline" className="border-slate-600 bg-transparent text-white">
                  Explore new arrivals
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-brand-500/20 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85"
              alt="Curated fashion collection"
              fetchPriority="high"
              decoding="async"
              className="relative aspect-[5/6] w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by category"
          description="A considered mix of quality, comfort, and everyday style."
        />
        {loading ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="aspect-[4/5] animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            ))}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={loadHome} />
        ) : categories.length === 0 ? (
          <EmptyState title="No categories yet" />
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
              >
                <img
                  src={category.image}
                  alt={isArabic ? category.nameAr : category.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-lg font-bold text-white">
                  {isArabic ? category.nameAr : category.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white py-16 dark:bg-slate-900 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Customer favorites"
            title="Best sellers"
            description="The pieces our community keeps coming back for."
          />
          {loading ? (
            <ProductGridSkeleton />
          ) : error ? (
            <ErrorState message={error} onRetry={loadHome} />
          ) : bestSellers.length === 0 ? (
            <EmptyState title="No best sellers yet" />
          ) : (
            <ProductGrid products={bestSellers.slice(0, 4)} />
          )}
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Just in"
          title="New arrivals"
          description="Fresh finds selected to make the season feel new."
        />
        {loading ? (
          <ProductGridSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={loadHome} />
        ) : newArrivals.length === 0 ? (
          <EmptyState title="No new arrivals yet" />
        ) : (
          <ProductGrid products={newArrivals.slice(0, 4)} />
        )}
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="rounded-[2rem] bg-brand-700 px-6 py-12 text-white shadow-soft sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-100">
              The Souq newsletter
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Good things, delivered occasionally.
            </h2>
            <p className="mt-3 text-brand-100">
              New arrivals, useful stories, and members-only offers.
            </p>
          </div>
          <form
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row lg:mt-0"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-xl border-0 px-5 py-3 text-slate-900"
            />
            <Button variant="secondary" type="submit">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
