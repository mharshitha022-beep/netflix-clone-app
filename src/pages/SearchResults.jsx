import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../services/omdbService';
import { MovieCard } from '../components/MovieCard';
import { SkeletonGrid } from '../components/SkeletonCard';
import { LoadingSpinner } from '../components/LoadingSpinner';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setTotalResults(0);
      setError(null);
      return;
    }

    const fetchResults = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { movies: results, totalResults: total } = await searchMovies(query);
        setMovies(results);
        setTotalResults(total);
      } catch (err) {
        setError(err.message || 'Search failed');
        setMovies([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  if (!query.trim()) {
    return (
      <div className="px-4 md:px-12 py-16 text-center">
        <p className="text-zinc-500 text-lg">Enter a search term to find movies</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="px-4 md:px-12 py-8">
        <h1 className="text-2xl font-bold mb-6">
          Search results for &quot;{query}&quot;
        </h1>
        <div className="flex items-center gap-4 mb-6">
          <LoadingSpinner size="sm" />
          <span className="text-zinc-500">Searching...</span>
        </div>
        <SkeletonGrid count={12} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 md:px-12 py-16 text-center">
        <p className="text-red-400 text-lg mb-2">{error}</p>
        <p className="text-zinc-500">Try a different search term</p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-12 py-8">
      <h1 className="text-2xl font-bold mb-2">
        Search results for &quot;{query}&quot;
      </h1>
      <p className="text-zinc-500 mb-8">
        {totalResults} result{totalResults !== 1 ? 's' : ''} found
      </p>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} showTitleOnHover={false} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-zinc-500 text-lg">No movies found for &quot;{query}&quot;</p>
        </div>
      )}
    </div>
  );
}
