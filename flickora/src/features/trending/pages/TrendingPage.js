import React, { useState } from "react";
import useTrendingData from "../hooks/useTrendingData";
import MovieLists from "../../movies/components/MovieLists";
import PersonCard from "../../movies/components/details/PersonCard";
import MovieListShimmer from "../../../components/shimmers/MovieListShimmer";
import CastCrewShimmer from "../../../components/shimmers/CastCrewShimmer";

const CATEGORIES = [
  { id: "all", label: "All Sections" },
  { id: "movies", label: "Movies" },
  { id: "tv", label: "TV Shows" },
  { id: "people", label: "People" },
];

const TrendingPage = () => {
  const [timeWindow, setTimeWindow] = useState("day");
  const [activeCategory, setActiveCategory] = useState("all");

  const {
    trendingAll,
    trendingMovies,
    trendingTv,
    trendingPeople,
    loading,
    error,
  } = useTrendingData(timeWindow);

  const showAll = activeCategory === "all";

  return (
    <main className="min-h-screen w-full bg-[#0b0c0e] text-[#f4f4f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Page Header + Controls */}
        <section className="rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-semibold text-3xl sm:text-4xl text-white tracking-normal">
              Trending
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Discover what&apos;s popular across movies, TV shows, and talent{" "}
              {timeWindow === "day" ? "today" : "this week"}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Time Window Toggle */}
            <div className="inline-flex rounded-lg bg-white/[0.04] border border-white/10 p-0.5">
              <button
                type="button"
                onClick={() => setTimeWindow("day")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                  timeWindow === "day"
                    ? "bg-[#e85d3f] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setTimeWindow("week")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                  timeWindow === "week"
                    ? "bg-[#e85d3f] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                This Week
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-white text-black border-white"
                      : "bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
            <p className="text-xs sm:text-sm text-red-400">{error}</p>
          </section>
        )}

        {/* Loading Shimmers */}
        {loading && (
          <div className="space-y-6">
            <MovieListShimmer count={7} />
            <MovieListShimmer count={7} />
            <CastCrewShimmer />
          </div>
        )}

        {/* Content Sections */}
        {!loading && !error && (
          <div className="space-y-7 sm:space-y-9">
            {showAll && (
              <MovieLists
                title="Trending Across Everything"
                movies={trendingAll}
              />
            )}

            {(showAll || activeCategory === "movies") && (
              <MovieLists title="Trending Movies" movies={trendingMovies} />
            )}

            {(showAll || activeCategory === "tv") && (
              <MovieLists title="Trending TV Shows" movies={trendingTv} />
            )}

            {(showAll || activeCategory === "people") &&
              trendingPeople.length > 0 && (
                <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4 sm:px-5 sm:py-5">
                  <div className="flex items-baseline justify-between gap-3 mb-4">
                    <h2 className="font-semibold text-2xl sm:text-[28px] text-[#f4f4f5] tracking-normal">
                      Trending People
                    </h2>
                    <span className="text-xs text-zinc-400">
                      {trendingPeople.length} creators &amp; stars
                    </span>
                  </div>

                  <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-1 scroll-smooth no-scrollbar">
                    {trendingPeople.map((person) => (
                      <PersonCard
                        key={person.id}
                        name={person.name}
                        role={person.known_for_department}
                        profilePath={person.profile_path}
                      />
                    ))}
                  </div>
                </section>
              )}
          </div>
        )}
      </div>
    </main>
  );
};

export default TrendingPage;
