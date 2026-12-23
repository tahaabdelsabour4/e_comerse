import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterSidebar from "../components/filters/FilterSidebar";
import ProductGrid from "../components/products/ProductGrid";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import Pagination from "../components/ui/Pagination";
import { ProductGridSkeleton } from "../components/ui/Skeleton";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { getCategories, getProducts } from "../services/productService";

const PAGE_SIZE = 8;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState(
    searchParams.get("search") ?? "",
  );

  useDocumentMeta({
    title: "Shop All Products — Souq",
    description: "Search and filter the complete Souq product collection.",
  });

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productList, categoryList] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);
      setProducts(productList);
      setCategories(categoryList);
      setLoading(false);
    } catch {
      setError("We couldn't load the catalog. Please try again.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    setQuery(searchParams.get("search") ?? "");
  }, [searchParams]);

  const filters = {
    category: searchParams.get("category") ?? "",
    minPrice: searchParams.get("minPrice") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    rating: searchParams.get("rating") ?? "0",
  };

  const sort = searchParams.get("sort") ?? "featured";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  function updateSearchParams(updates, resetPage = true) {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    if (resetPage) next.delete("page");
    setSearchParams(next);
  }

  function changeFilter(name, value) {
    updateSearchParams({ [name]: value });
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams);
    ["category", "minPrice", "maxPrice", "rating"].forEach((key) =>
      next.delete(key),
    );
    next.delete("page");
    setSearchParams(next);
  }

  function submitSearch(event) {
    event.preventDefault();
    updateSearchParams({ search: query.trim() });
  }

  const search = (searchParams.get("search") ?? "").toLowerCase();
  const minPrice = Number(filters.minPrice) || 0;
  const maxPrice = Number(filters.maxPrice) || Infinity;
  const rating = Number(filters.rating) || 0;

  const matches = products.filter((product) => {
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.nameAr.includes(search);
    const matchesCategory =
      !filters.category || product.category === filters.category;
    return (
      matchesSearch &&
      matchesCategory &&
      product.price >= minPrice &&
      product.price <= maxPrice &&
      product.rating >= rating
    );
  });

  const filteredProducts = [...matches].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "newest") return Number(b.isNew) - Number(a.isNew);
    return b.reviews - a.reviews;
  });

  const pageCount = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const safePage = Math.min(page, Math.max(1, pageCount));
  const visibleProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function goToPage(nextPage) {
    updateSearchParams({ page: nextPage }, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-brand-600">
            The collection
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Shop all
          </h1>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            Thoughtful essentials for every part of your day.
          </p>
        </div>
        <form onSubmit={submitSearch} className="flex gap-2">
          <label htmlFor="catalog-search" className="sr-only">
            Search products
          </label>
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mt-10 flex items-center justify-between border-y border-slate-200 py-4 dark:border-slate-800">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {loading
            ? "Loading..."
            : `${filteredProducts.length} products`}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold dark:border-slate-700 lg:hidden"
            aria-expanded={showFilters}
          >
            Filters
          </button>
          <label htmlFor="sort" className="sr-only">
            Sort products
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) =>
              updateSearchParams({ sort: event.target.value })
            }
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <FilterSidebar
            categories={categories}
            filters={filters}
            onChange={changeFilter}
            onClear={resetFilters}
          />
        </aside>

        <div>
          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : error ? (
            <ErrorState message={error} onRetry={loadCatalog} />
          ) : visibleProducts.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try changing your search or filters."
            />
          ) : (
            <ProductGrid products={visibleProducts} />
          )}
          {!loading && !error && (
            <Pagination
              page={safePage}
              pageCount={pageCount}
              onPageChange={goToPage}
            />
          )}
        </div>
      </div>

      {showFilters && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 lg:hidden"
          role="presentation"
          onClick={() => setShowFilters(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="absolute inset-y-0 start-0 w-[min(88%,360px)] overflow-y-auto bg-white p-6 shadow-2xl dark:bg-slate-950"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowFilters(false)}
              className="mb-6 text-2xl"
              aria-label="Close filters"
            >
              ×
            </button>
            <FilterSidebar
              categories={categories}
              filters={filters}
              onChange={changeFilter}
              onClear={resetFilters}
            />
          </div>
        </div>
      )}
    </section>
  );
}
