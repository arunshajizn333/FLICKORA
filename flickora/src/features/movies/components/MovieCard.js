import React, { useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../../utils/constants";
import MovieCardShimmer from "../../../components/shimmers/MovieCardShimmer";
import { useNavigate } from "react-router-dom";
import MovieHoverPopup from "./MovieHoverPopup";
import useCardHoverPreview from "../hooks/useCardHoverPreview";

const MovieCards = ({
  movieId,
  posterPath,
  backdropPath,
  title,
  overview,
  releaseDate,
  rating,
  mediaType = "movie",
  allowNoPoster = false,
  variant = "poster",
  showMetaBelow = false,
}) => {
  const isTv = mediaType === "tv";
  const isLandscape = variant === "landscape";
  const imagePath = isLandscape ? backdropPath || posterPath : posterPath;
  const [isLoaded, setIsLoaded] = useState(!imagePath);
  const navigate = useNavigate();

  const {
    cardRef,
    anchorRect,
    handleMouseEnter,
    handleMouseLeave,
    handlePopupEnter,
    closePreview,
  } = useCardHoverPreview(isTv);

  if (!imagePath && !allowNoPoster) return null;

  const handleClick = (id) => {
    closePreview();
    navigate(`/MovieDetails/${id}`);
  };

  const formattedRating =
    typeof rating === "number" && rating > 0 ? rating.toFixed(1) : null;

  const hoverPopup =
    !isTv && anchorRect ? (
      <MovieHoverPopup
        movieId={movieId}
        title={title}
        overview={overview}
        rating={rating}
        releaseDate={releaseDate}
        backdropPath={backdropPath}
        posterPath={posterPath}
        anchorRect={anchorRect}
        onMouseEnter={handlePopupEnter}
        onMouseLeave={handleMouseLeave}
        onNavigate={() => handleClick(movieId)}
      />
    ) : null;

  const tvBadge = isTv ? (
    <span className="pointer-events-none absolute top-2 left-2 right-2 z-10 px-2 py-0.5 rounded bg-black/80 border border-white/15 text-[10px] font-medium text-zinc-200 text-center truncate">
      TV show details coming soon
    </span>
  ) : null;

  if (isLandscape) {
    return (
      <>
        <div
          ref={cardRef}
          className={`group w-[176px] sm:w-[220px] md:w-[248px] shrink-0 ${
            isTv ? "cursor-default" : "cursor-pointer"
          }`}
          onClick={isTv ? undefined : () => handleClick(movieId)}
          onMouseEnter={isTv ? undefined : handleMouseEnter}
          onMouseLeave={isTv ? undefined : handleMouseLeave}
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] ${
              isTv ? "" : "group-hover:border-[#4b5563] transition-colors duration-200"
            }`}
          >
            {tvBadge}
            {!isLoaded && (
              <MovieCardShimmer className="absolute inset-0 !w-full !h-full !aspect-video !border-0" />
            )}
            {imagePath ? (
              <img
                src={`https://image.tmdb.org/t/p/w780${imagePath}`}
                alt={title || "Movie still"}
                loading="lazy"
                onLoad={() => setIsLoaded(true)}
                onError={() => setIsLoaded(true)}
                className={`w-full h-full object-cover ${
                  isTv ? "" : "transition-transform duration-300 group-hover:scale-[1.03]"
                } ${isLoaded ? "opacity-100" : "opacity-0"}`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-3 text-center text-xs text-[#9ca3af]">
                {title || "Untitled"}
              </div>
            )}
          </div>
          {title && (
            <p className="mt-2 text-xs sm:text-sm font-medium text-[#f4f4f5] truncate">
              {title}
            </p>
          )}
        </div>
        {hoverPopup}
      </>
    );
  }

  return (
    <>
      <div
        ref={cardRef}
        className={`group w-[122px] sm:w-[152px] md:w-[168px] shrink-0 ${
          isTv ? "cursor-default" : "cursor-pointer"
        }`}
        onClick={isTv ? undefined : () => handleClick(movieId)}
        onMouseEnter={isTv ? undefined : handleMouseEnter}
        onMouseLeave={isTv ? undefined : handleMouseLeave}
      >
        <div
          className={`relative aspect-[2/3] rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] ${
            isTv
              ? ""
              : "group-hover:border-[#4b5563] transition-all duration-200 group-hover:-translate-y-0.5"
          }`}
        >
          {tvBadge}
          {!isLoaded && (
            <MovieCardShimmer className="absolute inset-0 !w-full !h-full !border-0" />
          )}

          {imagePath ? (
            <img
              src={`${TMDB_IMG_CDN_URL}${imagePath}`}
              alt={title || "Movie poster"}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setIsLoaded(true)}
              className={`w-full h-full object-cover ${
                isTv ? "" : "transition-transform duration-300 group-hover:scale-[1.03]"
              } ${isLoaded ? "opacity-100" : "opacity-0"}`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#141518]">
              <span className="text-xs sm:text-sm font-semibold text-[#f4f4f5] line-clamp-3">
                {title || "Untitled"}
              </span>
              {formattedRating && (
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#9ca3af] font-medium">
                  <span className="text-[#e85d3f]">★</span> {formattedRating}
                </span>
              )}
            </div>
          )}

          {!showMetaBelow && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e]/90 via-[#0b0c0e]/25 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-2.5 sm:p-3">
              {title && (
                <p className="text-xs sm:text-sm font-semibold text-[#f4f4f5] line-clamp-2 leading-snug">
                  {title}
                </p>
              )}
              {formattedRating && (
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#d1d5db] font-medium">
                  <span className="text-[#e85d3f]">★</span> {formattedRating}
                </span>
              )}
            </div>
          )}
        </div>

        {showMetaBelow && (title || formattedRating) && (
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-medium text-[#f4f4f5] truncate">
              {title}
            </p>
            {formattedRating && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#9ca3af] shrink-0">
                <span className="text-[#e85d3f]">★</span> {formattedRating}
              </span>
            )}
          </div>
        )}
      </div>
      {hoverPopup}
    </>
  );
};

export default MovieCards;
