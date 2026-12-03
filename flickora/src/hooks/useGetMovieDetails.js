import { useEffect, useState } from "react";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";

const useGetMovieDetails = (movieId) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) {
      setMovieDetails(null);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${TMDB_BASE_URL}/movie/${movieId}`, {
          ...TMDB_API_OPTIONS,
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`TMDB movie details failed (${res.status} ${res.statusText})`);
        }

        const json = await res.json();
        setMovieDetails(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load movie details");
          setMovieDetails(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMovieDetails();

    return () => controller.abort();
  }, [movieId]);

  return { movieDetails, loading, error };
};

export default useGetMovieDetails;