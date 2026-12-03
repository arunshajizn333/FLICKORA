import { useEffect, useState } from "react";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../../../utils/constants";

const useGetMovieLang = (movieId) => {
  const [movieTranslations, setMovieTranslations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) {
      setMovieTranslations([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchMovieTranslations = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `${TMDB_BASE_URL}/movie/${movieId}/translations`,
          {
            ...TMDB_API_OPTIONS,
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error(
            `TMDB movie translations failed (${res.status} ${res.statusText})`
          );
        }

        const json = await res.json();
        const rawTranslations = Array.isArray(json?.translations)
          ? json.translations
          : [];

        const uniqueLanguages = [
          ...new Set(
            rawTranslations
              .map((t) => (t?.english_name || t?.name || "").trim())
              .filter(Boolean)
          ),
        ];

        setMovieTranslations(uniqueLanguages);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load movie languages");
          setMovieTranslations([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMovieTranslations();

    return () => controller.abort();
  }, [movieId]);

  return { movieTranslations, loading, error };
};

export default useGetMovieLang;