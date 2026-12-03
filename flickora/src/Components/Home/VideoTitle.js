import React from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import lang from "../../utils/languageConstants";
import useWatchlist from "../../hooks/useWatchlist";

const VideoTitle = ({
  movieId,
  title,
  overview,
  releaseDate,
  rating,
  posterPath,
  backdropPath,
}) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movieId);
  const isMoviePage =
    pathname.toLowerCase().startsWith("/moviedetails/") ||
    pathname.toLowerCase().startsWith("/moviepage/");
  const movieLogo = useSelector((store) => store.movies?.movieLogo);
  const isLogoLoading = useSelector((store) => store.movies?.isLogoLoading);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || "en");
  const t = lang[pageLanguage] || lang.en;

  const releaseYear = releaseDate ? releaseDate.slice(0, 4) : null;
  const formattedRating =
    typeof rating === "number" && rating > 0 ? rating.toFixed(1) : null;

  return (
    <div className="relative z-10 flex flex-col justify-center items-center text-center sm:items-start sm:text-left h-full px-5 sm:px-14 md:px-16 pt-6 pb-14 sm:py-10 max-w-full select-none">
      <div className="max-w-md lg:max-w-lg flex flex-col items-center sm:items-start">
        {/* Featured Movie Label (hidden on mobile phones and on MoviePage) */}
        {!isMoviePage && (
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#141518]/80 border border-[#24262b] text-[11px] uppercase tracking-wider font-medium text-[#9ca3af] mb-3 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f]" />
            <span>{t.home.featuredMovie}</span>
          </div>
        )}

        {/* Shimmer while logo loads -> Official Movie Logo -> Fallback Title Text */}
        {isLogoLoading ? (
          <div className="h-10 sm:h-14 md:h-16 w-48 sm:w-64 bg-[#24262b] rounded-md animate-pulse" />
        ) : movieLogo ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movieLogo}`}
            alt={title}
            className="max-h-14 sm:max-h-20 md:max-h-24 w-auto max-w-[220px] sm:max-w-[300px] md:max-w-[340px] object-contain object-center sm:object-left drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] transition-opacity duration-500"
          />
        ) : (
          <h1 className="font-cinema text-2xl sm:text-4xl md:text-5xl text-[#f4f4f5] leading-tight">
            {title}
          </h1>
        )}

        {/* Metadata Row (Year • Rating ★) */}
        {(releaseYear || formattedRating) && (
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#d1d5db] font-medium mt-2.5">
            {releaseYear && <span>{releaseYear}</span>}
            {releaseYear && formattedRating && (
              <span className="text-[#6b7280]">•</span>
            )}
            {formattedRating && (
              <span className="inline-flex items-center gap-1 text-[#f4f4f5]">
                <span>{formattedRating}</span>
                <svg
                  className="w-3.5 h-3.5 text-[#e85d3f] fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </span>
            )}
          </div>
        )}

        {/* Movie Overview / Synopsis (hidden on mobile phones) */}
        <p className="hidden sm:block mt-2.5 text-xs sm:text-sm text-[#d1d5db] font-normal leading-relaxed line-clamp-2 max-w-md">
          {overview}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 mt-5">
          {!isMoviePage && (
            <button
              type="button"
              onClick={() => movieId && navigate(`/MovieDetails/${movieId}`)}
              className="group flex items-center justify-center gap-2 bg-[#f4f4f5] hover:bg-white text-[#0b0c0e] font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm transition-opacity cursor-pointer select-none"
            >
              <svg
                className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>{t.home.watchDetails}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              toggleWatchlist({
                id: movieId,
                title,
                overview,
                release_date: releaseDate,
                vote_average: rating,
                poster_path: posterPath,
                backdrop_path: backdropPath,
              })
            }
            aria-pressed={inWatchlist}
            className={`group flex items-center justify-center gap-2 font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm border transition-colors cursor-pointer select-none ${
              inWatchlist
                ? "bg-[#e85d3f]/15 hover:bg-[#e85d3f]/25 text-[#f4f4f5] border-[#e85d3f]/60"
                : "bg-[#141518]/90 hover:bg-[#1a1c20] text-[#f4f4f5] border-[#24262b] hover:border-[#4b5563]"
            }`}
          >
            {inWatchlist ? (
              <svg
                className="w-4 h-4 text-[#e85d3f] transition-transform group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 transition-transform group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            )}
            <span>
              {inWatchlist
                ? t.home.inWatchlist || "In Watchlist"
                : t.home.addToWatchlist}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
