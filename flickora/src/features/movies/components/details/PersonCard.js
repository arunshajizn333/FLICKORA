import React, { useEffect, useState } from "react";
import { TMDB_IMG_CDN_URL } from "../../../../utils/constants";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";

const PersonCard = ({ name, role, profilePath }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profilePath]);

  return (
    <div className="shrink-0 w-24 sm:w-28 md:w-32 flex flex-col items-center text-center group">
      <div className="w-20 h-24 sm:w-24 sm:h-28 md:w-28 md:h-32 rounded-full overflow-hidden bg-zinc-900 border-2 border-white/10 group-hover:border-purple-400/70 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition duration-300 shadow-md flex items-center justify-center">
        {profilePath && !imgError ? (
          <img
            src={`${TMDB_IMG_CDN_URL}${profilePath}`}
            alt={name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
          />
        ) : (
          <span className="text-base sm:text-lg font-semibold text-zinc-400">
            {getInitials(name)}
          </span>
        )}
      </div>

      <p
        title={name}
        className="mt-2 text-xs sm:text-sm font-semibold text-white w-full truncate"
      >
        {name}
      </p>
      {role && (
        <p
          title={role}
          className="text-[11px] sm:text-xs text-zinc-400 w-full truncate"
        >
          {role}
        </p>
      )}
    </div>
  );
};

export default PersonCard;
