import React, { useMemo, useState } from "react";
import useWatchProvidersDirectory from "../hooks/useWatchProvidersDirectory";
import ProviderDirectoryGrid from "../components/WatchProviders/ProviderDirectoryGrid";
import WatchProvidersShimmer from "../components/shimmers/WatchProvidersShimmer";

const MEDIA_FILTERS = [
  { id: "all", label: "All" },
  { id: "movie", label: "Movie Providers" },
  { id: "tv", label: "TV Providers" },
];

const WatchProvidersPage = () => {
  const [region, setRegion] = useState("IN");
  const [mediaFilter, setMediaFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { regions, movieProviders, tvProviders, loading, error } =
    useWatchProvidersDirectory(region);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMovies = useMemo(() => {
    if (!normalizedQuery) return movieProviders;
    return movieProviders.filter((p) =>
      p.provider_name?.toLowerCase().includes(normalizedQuery)
    );
  }, [movieProviders, normalizedQuery]);

  const filteredTv = useMemo(() => {
    if (!normalizedQuery) return tvProviders;
    return tvProviders.filter((p) =>
      p.provider_name?.toLowerCase().includes(normalizedQuery)
    );
  }, [tvProviders, normalizedQuery]);

  const showMovies = mediaFilter === "all" || mediaFilter === "movie";
  const showTv = mediaFilter === "all" || mediaFilter === "tv";
  const hasVisibleResults =
    (showMovies && filteredMovies.length > 0) ||
    (showTv && filteredTv.length > 0);

  return (
    <main className="min-h-screen w-full bg-[#0b0c0e] text-[#f4f4f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header & Filters */}
        <section className="rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4 sm:px-6 sm:py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="font-cinema text-3xl sm:text-4xl text-white tracking-normal">
                Watch Providers
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Explore streaming, rental, and purchase platforms available by
                region for movies and TV shows.
              </p>
            </div>

            {/* Region Selector */}
            <div className="flex flex-wrap items-center gap-2.5">
              <label
                htmlFor="region-select"
                className="text-xs font-medium text-zinc-400"
              >
                Region:
              </label>
              <select
                id="region-select"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="bg-[#141518] text-xs sm:text-sm text-white border border-white/15 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-400/60"
              >
                {regions.length > 0 ? (
                  regions.map((r) => (
                    <option key={r.iso_3166_1} value={r.iso_3166_1}>
                      {r.english_name} ({r.iso_3166_1})
                    </option>
                  ))
                ) : (
                  <>
                    <option value="IN">India (IN)</option>
                    <option value="US">United States (US)</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-white/[0.07]">
            {/* Media Type Filter */}
            <div className="inline-flex rounded-lg bg-white/[0.04] border border-white/10 p-0.5 self-start">
              {MEDIA_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setMediaFilter(filter.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                    mediaFilter === filter.id
                      ? "bg-[#e85d3f] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Search Providers */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter providers (e.g. Netflix, Prime)..."
              aria-label="Filter watch providers"
              className="w-full sm:w-72 bg-[#141518] text-xs sm:text-sm text-white placeholder-zinc-500 rounded-lg px-3.5 py-2 border border-white/10 focus:outline-none focus:border-purple-400/50"
            />
          </div>
        </section>

        {/* Error State */}
        {error && (
          <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
            <p className="text-xs sm:text-sm text-red-400">{error}</p>
          </section>
        )}

        {/* Loading Shimmer */}
        {loading && (
          <div className="space-y-5">
            <WatchProvidersShimmer />
            <WatchProvidersShimmer />
          </div>
        )}

        {/* Provider Grids */}
        {!loading && !error && hasVisibleResults && (
          <div className="space-y-6">
            {showMovies && (
              <ProviderDirectoryGrid
                title="Movie Providers"
                subtitle={`Streaming & digital platforms for movies in ${region}`}
                providers={filteredMovies}
              />
            )}

            {showTv && (
              <ProviderDirectoryGrid
                title="TV Providers"
                subtitle={`Streaming & digital platforms for TV series in ${region}`}
                providers={filteredTv}
              />
            )}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && !hasVisibleResults && (
          <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-6 text-center">
            <h2 className="text-base font-semibold text-white">
              No matching providers found
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Try a different search term or switch the region above.
            </p>
          </section>
        )}
      </div>
    </main>
  );
};

export default WatchProvidersPage;
