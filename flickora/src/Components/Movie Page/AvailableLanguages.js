import React, { useEffect, useState } from "react";
import useGetMovieLang from "../../hooks/useGetMovieLang";

const AvailableLanguages = ({ movieId, limit = 9 }) => {
  const [showAll, setShowAll] = useState(false);
  const { movieTranslations: languages, loading, error } = useGetMovieLang(movieId);

  useEffect(() => {
    setShowAll(false);
  }, [movieId]);

  if (loading) {
    return (
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="h-3 w-32 rounded bg-[#24262b] animate-pulse mb-2.5" />
        <div className="flex flex-wrap gap-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-6 w-16 rounded-md bg-[#141518] border border-[#24262b] animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-4 pt-4 border-t border-white/10">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-[#9ca3af] mb-1.5">
          Available Languages
        </h3>
        <p className="text-xs text-[#9ca3af]">
          Unable to load available languages right now.
        </p>
      </div>
    );
  }

  if (!Array.isArray(languages) || languages.length === 0) return null;

  const hasOverflow = languages.length > limit;
  const visibleLanguages = showAll ? languages : languages.slice(0, limit);
  const remainingCount = languages.length - limit;

  return (
    <div className="mt-4 pt-4 border-t border-white/10">
      <h3 className="text-xs uppercase tracking-wider font-semibold text-[#9ca3af] mb-2.5">
        Available Languages
      </h3>

      <div className="flex flex-wrap items-center gap-2">
        {visibleLanguages.map((language) => (
          <span
            key={language}
            className="px-2.5 py-1 rounded-md bg-[#141518] border border-[#24262b] text-xs font-medium text-[#d1d5db]"
          >
            {language}
          </span>
        ))}

        {hasOverflow && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-2.5 py-1 rounded-md bg-[#1d9bf0]/15 border border-[#1d9bf0]/40 text-xs font-semibold text-[#1d9bf0] hover:bg-[#1d9bf0]/25 transition-colors cursor-pointer"
          >
            {showAll ? "Show less" : `+${remainingCount}`}
          </button>
        )}
      </div>
    </div>
  );
};

export default AvailableLanguages;