import { useEffect, useState } from "react";
import { tmdbFetch } from "../../../shared/api/tmdbClient";

let cachedRegions = null;

const sortProvidersByPriority = (providers = []) =>
  [...providers].sort(
    (a, b) => (a?.display_priority ?? 9999) - (b?.display_priority ?? 9999)
  );

const useWatchProvidersDirectory = (region = "IN") => {
  const [regions, setRegions] = useState(() => cachedRegions || []);
  const [movieProviders, setMovieProviders] = useState([]);
  const [tvProviders, setTvProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedRegions) return;
    const controller = new AbortController();

    const fetchRegions = async () => {
      try {
        const json = await tmdbFetch("/watch/providers/regions", {
          signal: controller.signal,
        });
        const sorted = [...(json?.results || [])].sort((a, b) =>
          (a.english_name || "").localeCompare(b.english_name || "")
        );
        cachedRegions = sorted;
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
    const params = region ? { watch_region: region } : undefined;

    const fetchProviders = async () => {
      setLoading(true);
      setError(null);

      try {
        const settled = await Promise.allSettled([
          tmdbFetch("/watch/providers/movie", {
            params,
            signal: controller.signal,
          }),
          tmdbFetch("/watch/providers/tv", {
            params,
            signal: controller.signal,
          }),
        ]);

        if (controller.signal.aborted) return;

        const [movieRes, tvRes] = settled;
        setMovieProviders(
          movieRes.status === "fulfilled"
            ? sortProvidersByPriority(movieRes.value?.results || [])
            : []
        );
        setTvProviders(
          tvRes.status === "fulfilled"
            ? sortProvidersByPriority(tvRes.value?.results || [])
            : []
        );

        const failed = settled.filter((s) => s.status === "rejected");
        if (failed.length === settled.length) {
          setError(
            failed[0].reason?.message || "Failed to load watch providers"
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load watch providers");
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
