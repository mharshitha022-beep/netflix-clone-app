import { Link } from 'react-router-dom';

const POSTER_PLACEHOLDER = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Image';

export function MovieCard({ movie, showTitleOnHover = true }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : POSTER_PLACEHOLDER;

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="flex-shrink-0 w-40 sm:w-48 group block"
    >
      <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-zinc-900 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-red-900/20">
        <img
          src={poster}
          alt={movie.Title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {showTitleOnHover && (
          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white font-medium text-sm line-clamp-2">{movie.Title}</p>
            {movie.Year && (
              <p className="text-zinc-400 text-xs mt-1">{movie.Year}</p>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
