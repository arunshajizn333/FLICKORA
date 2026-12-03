import React, { useEffect, useRef, useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../utils/constants";
import MovieCardShimmer from "../shimmers/MovieCardShimmer";
import { useNavigate } from "react-router-dom";
import MovieHoverPopup from "./MovieHoverPopup";

const MovieCards = ({
  movieId,
  posterPath,
  backdropPath,
  title,
  overview,
  releaseDate,
  rating,
  allowNoPoster = false,
  variant = "poster",
  showMetaBelow = false,
}) => {
  const isLandscape = variant === "landscape";
  const imagePath = isLandscape ? backdropPath || posterPath : posterPath;
  const [isLoaded, setIsLoaded] = useState(!imagePath);
  const [anchorRect, setAnchorRect] = useState(null);

  const cardRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!anchorRect) return;

    const handleScroll = () => {
      setAnchorRect(null);
    };

    window.addEventListener("scroll", handleScroll, true);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, [anchorRect]);

  if (!imagePath && !allowNoPoster) return null;

  const handleClick = (id) => {
    setAnchorRect(null);
    navigate(`/MovieDetails/${id}`);
  };

  const clearTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (anchorRect) return;

    openTimerRef.current = setTimeout(() => {
      if (cardRef.current) {
        setAnchorRect(cardRef.current.getBoundingClientRect());
      }
    }, 260);
  };

  const handleMouseLeave = () => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setAnchorRect(null);
    }, 140);
  };

  const handlePopupEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const formattedRating =
    typeof rating === "number" && rating > 0 ? rating.toFixed(1) : null;

  const hoverPopup = anchorRect ? (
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

  if (isLandscape) {
    return (
      <>
        <div
          ref={cardRef}
          className="group w-[176px] sm:w-[220px] md:w-[248px] shrink-0 cursor-pointer"
          onClick={() => handleClick(movieId)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative aspect-video rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] group-hover:border-[#4b5563] transition-colors duration-200">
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
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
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
        className="group w-[122px] sm:w-[152px] md:w-[168px] shrink-0 cursor-pointer"
        onClick={() => handleClick(movieId)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] group-hover:border-[#4b5563] transition-all duration-200 group-hover:-translate-y-0.5">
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
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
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
