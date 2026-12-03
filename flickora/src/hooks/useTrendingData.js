import { useEffect, useState } from "react";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";

const fetchTrendingEndpoint = async (mediaType, timeWindow, signal) => {
  const res = await fetch(
    `${TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}`,
    {
      ...TMDB_API_OPTIONS,
      signal,
    }
  );

  if (!res.ok) {
    throw new Error(
      `TMDB trending ${mediaType} failed (${res.status} ${res.statusText})`
    );
  }

  const json = await res.json();
  return Array.isArray(json?.results) ? json.results : [];
};

const normalizeMediaItems = (items = []) =>
  items
    .filter((item) => item?.media_type !== "person")
    .map((item) => ({
      ...item,
      title: item.title || item.name || item.original_title || item.original_name,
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
        const [allRes, movieRes, tvRes, personRes] = await Promise.all([
          fetchTrendingEndpoint("all", validWindow, controller.signal),
          fetchTrendingEndpoint("movie", validWindow, controller.signal),
          fetchTrendingEndpoint("tv", validWindow, controller.signal),
          fetchTrendingEndpoint("person", validWindow, controller.signal),
        ]);

        setTrendingAll(normalizeMediaItems(allRes));
        setTrendingMovies(normalizeMediaItems(movieRes));
        setTrendingTv(normalizeMediaItems(tvRes));
        setTrendingPeople(personRes.filter((p) => p?.name));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load trending content");
          setTrendingAll([]);
          setTrendingMovies([]);
          setTrendingTv([]);
          setTrendingPeople([]);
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
