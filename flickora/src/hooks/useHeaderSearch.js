import { useEffect, useState } from "react";
import getSearchedMovie from "../features/movies/api/movieSearchApi";

/**
 * Debounced TMDB movie search hook for the Header search bar.
 */
const useHeaderSearch = (delayMs = 300) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const movies = await getSearchedMovie(trimmed, {
          signal: controller.signal,
        });
        setResults(movies.slice(0, 6));
      } catch (err) {
        if (err?.name !== "AbortError") {
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, delayMs);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, delayMs]);

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return {
    query,
    setQuery,
    results,
    loading,
    isOpen,
    setIsOpen,
    clearSearch,
  };
};

export default useHeaderSearch;
