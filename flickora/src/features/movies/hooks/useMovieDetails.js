import { useContext, useEffect, useState } from "react";
import { ReactReduxContext } from "react-redux";
import { tmdbFetch } from "../../../shared/api/tmdbClient";
import { cacheMovieDetails } from "../state/moviesSlice";

const useMovieDetails = (movieId) => {
  const reduxContext = useContext(ReactReduxContext);
  const store = reduxContext?.store;
  const cachedDetails = movieId
    ? store?.getState()?.movies?.movieDetailsById?.[movieId]
    : undefined;

  const [movieDetails, setMovieDetails] = useState(cachedDetails ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) {
      setMovieDetails(null);
      setLoading(false);
      setError(null);
      return;
    }

    const cached = store?.getState()?.movies?.movieDetailsById?.[movieId];
    if (cached !== undefined) {
      setMovieDetails(cached);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const json = await tmdbFetch(`/movie/${movieId}`, {
          signal: controller.signal,
        });
        setMovieDetails(json);
        store?.dispatch(cacheMovieDetails({ movieId, details: json }));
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
  }, [movieId, store]);

  return { movieDetails, loading, error };
};

export default useMovieDetails;
