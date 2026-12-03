import React from "react";
import MovieCards from "../../movies/components/MovieCard";
import MovieCardShimmer from "../../../components/shimmers/MovieCardShimmer";

const AiResultsShelf = ({
  t,
  isLoading,
  recommendedTitles,
  selectedTitle,
  onSelectTitle,
  visibleMovies,
}) => {
  if (!isLoading && recommendedTitles.length === 0 && visibleMovies.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6">
      {!isLoading && recommendedTitles.length > 0 && (
        <div className="border-b border-[#24262b] pb-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-x-4 sm:gap-x-5 gap-y-2 overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => onSelectTitle(null)}
              className={`text-xs sm:text-sm pb-3 -mb-3.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedTitle === null
                  ? "border-[#e85d3f] text-[#f4f4f5] font-semibold"
                  : "border-transparent text-[#9ca3af] hover:text-[#f4f4f5]"
              }`}
            >
              {t.aiPage.allResults}
            </button>

            {recommendedTitles.map((title) => {
              const isSelected = selectedTitle === title;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() =>
                    onSelectTitle((prev) => (prev === title ? null : title))
                  }
                  className={`text-xs sm:text-sm pb-3 -mb-3.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "border-[#e85d3f] text-[#f4f4f5] font-semibold"
                      : "border-transparent text-[#9ca3af] hover:text-[#f4f4f5]"
                  }`}
                >
                  {title}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#9ca3af] shrink-0">
            {visibleMovies.length}{" "}
            {visibleMovies.length === 1 ? "film" : "films"}
          </span>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-wrap gap-3.5 sm:gap-4 md:gap-5 justify-center">
          {Array.from({ length: 8 }).map((_, idx) => (
            <MovieCardShimmer key={idx} />
          ))}
        </div>
      )}

      {!isLoading && visibleMovies.length > 0 && (
        <div className="flex flex-wrap gap-3.5 sm:gap-4 md:gap-5 justify-center">
          {visibleMovies.map((movie) => (
            <MovieCards
              key={movie.id}
              movieId={movie.id}
              posterPath={movie.poster_path}
              backdropPath={movie.backdrop_path}
              title={movie.title || movie.original_title}
              overview={movie.overview}
              releaseDate={movie.release_date}
              rating={movie.vote_average}
              showMetaBelow
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default AiResultsShelf;
