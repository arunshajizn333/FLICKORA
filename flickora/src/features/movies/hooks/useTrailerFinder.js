import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { tmdbFetch } from "../../../shared/api/tmdbClient";
import {
  checkYouTubeAvailability,
  prioritizeYouTubeVideos,
} from "../utils/trailerUtils";
import {
  addMovieLogo,
  addTrailerVideo,
  cacheMovieLogo,
  cacheTrailerVideo,
  setIsLogoLoading,
} from "../state/moviesSlice";

const MAX_CANDIDATES_TO_CHECK = 5;

const useTrailerFinder = (movieId) => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);
  const cachedLogo = useSelector((store) =>
    movieId ? store.movies?.movieLogosById?.[movieId] : undefined
  );
  const cachedTrailer = useSelector((store) =>
    movieId ? store.movies?.trailerVideosById?.[movieId] : undefined
  );

  // Fetch official movie logo independently
  useEffect(() => {
    if (!movieId) return;
    let isCancelled = false;

    const fetchLogo = async () => {
      if (cachedLogo !== undefined) {
        dispatch(addMovieLogo(cachedLogo));
        dispatch(setIsLogoLoading(false));
        return;
      }

      dispatch(setIsLogoLoading(true));
      dispatch(addMovieLogo(null));

      try {
        const json = await tmdbFetch(`/movie/${movieId}/images`, {
          params: { include_image_language: "en,null" },
        });
        if (isCancelled) return;

        const logos = json?.logos || [];
        const englishLogo =
          logos.find((logo) => logo.iso_639_1 === "en") || logos[0];
        const logoPath = englishLogo?.file_path || null;

        dispatch(addMovieLogo(logoPath));
        dispatch(cacheMovieLogo({ movieId, logo: logoPath }));
      } catch (err) {
        // Do not cache null on transient network error so future visits can retry
        if (!isCancelled) {
          console.error("Failed to fetch movie logo:", err);
          dispatch(addMovieLogo(null));
        }
      } finally {
        if (!isCancelled) {
          dispatch(setIsLogoLoading(false));
        }
      }
    };

    fetchLogo();
    return () => {
      isCancelled = true;
    };
  }, [movieId, cachedLogo, dispatch]);

  // Fetch and verify YouTube trailer independently
  useEffect(() => {
    if (!movieId) return;
    let isCancelled = false;

    const fetchTrailer = async () => {
      if (cachedTrailer !== undefined) {
        dispatch(addTrailerVideo(cachedTrailer));
        return;
      }

      dispatch(addTrailerVideo(null));

      try {
        const json = await tmdbFetch(`/movie/${movieId}/videos`);
        if (isCancelled) return;

        const prioritized = prioritizeYouTubeVideos(json?.results || []).slice(
          0,
          MAX_CANDIDATES_TO_CHECK
        );

        let validTrailer = null;
        let firstUnknown = null;

        for (const candidate of prioritized) {
          const status = await checkYouTubeAvailability(candidate.key);
          if (isCancelled) return;
          if (status === "valid") {
            validTrailer = candidate;
            break;
          }
          if (status === "unknown" && !firstUnknown) {
            firstUnknown = candidate;
          }
        }

        const selectedTrailer = validTrailer || firstUnknown || null;
        dispatch(addTrailerVideo(selectedTrailer));
        dispatch(cacheTrailerVideo({ movieId, video: selectedTrailer }));
      } catch (err) {
        // Do not cache null on transient network error
        if (!isCancelled) {
          console.error("Failed to fetch TMDB trailer:", err);
          dispatch(addTrailerVideo(null));
        }
      }
    };

    fetchTrailer();
    return () => {
      isCancelled = true;
    };
  }, [movieId, cachedTrailer, dispatch]);

  return trailerVideo;
};

export default useTrailerFinder;
