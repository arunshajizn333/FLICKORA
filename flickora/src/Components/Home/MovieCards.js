import React, { useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../utils/constants";
import MovieCardShimmer from "../shimmers/MovieCardShimmer";

const MovieCards = ({ posterPath, title, rating, allowNoPoster = false }) => {
  const [isLoaded, setIsLoaded] = useState(!posterPath);

  if (!posterPath && !allowNoPoster) return null;

  const formattedRating =
    typeof rating === "number" && rating > 0 ? rating.toFixed(1) : null;

  return (
    <div className="group relative w-[132px] sm:w-44 md:w-48 shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-[#131720] border border-[#1e2430] hover:border-[#0ea5e9]/70 transition-colors duration-300 shadow-lg cursor-pointer">
      {!isLoaded && (
        <MovieCardShimmer className="absolute inset-0 !w-full !h-full !border-0" />
      )}

      {posterPath ? (
        <img
          src={`${TMDB_IMG_CDN_URL}${posterPath}`}
          alt={title || "Movie poster"}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#131720]">
          <span className="text-xs sm:text-sm font-semibold text-[#f1f5f9] line-clamp-3">
            {title || "Untitled"}
          </span>
          {formattedRating && (
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-amber-400 font-medium">
              ★ {formattedRating}
            </span>
          )}
        </div>
      )}

      {/* Title & rating overlay (visible on touch/mobile, hover-revealed on sm+) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-3">
        {title && (
          <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
            {title}
          </p>
        )}
        {formattedRating && (
          <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-400 font-medium">
            ★ {formattedRating}
          </span>
        )}
      </div>
    </div>
  );
};

export default MovieCards;
