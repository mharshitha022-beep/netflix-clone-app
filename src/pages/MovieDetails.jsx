import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/omdbService';
import { useMyList } from '../hooks/useMyList';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';

const POSTER_PLACEHOLDER = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Image';

export function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToList, removeFromList, isInList } = useMyList();
  const { addToast } = useToast();

  const inList = movie ? isInList(movie.imdbID) : false;

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
        // Add to Recently Watched when viewing movie details
        addToList({
          imdbID: data.imdbID,
          Title: data.Title,
          Poster: data.Poster,
          Year: data.Year,
        });
      } catch (err) {
        setError(err.message || 'Failed to load movie');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovie();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- addToList is stable for this use case
  }, [id]);

  const handleToggleList = () => {
    if (!movie) return;

    if (inList) {
      removeFromList(movie.imdbID);
      addToast('Removed from My List', 'info');
    } else {
      const added = addToList({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Poster: movie.Poster,
        Year: movie.Year,
      });
      if (added) addToast('Added to My List', 'success');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-red-400 text-lg mb-4">{error || 'Movie not found'}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : POSTER_PLACEHOLDER;
  const ratings = movie.Ratings?.map((r) => `${r.Source}: ${r.Value}`).join(' • ') || 'N/A';

  return (
    <div className="px-4 md:px-12 py-8">
      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        {/* Poster */}
        <div className="flex-shrink-0 w-full md:w-80">
          <img
            src={poster}
            alt={movie.Title}
            className="w-full rounded-lg shadow-2xl"
          />
        </div>

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">{movie.Title}</h1>
          <div className="flex flex-wrap gap-4 text-zinc-400 mb-6">
            {movie.Year && <span>{movie.Year}</span>}
            {movie.Runtime && <span>{movie.Runtime}</span>}
            {movie.Rated && <span>{movie.Rated}</span>}
          </div>

          {movie.Genre && (
            <p className="text-zinc-300 mb-4">
              <span className="text-zinc-500">Genre:</span> {movie.Genre}
            </p>
          )}

          {movie.Plot && (
            <p className="text-lg text-zinc-300 mb-6 leading-relaxed">{movie.Plot}</p>
          )}

          <p className="text-zinc-400 mb-6">
            <span className="text-zinc-500">Ratings:</span> {ratings}
          </p>

          <button
            onClick={handleToggleList}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              inList
                ? 'bg-zinc-700 hover:bg-zinc-600 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {inList ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                In My List
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add to My List
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
