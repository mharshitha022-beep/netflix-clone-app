/**
 * Loading skeleton for movie cards
 */
export function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-40 sm:w-48 group animate-pulse">
      <div className="aspect-[2/3] bg-zinc-800 rounded-lg" />
      <div className="mt-2 h-4 bg-zinc-800 rounded w-3/4" />
    </div>
  );
}

export function SkeletonGrid({ count = 12 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
