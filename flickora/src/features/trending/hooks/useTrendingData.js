import { useEffect, useState } from "react";
import { tmdbFetch } from "../../../shared/api/tmdbClient";

const normalizeMediaItems = (items = []) =>
  items
    .filter((item) => item?.media_type !== "person")
    .map((item) => ({
      ...item,
      title:
        item.title || item.name || item.original_title || item.original_name,
      release_date: item.release_date || item.first_air_date || "",
    }));

const useTrendingData = (timeWindow = "day") => {
  const [trendingAll, setTrendingAll] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingTv, setTrendingTv] = useState([]);
  const [trendingPeople, setTrendingPeople] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const validWindow = timeWindow === "week" ? "week" : "day";
    const controller = new AbortController();

    const loadAllTrending = async () => {
      setLoading(true);
      setError(null);

      try {
        const endpoints = ["all", "movie", "tv", "person"];
        const settled = await Promise.allSettled(
          endpoints.map((mediaType) =>
            tmdbFetch(`/trending/${mediaType}/${validWindow}`, {
              signal: controller.signal,
            })
          )
        );

        if (controller.signal.aborted) return;

        const [allRes, movieRes, tvRes, personRes] = settled;
        const getResults = (entry) =>
          entry.status === "fulfilled" && Array.isArray(entry.value?.results)
            ? entry.value.results
            : [];

        setTrendingAll(normalizeMediaItems(getResults(allRes)));
        setTrendingMovies(normalizeMediaItems(getResults(movieRes)));
        setTrendingTv(normalizeMediaItems(getResults(tvRes)));
        setTrendingPeople(getResults(personRes).filter((p) => p?.name));

        const failed = settled.filter((s) => s.status === "rejected");
        if (failed.length === settled.length) {
          setError(
            failed[0].reason?.message || "Failed to load trending content"
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load trending content");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadAllTrending();

    return () => controller.abort();
  }, [timeWindow]);

  return {
    trendingAll,
    trendingMovies,
    trendingTv,
    trendingPeople,
    loading,
    error,
  };
};

export default useTrendingData;
