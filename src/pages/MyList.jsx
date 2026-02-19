import { Link } from 'react-router-dom';
import { useMyList } from '../hooks/useMyList';
import { useToast } from '../context/ToastContext';

const POSTER_PLACEHOLDER = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Image';

export function MyList() {
  const { myList, removeFromList } = useMyList();
  const { addToast } = useToast();

  const handleRemove = (e, imdbID, title) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromList(imdbID);
    addToast(`Removed "${title}" from My List`, 'info');
  };

  return (
    <div className="px-4 md:px-12 py-8">
      <h1 className="text-3xl font-bold mb-8">My List (Recently Watched)</h1>

      {myList.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {myList.map((movie) => {
            const poster =
              movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : POSTER_PLACEHOLDER;

            return (
              <div key={movie.imdbID} className="group relative">
                <Link to={`/movie/${movie.imdbID}`} className="block">
                  <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-zinc-900 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                    <img
                      src={poster}
                      alt={movie.Title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white font-medium text-sm line-clamp-2">{movie.Title}</p>
                      {movie.Year && (
                        <p className="text-zinc-400 text-xs mt-1">{movie.Year}</p>
                      )}
                    </div>
                  </div>
                </Link>

                <button
                  onClick={(e) => handleRemove(e, movie.imdbID, movie.Title)}
                  className="absolute top-2 right-2 w-8 h-8 bg-black/70 hover:bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10"
                  title="Remove from list"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-zinc-500 text-lg mb-4">Your list is empty</p>
          <p className="text-zinc-600 text-sm mb-6">
            Add movies by clicking &quot;Add to My List&quot; on any movie details page
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            Browse Movies
          </Link>
        </div>
      )}
    </div>
  );
}
