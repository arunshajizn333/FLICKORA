import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useHeaderSearch from "../../../hooks/useHeaderSearch";
import { TMDB_IMG_CDN_URL } from "../../../utils/constants";

const HeaderSearch = ({ placeholder, className = "", onSelectResult }) => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const { query, setQuery, results, loading, isOpen, setIsOpen, clearSearch } =
    useHeaderSearch();

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [setIsOpen]);

  const showDropdown = isOpen && query.trim().length >= 2;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative flex items-center">
        <svg
          className="w-4 h-4 text-[#6b7280] absolute left-3.5 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder={placeholder}
          aria-label="Search movies"
          className="w-full bg-[#141518] text-xs sm:text-sm text-[#f4f4f5] placeholder-[#6b7280] rounded-md pl-9 pr-7 py-2 border border-[#24262b] focus:outline-none focus:border-[#4b5563] transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="absolute right-2.5 text-[#6b7280] hover:text-[#f4f4f5] text-xs cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 mt-2 bg-[#141518] border border-[#24262b] rounded-lg shadow-2xl overflow-hidden z-50">
          {loading && (
            <p className="px-3.5 py-3 text-xs text-[#9ca3af]">Searching...</p>
          )}

          {!loading && results.length === 0 && (
            <p className="px-3.5 py-3 text-xs text-[#9ca3af]">
              No movies found for &ldquo;{query.trim()}&rdquo;
            </p>
          )}

          {!loading &&
            results.map((movie) => {
              const year = movie.release_date ? movie.release_date.slice(0, 4) : "";
              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => {
                    clearSearch();
                    if (onSelectResult) onSelectResult();
                    navigate(`/MovieDetails/${movie.id}`);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-[#1a1c20] transition-colors cursor-pointer"
                >
                  {movie.poster_path ? (
                    <img
                      src={`${TMDB_IMG_CDN_URL}${movie.poster_path}`}
                      alt={movie.title}
                      className="w-8 h-12 rounded object-cover shrink-0 bg-[#0b0c0e]"
                    />
                  ) : (
                    <div className="w-8 h-12 rounded bg-[#0b0c0e] border border-[#24262b] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#f4f4f5] truncate">
                      {movie.title}
                    </p>
                    <p className="text-[11px] text-[#9ca3af]">
                      {year || "Movie"}
                      {typeof movie.vote_average === "number" &&
                      movie.vote_average > 0
                        ? ` • ★ ${movie.vote_average.toFixed(1)}`
                        : ""}
                    </p>
                  </div>
                </button>
              );
            })}
        </div>
      )}
    </div>
  );
};

export default HeaderSearch;
