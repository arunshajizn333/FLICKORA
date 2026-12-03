import React, { useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../../../utils/constants";

const ProviderLogo = ({ logoPath, name }) => {
  const [imgError, setImgError] = useState(false);

  if (!logoPath || imgError) {
    return (
      <span className="w-6 h-6 rounded-md bg-zinc-800 border border-white/10 flex items-center justify-center text-[10px] font-semibold text-zinc-300 shrink-0">
        {name?.[0]?.toUpperCase() || "?"}
      </span>
    );
  }

  return (
    <img
      src={`${TMDB_IMG_CDN_URL}${logoPath}`}
      alt={name}
      loading="lazy"
      onError={() => setImgError(true)}
      className="w-6 h-6 rounded-md object-cover shrink-0"
    />
  );
};

const ProviderGroup = ({ title, subtitle, providers }) => {
  if (!providers?.length) return null;

  return (
    <div className="flex-1 min-w-[200px] sm:min-w-[210px] rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex flex-col justify-between gap-2">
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
            key={provider.provider_id ?? provider.provider_name}
            title={provider.provider_name}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 hover:border-white/25 transition"
          >
            <ProviderLogo
              logoPath={provider.logo_path}
              name={provider.provider_name}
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
