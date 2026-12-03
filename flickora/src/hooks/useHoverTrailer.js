import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";
import { cacheTrailerVideo } from "../utils/reduxStore/moviesSlice";

const pickBestYouTubeVideo = (videos = []) => {
  const ytVideos = videos.filter((v) => v.site === "YouTube" && v.key);
  return (
    ytVideos.find((v) => v.type === "Trailer") ||
    ytVideos.find((v) => v.type === "Teaser") ||
    ytVideos[0] ||
    null
  );
};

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
        const res = await fetch(`${TMDB_BASE_URL}/movie/${movieId}/videos`, {
          ...TMDB_API_OPTIONS,
          signal: controller.signal,
        });

        if (!res.ok) {
          dispatch(cacheTrailerVideo({ movieId, video: null }));
          return;
        }

        const json = await res.json();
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
