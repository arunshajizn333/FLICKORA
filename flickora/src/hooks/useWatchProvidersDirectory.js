import { useEffect, useState } from "react";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";

const sortProvidersByPriority = (providers = []) =>
  [...providers].sort(
    (a, b) => (a?.display_priority ?? 9999) - (b?.display_priority ?? 9999)
  );

const useWatchProvidersDirectory = (region = "IN") => {
  const [regions, setRegions] = useState([]);
  const [movieProviders, setMovieProviders] = useState([]);
  const [tvProviders, setTvProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRegions = async () => {
      try {
        const res = await fetch(`${TMDB_BASE_URL}/watch/providers/regions`, {
          ...TMDB_API_OPTIONS,
          signal: controller.signal,
        });

        if (!res.ok) return;

        const json = await res.json();
        const sorted = [...(json?.results || [])].sort((a, b) =>
          (a.english_name || "").localeCompare(b.english_name || "")
        );
        setRegions(sorted);
      } catch (err) {
        if (err.name !== "AbortError") {
          setRegions([]);
        }
      }
    };

    fetchRegions();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const regionQuery = region ? `?watch_region=${encodeURIComponent(region)}` : "";

    const fetchProviders = async () => {
      setLoading(true);
      setError(null);

      try {
        const [movieRes, tvRes] = await Promise.all([
          fetch(`${TMDB_BASE_URL}/watch/providers/movie${regionQuery}`, {
            ...TMDB_API_OPTIONS,
            signal: controller.signal,
          }),
          fetch(`${TMDB_BASE_URL}/watch/providers/tv${regionQuery}`, {
            ...TMDB_API_OPTIONS,
            signal: controller.signal,
          }),
        ]);

        if (!movieRes.ok) {
          throw new Error(
            `TMDB movie providers failed (${movieRes.status} ${movieRes.statusText})`
          );
        }
        if (!tvRes.ok) {
          throw new Error(
            `TMDB TV providers failed (${tvRes.status} ${tvRes.statusText})`
          );
        }

        const [movieJson, tvJson] = await Promise.all([
          movieRes.json(),
          tvRes.json(),
        ]);

        setMovieProviders(sortProvidersByPriority(movieJson?.results || []));
        setTvProviders(sortProvidersByPriority(tvJson?.results || []));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load watch providers");
          setMovieProviders([]);
          setTvProviders([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProviders();

    return () => controller.abort();
  }, [region]);

  return {
    regions,
    movieProviders,
    tvProviders,
    loading,
    error,
  };
};

export default useWatchProvidersDirectory;
