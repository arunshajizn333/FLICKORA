import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useWatchlist from "../../hooks/useWatchlist";
import MovieCards from "../Home/MovieCards";
import MovieCardShimmer from "../shimmers/MovieCardShimmer";
import lang from "../../utils/languageConstants";

const WatchlistSection = ({ sectionRef }) => {
  const navigate = useNavigate();
  const pageLanguage = useSelector(
    (store) => store.userSetting?.userLanguage || "en"
  );
  const t = lang[pageLanguage] || lang.en;
  const { items, loading, error, toggleWatchlist } = useWatchlist();

  return (
    <section
      id="watchlist"
      ref={sectionRef}
      className="space-y-5 scroll-mt-24"
    >
      <div className="rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-cinema text-2xl sm:text-3xl text-white tracking-normal">
              {t.nav.myWatchlist}
            </h2>
            {!loading && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e85d3f]/15 text-[#e85d3f] border border-[#e85d3f]/30">
                {items.length} {items.length === 1 ? "movie" : "movies"}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Movies you&apos;ve saved to watch later.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/Home")}
          className="self-start sm:self-auto px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#f4f4f5] transition cursor-pointer"
        >
          Browse Movies
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-[#0e1118]/90 border border-red-500/30 px-4 py-3 text-xs sm:text-sm text-red-400">
          {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {Array.from({ length: 10 }).map((_, idx) => (
            <MovieCardShimmer key={idx} className="!w-full" />
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="rounded-xl bg-[#0e1118]/60 border border-white/10 px-6 py-12 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-full bg-[#e85d3f]/10 border border-[#e85d3f]/30 flex items-center justify-center text-[#e85d3f]">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Your watchlist is empty
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
              Save movies you want to watch later by clicking &ldquo;Add to
              Watchlist&rdquo; on any movie or hover preview.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/Home")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#e85d3f] hover:bg-[#d94e31] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            Discover Movies
          </button>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {items.map((movie) => (
            <div key={movie.id} className="relative group/watchlist-card">
              <div className="[&>div]:!w-full">
                <MovieCards
                  movieId={movie.id}
                  posterPath={movie.poster_path}
                  backdropPath={movie.backdrop_path}
                  title={movie.title}
                  overview={movie.overview}
                  releaseDate={movie.release_date}
                  rating={movie.vote_average}
                  allowNoPoster
                  showMetaBelow
                />
              </div>
              <button
                type="button"
                onClick={() => toggleWatchlist(movie)}
                aria-label={`Remove ${movie.title || "movie"} from watchlist`}
                title="Remove from Watchlist"
                className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/75 hover:bg-[#e85d3f] border border-white/20 text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover/watchlist-card:opacity-100 transition cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default WatchlistSection;
