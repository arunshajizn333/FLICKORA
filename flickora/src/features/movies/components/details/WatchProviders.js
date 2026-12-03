import React from "react";
import useGetMoviePageData from "../../hooks/useMoviePageData";
import WatchProvidersShimmer from "../../../../components/shimmers/WatchProvidersShimmer";
import ProviderGroup from "./ProviderGroup";

const CUSTOM_PLATFORMS = [
  { name: "flikhub", url: "https://flikhub.net/" },
  { name: "cinegram", url: "https://cinegram.tv/home" },
  { name: "streamex", url: "https://www.streamex.hn/" },
];

const WatchProviders = ({ movieId }) => {
  const { data, loading, error } = useGetMoviePageData(movieId, "watchProvider");  

  if (loading) return <WatchProvidersShimmer />;

  if (error) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
        <p className="text-xs sm:text-sm text-red-400">{error}</p>
      </section>
    );
  }

  const regionData =
    data?.results?.IN ||
    data?.results?.US ||
    Object.values(data?.results || {})[0];

  const hasProviders = Boolean(
    regionData &&
      (regionData.free?.length ||
        regionData.ads?.length ||
        regionData.flatrate?.length ||
        regionData.rent?.length ||
        regionData.buy?.length)
  );

  if (!movieId || !hasProviders) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.6}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              No watch providers available
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Streaming, rental, and purchase options haven&apos;t been listed for this title yet.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
      {/* Compact top header */}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-3">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          Where to watch
        </h2>
        <p className="text-xs text-zinc-400">
          Stream, rent, or buy across your favorite platforms.
        </p>
      </div>

      {/* Responsive full-width horizontal cards */}
      <div className="flex flex-wrap gap-2.5">
        <ProviderGroup
          title="Free"
          subtitle="No cost"
          providers={regionData.free}
        />
        <ProviderGroup
          title="Free with Ads"
          subtitle="Ad-supported"
          providers={regionData.ads}
        />
        <ProviderGroup
          title="Subscription"
          subtitle="Included"
          providers={regionData.flatrate}
        />
        <ProviderGroup
          title="Rent"
          subtitle="Digital rental"
          providers={regionData.rent}
        />
        <ProviderGroup
          title="Buy"
          subtitle="Digital purchase"
          providers={regionData.buy}
        />

        <div className="flex-1 min-w-[210px] rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex flex-col justify-between gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
              Other Platforms
            </h3>
            <span className="text-[11px] text-zinc-400">External</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CUSTOM_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 hover:border-purple-400/50 hover:bg-zinc-800 text-xs font-medium text-zinc-200 hover:text-white capitalize transition"
              >
                <span>{platform.name}</span>
                <span className="text-zinc-500 text-[11px]" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchProviders;
