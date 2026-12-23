import { useLanguage } from "../../context/LanguageContext";

export default function FilterSidebar({
  categories,
  filters,
  onChange,
  onClear,
}) {
  const { isArabic } = useLanguage();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">
          Filters
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-bold text-brand-700 hover:text-brand-600 dark:text-brand-500"
        >
          Clear all
        </button>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Category
        </legend>
        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
            >
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={filters.category === category.id}
                onChange={(event) =>
                  onChange("category", event.target.value)
                }
                className="h-4 w-4 accent-brand-600"
              />
              {isArabic ? category.nameAr : category.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Price range
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs font-semibold text-slate-500">
            Minimum
            <input
              type="number"
              min="0"
              value={filters.minPrice}
              onChange={(event) =>
                onChange("minPrice", event.target.value)
              }
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-500">
            Maximum
            <input
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(event) =>
                onChange("maxPrice", event.target.value)
              }
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Minimum rating
        </legend>
        <div className="space-y-2">
          {[0, 4, 4.5].map((rating) => (
            <label
              key={rating}
              className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
            >
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={Number(filters.rating) === rating}
                onChange={(event) =>
                  onChange("rating", event.target.value)
                }
                className="h-4 w-4 accent-brand-600"
              />
              {rating === 0 ? "Any rating" : `${rating}+ stars`}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
