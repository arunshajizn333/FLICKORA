import React from "react";
import { useNavigate } from "react-router-dom";
import { TMDB_IMG_CDN_URL } from "../../../utils/constants";
import useWatchlist from "../../watchlist/hooks/useWatchlist";

const AiSpotlightCard = ({ t, spotlightMovie, hasResults, isLoading }) => {
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(spotlightMovie?.id);

  const spotlightYear = spotlightMovie?.release_date
    ? spotlightMovie.release_date.slice(0, 4)
    : null;
  const spotlightRating =
    typeof spotlightMovie?.vote_average === "number" &&
    spotlightMovie.vote_average > 0
      ? spotlightMovie.vote_average.toFixed(1)
      : null;
  const spotlightImage = spotlightMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${spotlightMovie.backdrop_path}`
    : spotlightMovie?.poster_path
    ? `${TMDB_IMG_CDN_URL}${spotlightMovie.poster_path}`
    : null;

  return (
    <div className="lg:col-span-6 bg-[#141518] border border-[#24262b] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9ca3af]">
          {hasResults ? "Recommended film" : "Featured pick"}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f]" />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1 animate-pulse">
          <div className="sm:col-span-6 aspect-video rounded-lg bg-[#24262b]" />
          <div className="sm:col-span-6 space-y-3">
            <div className="h-5 w-3/4 bg-[#24262b] rounded" />
            <div className="h-3 w-1/3 bg-[#24262b] rounded" />
            <div className="h-3 w-full bg-[#24262b] rounded" />
            <div className="h-3 w-5/6 bg-[#24262b] rounded" />
            <div className="h-8 w-32 bg-[#24262b] rounded-md pt-2" />
          </div>
        </div>
      ) : spotlightMovie ? (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1">
          <div
            onClick={() =>
              spotlightMovie.id && navigate(`/MovieDetails/${spotlightMovie.id}`)
            }
            className="sm:col-span-6 aspect-video rounded-lg overflow-hidden bg-[#0b0c0e] border border-[#24262b] cursor-pointer"
          >
            {spotlightImage && (
              <img
                src={spotlightImage}
                alt={spotlightMovie.title || spotlightMovie.original_title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="sm:col-span-6 flex flex-col justify-between space-y-2.5">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#f4f4f5] leading-snug line-clamp-2">
                {spotlightMovie.title || spotlightMovie.original_title}
              </h2>
              {(spotlightYear || spotlightRating) && (
                <div className="flex items-center gap-2 text-xs text-[#9ca3af] mt-1">
                  {spotlightYear && <span>{spotlightYear}</span>}
                  {spotlightYear && spotlightRating && <span>·</span>}
                  {spotlightRating && (
                    <span className="inline-flex items-center gap-1 text-[#f4f4f5]">
                      <span className="text-[#e85d3f]">★</span>
                      <span>{spotlightRating}</span>
                    </span>
                  )}
                </div>
              )}
              <p className="mt-2 text-xs text-[#d1d5db] leading-relaxed line-clamp-3">
                {spotlightMovie.overview}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleWatchlist(spotlightMovie)}
                aria-pressed={inWatchlist}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-md border transition-colors cursor-pointer ${
                  inWatchlist
                    ? "bg-[#e85d3f]/15 hover:bg-[#e85d3f]/25 text-[#f4f4f5] border-[#e85d3f]/60"
                    : "bg-[#1a1c20] hover:bg-[#202227] text-[#f4f4f5] border-[#24262b] hover:border-[#4b5563]"
                }`}
              >
                <span>{inWatchlist ? "✓" : "+"}</span>
                <span>
                  {inWatchlist
                    ? t.home.inWatchlist || "In Watchlist"
                    : t.home.addToWatchlist}
                </span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-[#24262b] py-10 text-xs text-[#6b7280]">
          {t.aiPage.description}
        </div>
      )}
    </div>
  );
};

export default AiSpotlightCard;
