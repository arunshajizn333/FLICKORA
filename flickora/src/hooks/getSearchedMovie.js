import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";

const DEFAULT_TIMEOUT_MS = 8000;
const searchCache = new Map();
const inFlightRequests = new Map();

/**
 * Search TMDB for movies matching a title.
 * Includes input validation, request deduplication, in-memory caching,
 * timeout/abort handling, and HTTP status validation.
 */
const getSearchedMovie = async (
  movieName,
  { signal, timeoutMs = DEFAULT_TIMEOUT_MS, language = "en-US", page = 1 } = {}
) => {
  if (typeof movieName !== "string") return [];
  const trimmedName = movieName.trim();
  if (!trimmedName) return [];

  const cacheKey = `${trimmedName.toLowerCase()}|${language}|${page}`;
  if (searchCache.has(cacheKey)) {
    return searchCache.get(cacheKey);
  }

  // Deduplicate concurrent identical requests unless caller supplied a custom signal
  if (!signal && inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException("The operation was aborted.", "AbortError");
    }
    signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  const params = new URLSearchParams({
    query: trimmedName,
    include_adult: "false",
    language,
    page: String(page),
  });

  const requestPromise = (async () => {
    try {
      const res = await fetch(
        `${TMDB_BASE_URL}/search/movie?${params.toString()}`,
        {
          ...TMDB_API_OPTIONS,
          signal: controller.signal,
        }
      );

      if (!res.ok) {
        throw new Error(`TMDB search failed (${res.status} ${res.statusText})`);
      }

      const json = await res.json();
      const results = Array.isArray(json?.results) ? json.results : [];
      searchCache.set(cacheKey, results);
      return results;
    } finally {
      clearTimeout(timeoutId);
      if (signal) {
        signal.removeEventListener("abort", onExternalAbort);
      }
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
