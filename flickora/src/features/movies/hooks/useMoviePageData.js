import { useContext, useEffect, useState } from "react";
import { ReactReduxContext } from "react-redux";
import { tmdbFetch } from "../../../shared/api/tmdbClient";
import { cacheMovieSection } from "../state/moviesSlice";

const ENDPOINTS = {
  watchProvider: "/watch/providers",
  cast: "/credits",
  similarMovies: "/recommendations",
  reviews: "/reviews",
  translations: "/translations",
};

const useMoviePageData = (movieId, action) => {
  const reduxContext = useContext(ReactReduxContext);
  const store = reduxContext?.store;
  const endpoint = ENDPOINTS[action];
  const cacheKey = movieId && action ? `${movieId}:${action}` : null;
  const initialCached = cacheKey
    ? store?.getState()?.movies?.movieSectionByKey?.[cacheKey]
    : undefined;

  const [data, setData] = useState(initialCached ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId || !endpoint) {
      setData(null);
      setLoading(false);
      setError(!endpoint && action ? `Unknown action: "${action}"` : null);
      return;
    }

    const cached = cacheKey
      ? store?.getState()?.movies?.movieSectionByKey?.[cacheKey]
      : undefined;
    if (cached !== undefined) {
      setData(cached);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchMoviePageData = async () => {
      setLoading(true);
      setError(null);

      try {
        const json = await tmdbFetch(`/movie/${movieId}${endpoint}`, {
          signal: controller.signal,
        });
        setData(json);
        store?.dispatch(cacheMovieSection({ key: cacheKey, data: json }));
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
  }, [movieId, action, endpoint, cacheKey, store]);

  return { data, loading, error };
};

export default useMoviePageData;
