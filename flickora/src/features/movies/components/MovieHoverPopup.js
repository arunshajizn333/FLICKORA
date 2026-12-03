import React, { useState } from "react";
import { createPortal } from "react-dom";
import useHoverTrailer from "../hooks/useHoverTrailer";
import useWatchlist from "../../watchlist/hooks/useWatchlist";

const POPUP_WIDTH = 320;
const POPUP_ESTIMATED_HEIGHT = 310;
const VIEWPORT_PADDING = 12;

const MovieHoverPopup = ({
  movieId,
  title,
  overview,
  rating,
  releaseDate,
  backdropPath,
  posterPath,
  anchorRect,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
}) => {
  const [muted, setMuted] = useState(true);
  const { trailerKey, loading } = useHoverTrailer(movieId, Boolean(anchorRect));
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movieId);

  if (!anchorRect || typeof document === "undefined") return null;

  const fallbackImage = backdropPath || posterPath;
  const releaseYear = releaseDate ? releaseDate.slice(0, 4) : null;
  const formattedRating =
    typeof rating === "number" && rating > 0 ? rating.toFixed(1) : null;

  const scrollX = window.scrollX || window.pageXOffset || 0;
  const scrollY = window.scrollY || window.pageYOffset || 0;

  const popupWidth = Math.min(POPUP_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2);
  const centerLeft = anchorRect.left + anchorRect.width / 2 - popupWidth / 2;
  const clampedViewportLeft = Math.max(
    VIEWPORT_PADDING,
    Math.min(centerLeft, window.innerWidth - popupWidth - VIEWPORT_PADDING)
  );
  const centerTop =
    anchorRect.top + anchorRect.height / 2 - POPUP_ESTIMATED_HEIGHT / 2;
  const clampedViewportTop = Math.max(
    VIEWPORT_PADDING,
    Math.min(
      centerTop,
      window.innerHeight - POPUP_ESTIMATED_HEIGHT - VIEWPORT_PADDING
    )
  );

  return createPortal(
    <div
      role="dialog"
      aria-label={`${title || "Movie"} preview`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: "absolute",
        top: `${clampedViewportTop + scrollY}px`,
        left: `${clampedViewportLeft + scrollX}px`,
        width: `${popupWidth}px`,
      }}
      className="z-50 rounded-xl overflow-hidden bg-[#141518] border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.85)] text-[#f4f4f5] animate-[fadeIn_160ms_ease-out]"
    >
      {/* Compact 16:9 trailer / backdrop preview */}
      <div
        onClick={onNavigate}
        className="relative aspect-video w-full bg-black overflow-hidden cursor-pointer"
      >
        {fallbackImage && (
          <img
            src={`https://image.tmdb.org/t/p/w500${fallbackImage}`}
            alt={title || "Movie preview"}
            className="w-full h-full object-cover"
          />
        )}

        {trailerKey && (
          <iframe
            title={`${title || "Movie"} trailer`}
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=${
              muted ? 1 : 0
            }&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=${trailerKey}`}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 w-full h-full pointer-events-none scale-[1.12]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141518] via-transparent to-black/25" />

        {loading && !trailerKey && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/60 text-[10px] text-zinc-300 backdrop-blur-sm">
            Loading trailer...
          </span>
        )}

        {trailerKey && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMuted((prev) => !prev);
            }}
            aria-label={muted ? "Unmute trailer" : "Mute trailer"}
            className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-black/65 hover:bg-black/90 border border-white/25 text-white flex items-center justify-center transition"
          >
            {muted ? (
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
              </svg>
            )}
          </button>
        )}

        {title && (
          <p className="pointer-events-none absolute bottom-2 left-2.5 right-10 text-xs font-bold text-white truncate drop-shadow">
            {title}
          </p>
        )}
      </div>

      {/* Compact action + info body */}
      <div className="p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onNavigate}
              aria-label={`Open ${title || "movie"} details`}
              className="w-7 h-7 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWatchlist({
                  id: movieId,
                  title,
                  overview,
                  release_date: releaseDate,
                  vote_average: rating,
                  poster_path: posterPath,
                  backdrop_path: backdropPath,
                });
              }}
              aria-label={
                inWatchlist
                  ? `Remove ${title || "movie"} from watchlist`
                  : `Add ${title || "movie"} to watchlist`
              }
              aria-pressed={inWatchlist}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition ${
                inWatchlist
                  ? "bg-[#e85d3f]/20 border-[#e85d3f] text-[#e85d3f] hover:bg-[#e85d3f]/30"
                  : "bg-white/[0.06] hover:bg-white/[0.15] border-white/25 text-white"
              }`}
            >
              {inWatchlist ? (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              )}
            </button>

            <div className="flex items-center gap-1.5 text-[11px] text-zinc-300 font-medium pl-1">
              {releaseYear && <span>{releaseYear}</span>}
              {releaseYear && formattedRating && (
                <span className="text-zinc-600">•</span>
              )}
              {formattedRating && (
                <span className="inline-flex items-center gap-0.5 text-amber-300">
                  ★ {formattedRating}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onNavigate}
            aria-label="More info"
            className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/20 text-white flex items-center justify-center transition"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {overview && (
          <p className="text-[11px] leading-snug text-zinc-300 line-clamp-2">
            {overview}
          </p>
        )}
      </div>
    </div>,
    document.body
  );
};

export default MovieHoverPopup;
