import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';

export function MovieRow({ title, movies, isLoading }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold mb-4 px-4 md:px-12">{title}</h2>
      <div className="overflow-x-auto">
        <div className="flex gap-4 px-4 md:px-12 pb-4">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          ) : movies && movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))
          ) : (
            <p className="text-zinc-500 py-8">No movies found</p>
          )}
        </div>
      </div>
    </section>
  );
}
