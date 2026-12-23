export default function ProductDetailsSkeleton() {
  return (
    <div className="container-page animate-pulse py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="aspect-square rounded-3xl bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-5">
          <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-32 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-24 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 w-full rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
