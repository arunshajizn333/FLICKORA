import React, { useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../../utils/constants";

const ProviderCard = ({ provider }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-purple-400/40 transition-all duration-200 p-3 flex items-center gap-3">
      <div className="w-11 h-11 rounded-lg overflow-hidden bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0">
        {provider.logo_path && !imgError ? (
          <img
            src={`${TMDB_IMG_CDN_URL}${provider.logo_path}`}
            alt={provider.provider_name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-sm font-semibold text-zinc-300">
            {provider.provider_name?.[0]?.toUpperCase() || "?"}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          title={provider.provider_name}
          className="text-xs sm:text-sm font-semibold text-white truncate"
        >
          {provider.provider_name}
        </p>
        {typeof provider.display_priority === "number" && (
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Priority #{provider.display_priority}
          </p>
        )}
      </div>
    </div>
  );
};

const ProviderDirectoryGrid = ({ title, subtitle, providers }) => {
  if (!providers?.length) return null;

  return (
    <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h2 className="font-semibold text-2xl sm:text-[28px] text-white tracking-normal">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
          )}
        </div>
        <span className="text-xs text-zinc-400">
          {providers.length} {providers.length === 1 ? "provider" : "providers"}
        </span>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.provider_id ?? provider.provider_name}
            provider={provider}
          />
        ))}
      </div>
    </section>
  );
};

export default ProviderDirectoryGrid;
