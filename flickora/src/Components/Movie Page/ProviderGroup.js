import React from "react";
import { TMDB_IMG_CDN_URL } from "../../utils/constants";

const ProviderGroup = ({ title, subtitle, providers }) => {
  if (!providers?.length) return null;

  return (
    <div className="flex-1 min-w-[210px] rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex flex-col justify-between gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
          {title}
        </h3>
        {subtitle && (
          <span className="text-[11px] text-zinc-400">{subtitle}</span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {providers.map((provider) => (
          <div
            key={provider.provider_id}
            title={provider.provider_name}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 hover:border-white/25 transition"
          >
            <img
              src={`${TMDB_IMG_CDN_URL}${provider.logo_path}`}
              alt={provider.provider_name}
              className="w-6 h-6 rounded-md object-cover shrink-0"
            />
            <span className="text-xs font-medium text-zinc-200 whitespace-nowrap">
              {provider.provider_name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProviderGroup;
