export default function ReviewSection({ reviews, rating }) {
  return (
    <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-600">
            Community notes
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
            Reviews
          </h2>
        </div>
        <p className="text-lg font-black text-slate-900 dark:text-white">
          ★ {rating}
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <p className="font-bold text-slate-900 dark:text-white">
                {review.name}
              </p>
              <span className="text-accent" aria-label={`${review.rating} stars`}>
                {"★".repeat(review.rating)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{review.date}</p>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {review.comment}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
