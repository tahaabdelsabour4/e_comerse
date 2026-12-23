const sizes = ["S", "M", "L", "XL"];
const colorOptions = [
  { name: "Black", className: "bg-slate-900" },
  { name: "Sand", className: "bg-amber-100" },
  { name: "Olive", className: "bg-emerald-700" },
];

export default function VariantSelector({
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
}) {
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Size
        </legend>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onSizeChange(size)}
              aria-pressed={selectedSize === size}
              className={`h-11 min-w-11 rounded-lg border px-4 text-sm font-bold ${
                selectedSize === size
                  ? "border-brand-600 bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-100"
                  : "border-slate-300 dark:border-slate-700"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Color
        </legend>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => onColorChange(color.name)}
              aria-label={color.name}
              aria-pressed={selectedColor === color.name}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold ${
                selectedColor === color.name
                  ? "border-brand-600"
                  : "border-slate-300 dark:border-slate-700"
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full border border-slate-300 ${color.className}`}
              />
              {color.name}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
