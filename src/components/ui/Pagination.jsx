export default function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Product pagination" className="mt-10">
      <ul className="flex flex-wrap justify-center gap-2">
        <li>
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold disabled:opacity-40 dark:border-slate-700"
          >
            Previous
          </button>
        </li>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (pageNumber) => (
            <li key={pageNumber}>
              <button
                type="button"
                onClick={() => onPageChange(pageNumber)}
                aria-current={page === pageNumber ? "page" : undefined}
                className={`h-10 min-w-10 rounded-lg px-3 text-sm font-bold ${
                  page === pageNumber
                    ? "bg-brand-600 text-white"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {pageNumber}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page === pageCount}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold disabled:opacity-40 dark:border-slate-700"
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
