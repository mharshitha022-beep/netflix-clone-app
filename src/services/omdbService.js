/**
 * OMDB API service
 */

import api from './api';

/**
 * Search movies by title
 * @param {string} query - Search term
 * @param {number} page - Page number
 */
export async function searchMovies(query, page = 1) {
  const { data } = await api.get('/', {
    params: {
      s: query,
      page,
      type: 'movie',
    },
  });

  if (data.Response === 'False') {
    return { movies: [], totalResults: 0 };
  }

  return {
    movies: data.Search || [],
    totalResults: parseInt(data.totalResults, 10) || 0,
  };
}

/**
 * Get movie details by IMDB ID
 * @param {string} imdbId - IMDB movie ID
 */
export async function getMovieDetails(imdbId) {
  const { data } = await api.get('/', {
    params: {
      i: imdbId,
      plot: 'full',
    },
  });

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }

  return data;
}
