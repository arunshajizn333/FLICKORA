import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../utils/constants";
import {
  addMovieLogo,
  addTrailerVideo,
  cacheMovieLogo,
  cacheTrailerVideo,
  setIsLogoLoading,
} from "../utils/reduxStore/moviesSlice.js";

const checkYouTubeAvailability = async (key) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${key}`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);
    if (!res.ok) return "unavailable";
    const json = await res.json();
    return json?.error ? "unavailable" : "valid";
  } catch {
    clearTimeout(timeoutId);
    return "unknown";
  }
};

const useTrailerFinder = (movieId) => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);
  const cachedLogo = useSelector((store) =>
    movieId ? store.movies?.movieLogosById?.[movieId] : undefined
  );
  const cachedTrailer = useSelector((store) =>
    movieId ? store.movies?.trailerVideosById?.[movieId] : undefined
  );

  useEffect(() => {
    if (!movieId) return;
    let isCancelled = false;

    // Fetch official movie logo only if not already cached in Redux
    const fetchLogo = async () => {
      if (cachedLogo !== undefined) {
        dispatch(addMovieLogo(cachedLogo));
        dispatch(setIsLogoLoading(false));
        return;
      }

      dispatch(setIsLogoLoading(true));
      dispatch(addMovieLogo(null));

      try {
        const res = await fetch(
          `${TMDB_BASE_URL}/movie/${movieId}/images?include_image_language=en,null`,
          TMDB_API_OPTIONS
        );
        if (!res.ok) {
          if (!isCancelled) {
            dispatch(addMovieLogo(null));
            dispatch(cacheMovieLogo({ movieId, logo: null }));
          }
          return;
        }
        const json = await res.json();
        if (isCancelled) return;

        const logos = json?.logos || [];
        const englishLogo =
          logos.find((logo) => logo.iso_639_1 === "en") || logos[0];
        const logoPath = englishLogo?.file_path || null;

        dispatch(addMovieLogo(logoPath));
        dispatch(cacheMovieLogo({ movieId, logo: logoPath }));
      } catch (err) {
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

    // Fetch and validate YouTube trailer only if not already cached in Redux
    const fetchTrailer = async () => {
      if (cachedTrailer !== undefined) {
        dispatch(addTrailerVideo(cachedTrailer));
        return;
      }

      dispatch(addTrailerVideo(null));

      try {
        const res = await fetch(
          `${TMDB_BASE_URL}/movie/${movieId}/videos`,
          TMDB_API_OPTIONS
        );
        if (!res.ok) {
          if (!isCancelled) {
            dispatch(addTrailerVideo(null));
            dispatch(cacheTrailerVideo({ movieId, video: null }));
          }
          return;
        }
        const json = await res.json();
        if (isCancelled) return;

        const ytVideos = (json?.results || []).filter(
          (v) => v.site === "YouTube" && v.key
        );
        const prioritized = [
          ...ytVideos.filter((v) => v.type === "Trailer"),
          ...ytVideos.filter((v) => v.type === "Teaser"),
          ...ytVideos.filter(
            (v) => v.type !== "Trailer" && v.type !== "Teaser"
          ),
        ];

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

        // If noembed confirmed one, use it; if noembed was unreachable, let YT.Player try firstUnknown
        const selectedTrailer = validTrailer || firstUnknown || null;
        dispatch(addTrailerVideo(selectedTrailer));
        dispatch(cacheTrailerVideo({ movieId, video: selectedTrailer }));
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to fetch TMDB trailer:", err);
          dispatch(addTrailerVideo(null));
        }
      }
    };

    fetchLogo();
    fetchTrailer();

    return () => {
      isCancelled = true;
    };
  }, [movieId, cachedLogo, cachedTrailer, dispatch]);

  return trailerVideo;
};

export default useTrailerFinder;
