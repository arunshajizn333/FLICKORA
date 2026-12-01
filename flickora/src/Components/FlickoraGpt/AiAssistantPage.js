import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "../../utils/languageConstants";
import getMovieRecommendations from "../../hooks/getMovieRecommendations";
import { getSearchedMoviesBatch } from "../../hooks/getSearchedMovie";
import {
  addMovieRecommendations,
  addSearchedMovieResults,
  addSearchTerm,
} from "../../utils/reduxStore/aiSlice";
import MovieCards from "../Home/MovieCards";
import MovieCardShimmer from "../shimmers/MovieCardShimmer";

const AiAssistantPage = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((store) => store.ai?.searchTerm);
  const recommendedTitles = useSelector(
    (store) => store.ai?.movieRecommendations || []
  );
  const searchedMovieResults = useSelector(
    (store) => store.ai?.searchedMovieResults || []
  );
  const pageLanguage = useSelector(
    (store) => store.userSetting?.userLanguage || "en"
  );
  const t = lang[pageLanguage] || lang.en;

  const [inputValue, setInputValue] = useState(searchTerm || "");
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const activeControllerRef = useRef(null);

  const runSearch = useCallback(
    async (query, externalSignal) => {
      const trimmed = typeof query === "string" ? query.trim() : "";
      if (!trimmed) return;

      if (activeControllerRef.current) {
        activeControllerRef.current.abort();
      }
      const controller = new AbortController();
      activeControllerRef.current = controller;

      const onExternalAbort = () => controller.abort();
      if (externalSignal) {
        externalSignal.addEventListener("abort", onExternalAbort, { once: true });
      }

      setError("");
      setSelectedTitle(null);
      setIsLoading(true);

      try {
        const titles = await getMovieRecommendations(trimmed);
        if (controller.signal.aborted) return;

        dispatch(addMovieRecommendations(titles));

        if (titles.length === 0) {
          dispatch(addSearchedMovieResults([]));
          return;
        }

        const batch = await getSearchedMoviesBatch(titles, {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        const cleanResults = batch.map(({ query: title, results }) => ({
          query: title,
          results,
        }));
        dispatch(addSearchedMovieResults(cleanResults));
      } catch (err) {
        if (err?.name === "AbortError" || controller.signal.aborted) return;
        setError("Couldn’t load movie recommendations. Please try again.");
      } finally {
        if (externalSignal) {
          externalSignal.removeEventListener("abort", onExternalAbort);
        }
        if (activeControllerRef.current === controller) {
          activeControllerRef.current = null;
        }
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [dispatch]
  );

  useEffect(() => {
    if (!searchTerm) return;
    setInputValue(searchTerm);

    const controller = new AbortController();
    runSearch(searchTerm, controller.signal);

    return () => {
      controller.abort();
    };
  }, [searchTerm, runSearch]);

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    if (trimmed === searchTerm) {
      runSearch(trimmed);
    } else {
      dispatch(addSearchTerm(trimmed));
    }
  };

  const handleSuggestionClick = (topic) => {
    setInputValue(topic);
    if (topic === searchTerm) {
      runSearch(topic);
    } else {
      dispatch(addSearchTerm(topic));
    }
  };

  const visibleMovies = useMemo(() => {
    const seenIds = new Set();
    const merged = [];

    for (const group of searchedMovieResults) {
      if (selectedTitle && group?.query !== selectedTitle) continue;
      if (!Array.isArray(group?.results)) continue;

      for (const movie of group.results) {
        if (!movie?.id || !movie?.poster_path || seenIds.has(movie.id)) continue;
        seenIds.add(movie.id);
        merged.push(movie);
      }
    }

    return merged;
  }, [searchedMovieResults, selectedTitle]);

  return (
    <div className="min-h-[calc(100vh-72px)] w-full bg-[#0b0e14] text-[#f1f5f9] overflow-x-clip">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-10">
        {/* Top Centered Search Section */}
        <section className="max-w-2xl mx-auto text-center space-y-6">
          <div>
            <h1 className="font-cinema text-3xl sm:text-5xl text-[#f1f5f9] leading-[1.08] tracking-normal">
              {t.aiPage.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#94a3b8] max-w-xl mx-auto leading-relaxed">
              {t.aiPage.description}
            </p>
          </div>

          {/* Understated Search Form */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-b border-[#1e2430] focus-within:border-[#0ea5e9] pb-2 transition-colors"
          >
            <input
              name="search"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.aiSearchPlaceholder}
              required
              className="flex-1 bg-transparent text-sm sm:text-base text-[#f1f5f9] placeholder-[#64748b] py-2 px-1 focus:outline-none text-left"
            />

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 rounded-md bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] hover:from-[#38bdf8] hover:to-[#0ea5e9] text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 shadow-[0_4px_16px_rgba(2,132,199,0.3)]"
            >
              {isLoading ? "Searching…" : t.aiPage.buttonLabel}
            </button>
          </form>

          {/* Subtle Inline Prompt Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
            {t.aiPage.recommendations.map((topic) => {
              const isSelected = searchTerm === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleSuggestionClick(topic)}
                  disabled={isLoading}
                  className={`text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-50 border-b pb-0.5 ${
                    isSelected
                      ? "text-[#38bdf8] border-[#0ea5e9] font-medium"
                      : "text-[#94a3b8] hover:text-[#f1f5f9] border-transparent hover:border-[#2d3646]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {error && (
            <div
              role="alert"
              className="bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs sm:text-sm px-4 py-3 rounded-md text-left"
            >
              {error}
            </div>
          )}
        </section>

        {/* Full-Width Film Screening Shelf */}
        <section className="space-y-6">
            {/* Underline Title Filter Tabs */}
            {!isLoading && recommendedTitles.length > 0 && (
              <div className="border-b border-[#1e2430] pb-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTitle(null)}
                    className={`text-xs sm:text-sm pb-1 border-b-2 transition-colors cursor-pointer ${
                      selectedTitle === null
                        ? "border-[#0ea5e9] text-[#f1f5f9] font-medium"
                        : "border-transparent text-[#64748b] hover:text-[#f1f5f9]"
                    }`}
                  >
                    {t.aiPage.allResults}
                  </button>

                  {recommendedTitles.map((title) => {
                    const isSelected = selectedTitle === title;
                    return (
                      <button
                        key={title}
                        type="button"
                        onClick={() =>
                          setSelectedTitle((prev) =>
                            prev === title ? null : title
                          )
                        }
                        className={`text-xs sm:text-sm pb-1 border-b-2 transition-colors cursor-pointer ${
                          isSelected
                            ? "border-[#0ea5e9] text-[#f1f5f9] font-medium"
                            : "border-transparent text-[#64748b] hover:text-[#f1f5f9]"
                        }`}
                      >
                        {title}
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs text-[#64748b]">
                  {visibleMovies.length}{" "}
                  {visibleMovies.length === 1 ? "film" : "films"}
                </span>
              </div>
            )}

            {/* Loading Shimmers */}
            {isLoading && (
              <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-5 justify-center sm:justify-start">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <MovieCardShimmer key={idx} />
                ))}
              </div>
            )}

            {/* Movie Posters Grid */}
            {!isLoading && visibleMovies.length > 0 && (
              <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-5 justify-center sm:justify-start">
                {visibleMovies.map((movie) => (
                  <MovieCards
                    key={movie.id}
                    posterPath={movie.poster_path}
                    title={movie.title || movie.original_title}
                    rating={movie.vote_average}
                  />
                ))}
              </div>
            )}

            {/* Quiet Idle State */}
            {!isLoading &&
              recommendedTitles.length === 0 &&
              visibleMovies.length === 0 && (
                <div className="border border-dashed border-[#1e2430] rounded-md px-6 py-16 text-center">
                  <p className="font-cinema text-2xl text-[#cbd5e1]">
                    {t.aiPage.title}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#64748b] max-w-md mx-auto">
                    {t.aiPage.description}
                  </p>
                </div>
              )}
          </section>
      </div>
    </div>
  );
};

export default AiAssistantPage;
