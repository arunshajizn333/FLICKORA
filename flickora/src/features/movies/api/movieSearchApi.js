import { tmdbFetch } from "../../../shared/api/tmdbClient";

const searchCache = new Map();
const inFlightRequests = new Map();

/**
 * Search TMDB for movies matching a title.
 * Includes input validation, request deduplication, in-memory caching,
 * timeout/abort handling, and HTTP status validation.
 */
const getSearchedMovie = async (
  movieName,
  { signal, timeoutMs, language = "en-US", page = 1 } = {}
) => {
  if (typeof movieName !== "string") return [];
  const trimmedName = movieName.trim();
  if (!trimmedName) return [];

  const cacheKey = `${trimmedName.toLowerCase()}|${language}|${page}`;
  if (searchCache.has(cacheKey)) {
    return searchCache.get(cacheKey);
  }

  if (!signal && inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  const requestPromise = (async () => {
    try {
      const json = await tmdbFetch("/search/movie", {
        params: {
          query: trimmedName,
          include_adult: "false",
          language,
          page: String(page),
        },
        signal,
        timeoutMs,
      });

      const results = Array.isArray(json?.results) ? json.results : [];
      searchCache.set(cacheKey, results);
      return results;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  if (!signal) {
    inFlightRequests.set(cacheKey, requestPromise);
  }

  return requestPromise;
};

/**
 * Search TMDB for multiple movie titles in parallel without letting
 * a single failed lookup break the rest.
 */
export const getSearchedMoviesBatch = async (movieNames = [], options = {}) => {
  if (!Array.isArray(movieNames) || movieNames.length === 0) return [];

  const settled = await Promise.allSettled(
    movieNames.map((name) => getSearchedMovie(name, options))
  );

  return settled.map((entry, index) => ({
    query: movieNames[index],
    results: entry.status === "fulfilled" ? entry.value : [],
    error: entry.status === "rejected" ? entry.reason : null,
  }));
};

export const clearSearchCache = () => {
  searchCache.clear();
  inFlightRequests.clear();
};

export default getSearchedMovie;
