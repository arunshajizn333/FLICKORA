import { useEffect, useState } from "react";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";

const ENDPOINTS = {
  watchProvider: "/watch/providers",
  cast: "/credits",
  similarMovies: "/recommendations",
  reviews: "/reviews",
  translations: "/translations",
};

const useGetMoviePageData = (movieId, action) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const endpoint = ENDPOINTS[action];

  useEffect(() => {
    if (!movieId || !endpoint) {
      setData(null);
      setLoading(false);
      setError(!endpoint && action ? `Unknown action: "${action}"` : null);
      return;
    }

    const controller = new AbortController();
    const apiUrl = `${TMDB_BASE_URL}/movie/${movieId}${endpoint}`;

    const fetchMoviePageData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl, {
          ...TMDB_API_OPTIONS,
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(
            `TMDB ${action} failed (${res.status} ${res.statusText})`
          );
        }

        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || `Failed to load ${action}`);
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMoviePageData();

    return () => controller.abort();
  }, [movieId, action, endpoint]);

  return { data, loading, error };
};

export default useGetMoviePageData;