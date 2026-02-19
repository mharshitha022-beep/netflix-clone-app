import { useState, useEffect } from 'react';
import { MovieRow } from '../components/MovieRow';
import { searchMovies } from '../services/omdbService';
import { GENRE_ROWS } from '../utils/constants';

export function Home() {
  const [genreData, setGenreData] = useState(
    GENRE_ROWS.map((row) => ({ ...row, movies: [], isLoading: true }))
  );

  useEffect(() => {
    const fetchAll = async () => {
      const results = await Promise.all(
        GENRE_ROWS.map(async (row) => {
          try {
            const { movies } = await searchMovies(row.searchTerm);
            return { ...row, movies, isLoading: false };
          } catch {
            return { ...row, movies: [], isLoading: false };
          }
        })
      );
      setGenreData(results);
    };

    fetchAll();
  }, []);

  const heroMovie = genreData[0]?.movies?.[0];

  return (
    <div>
      {/* Hero Banner */}
      {heroMovie && (
        <section className="relative h-[70vh] min-h-[400px] md:h-[80vh]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: heroMovie.Poster && heroMovie.Poster !== 'N/A'
                ? `url(${heroMovie.Poster})`
                : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl">
              {heroMovie.Title}
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-xl mb-6">
              {heroMovie.Year}
            </p>
          </div>
        </section>
      )}

      {/* Movie Rows */}
      <div className="mt-[-150px] md:mt-[-200px] relative z-10">
        {genreData.map((row) => (
          <MovieRow
            key={row.title}
            title={row.title}
            movies={row.movies}
            isLoading={row.isLoading}
          />
        ))}
      </div>
    </div>
  );
}
