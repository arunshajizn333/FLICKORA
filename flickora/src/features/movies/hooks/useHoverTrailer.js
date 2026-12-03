import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { tmdbFetch } from "../../../shared/api/tmdbClient";
import { pickBestYouTubeVideo } from "../utils/trailerUtils";
import { cacheTrailerVideo } from "../state/moviesSlice";

const useHoverTrailer = (movieId, enabled = false) => {
  const dispatch = useDispatch();
  const cachedTrailer = useSelector((store) =>
    movieId ? store.movies?.trailerVideosById?.[movieId] : undefined
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled || !movieId || cachedTrailer !== undefined) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchTrailer = async () => {
      setLoading(true);
      try {
        const json = await tmdbFetch(`/movie/${movieId}/videos`, {
          signal: controller.signal,
        });
        const bestVideo = pickBestYouTubeVideo(json?.results || []);
        dispatch(cacheTrailerVideo({ movieId, video: bestVideo }));
      } catch (err) {
        if (err.name !== "AbortError") {
          dispatch(cacheTrailerVideo({ movieId, video: null }));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTrailer();

    return () => controller.abort();
  }, [movieId, enabled, cachedTrailer, dispatch]);

  return {
    trailerKey: cachedTrailer?.key || null,
    loading,
  };
};

export default useHoverTrailer;
