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
import { TMDB_IMG_CDN_URL } from "../../utils/constants";
import MovieCards from "../Home/MovieCards";
import MovieCardShimmer from "../shimmers/MovieCardShimmer";

const LANGUAGE_KEYWORDS = {
  malayalam: "ml",
  hindi: "hi",
  tamil: "ta",
  telugu: "te",
  kannada: "kn",
  bengali: "bn",
  marathi: "mr",
  punjabi: "pa",
  korean: "ko",
  japanese: "ja",
  chinese: "zh",
  french: "fr",
  spanish: "es",
  german: "de",
  italian: "it",
  english: "en",
};

const normalizeTitle = (value) =>
  typeof value === "string"
    ? value.toLowerCase().replace(/[^a-z0-9]/g, "")
    : "";

const getRequestedLanguages = (query) => {
  const langs = new Set();
  if (typeof query !== "string") return langs;
  const lower = query.toLowerCase();
  for (const [keyword, code] of Object.entries(LANGUAGE_KEYWORDS)) {
    if (new RegExp(`\\b${keyword}\\b`, "i").test(lower)) {
      langs.add(code);
    }
  }
  return langs;
};

const scoreCandidate = (movie, targetTitle, requestedLanguages) => {
  let score = 0;
  const target = normalizeTitle(targetTitle);
  const title = normalizeTitle(movie?.title);
  const originalTitle = normalizeTitle(movie?.original_title);

  if (requestedLanguages.size > 0 && requestedLanguages.has(movie?.original_language)) {
    score += 1000;
  }
  if (target && (title === target || originalTitle === target)) {
    score += 500;
  } else if (target && (title.startsWith(target) || originalTitle.startsWith(target))) {
    score += 200;
  }
  if ((movie?.vote_count || 0) >= 20) {
    score += 100;
  }
  score += Math.min(movie?.popularity || 0, 100);
  return score;
};

const AiAssistantPage = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((store) => store.ai?.searchTerm);
  const recommendedTitles = useSelector(
    (store) => store.ai?.movieRecommendations || []
  );
  const searchedMovieResults = useSelector(
    (store) => store.ai?.searchedMovieResults || []
  );
  const nowPlayingMovies = useSelector(
    (store) => store.movies?.nowPlayingMovies || []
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

  const requestedLanguages = useMemo(
    () => getRequestedLanguages(searchTerm),
    [searchTerm]
  );

  const { visibleMovies, primaryMatchedMovies } = useMemo(() => {
    const seenIds = new Set();
    const merged = [];
    const primaryMatches = [];

    for (const group of searchedMovieResults) {
      if (selectedTitle && group?.query !== selectedTitle) continue;
      if (!Array.isArray(group?.results)) continue;

      const valid = group.results.filter(
        (movie) => movie?.id && movie?.poster_path
      );
      if (valid.length === 0) continue;

      const langFiltered =
        requestedLanguages.size > 0
          ? valid.filter((m) => requestedLanguages.has(m.original_language))
          : valid;
      const pool = langFiltered.length > 0 ? langFiltered : valid;

      const ranked = [...pool].sort(
        (a, b) =>
          scoreCandidate(b, group?.query, requestedLanguages) -
          scoreCandidate(a, group?.query, requestedLanguages)
      );

      if (ranked[0]) {
        primaryMatches.push(ranked[0]);
      }

      for (const movie of ranked) {
        if (seenIds.has(movie.id)) continue;
        seenIds.add(movie.id);
        merged.push(movie);
      }
    }

    return { visibleMovies: merged, primaryMatchedMovies: primaryMatches };
  }, [searchedMovieResults, selectedTitle, requestedLanguages]);

  const bestSearchedMovie = useMemo(() => {
    const candidates =
      primaryMatchedMovies.length > 0 ? primaryMatchedMovies : visibleMovies;
    if (candidates.length === 0) return null;

    return candidates.reduce((best, movie) => {
      const bestScore =
        typeof best?.vote_average === "number" ? best.vote_average : -1;
      const movieScore =
        typeof movie?.vote_average === "number" ? movie.vote_average : -1;
      if (movieScore > bestScore) return movie;
      if (
        movieScore === bestScore &&
        !best?.backdrop_path &&
        movie?.backdrop_path
      ) {
        return movie;
      }
      return best;
    }, candidates[0]);
  }, [primaryMatchedMovies, visibleMovies]);

  const spotlightMovie = bestSearchedMovie || nowPlayingMovies[0] || null;
  const spotlightYear = spotlightMovie?.release_date
    ? spotlightMovie.release_date.slice(0, 4)
    : null;
  const spotlightRating =
    typeof spotlightMovie?.vote_average === "number" &&
    spotlightMovie.vote_average > 0
      ? spotlightMovie.vote_average.toFixed(1)
      : null;
  const spotlightImage = spotlightMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${spotlightMovie.backdrop_path}`
    : spotlightMovie?.poster_path
    ? `${TMDB_IMG_CDN_URL}${spotlightMovie.poster_path}`
    : null;

  return (
    <div className="min-h-[calc(100vh-72px)] w-full bg-[#0b0c0e] text-[#f4f4f5] overflow-x-clip">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-9">
        {/* Top Two-Column Split: Search Box + Recommended Spotlight */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Left: AI Search Box */}
          <div className="lg:col-span-6 bg-[#141518] border border-[#24262b] rounded-xl p-4 sm:p-6 lg:p-7 flex flex-col justify-center space-y-4 sm:space-y-5">
            <div>
              <h1 className="font-cinema text-3xl sm:text-4xl text-[#f4f4f5] leading-[1.1] tracking-normal">
                {t.aiPage.title}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
                {t.aiPage.description}
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <input
                name="search"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.aiSearchPlaceholder}
                required
                className="flex-1 bg-[#0b0c0e] text-xs sm:text-sm text-[#f4f4f5] placeholder-[#6b7280] rounded-md px-3.5 py-2.5 border border-[#24262b] focus:outline-none focus:border-[#4b5563] transition-colors"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2.5 rounded-md bg-[#f4f4f5] hover:bg-white text-[#0b0c0e] text-xs sm:text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer shrink-0"
              >
                {isLoading ? "Searching…" : t.aiPage.buttonLabel}
              </button>
            </form>

            {/* Matte Prompt Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {t.aiPage.recommendations.map((topic) => {
                const isSelected = searchTerm === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleSuggestionClick(topic)}
                    disabled={isLoading}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer disabled:opacity-50 ${
                      isSelected
                        ? "bg-[#1a1c20] border-[#e85d3f] text-[#f4f4f5]"
                        : "bg-[#1a1c20] hover:bg-[#202227] border-[#24262b] hover:border-[#4b5563] text-[#d1d5db] hover:text-[#f4f4f5]"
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
                className="bg-[#1f1214] border border-[#e85d3f]/40 text-[#fca5a5] text-xs sm:text-sm px-4 py-3 rounded-md"
              >
                {error}
              </div>
            )}
          </div>

          {/* Right: Recommended Film Spotlight */}
          <div className="lg:col-span-6 bg-[#141518] border border-[#24262b] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9ca3af]">
                {visibleMovies.length > 0 ? "Recommended film" : "Featured pick"}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f]" />
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1 animate-pulse">
                <div className="sm:col-span-6 aspect-video rounded-lg bg-[#24262b]" />
                <div className="sm:col-span-6 space-y-3">
                  <div className="h-5 w-3/4 bg-[#24262b] rounded" />
                  <div className="h-3 w-1/3 bg-[#24262b] rounded" />
                  <div className="h-3 w-full bg-[#24262b] rounded" />
                  <div className="h-3 w-5/6 bg-[#24262b] rounded" />
                  <div className="h-8 w-32 bg-[#24262b] rounded-md pt-2" />
                </div>
              </div>
            ) : spotlightMovie ? (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1">
                <div className="sm:col-span-6 aspect-video rounded-lg overflow-hidden bg-[#0b0c0e] border border-[#24262b]">
                  {spotlightImage && (
                    <img
                      src={spotlightImage}
                      alt={spotlightMovie.title || spotlightMovie.original_title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="sm:col-span-6 flex flex-col justify-between space-y-2.5">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#f4f4f5] leading-snug line-clamp-2">
                      {spotlightMovie.title || spotlightMovie.original_title}
                    </h2>
                    {(spotlightYear || spotlightRating) && (
                      <div className="flex items-center gap-2 text-xs text-[#9ca3af] mt-1">
                        {spotlightYear && <span>{spotlightYear}</span>}
                        {spotlightYear && spotlightRating && <span>·</span>}
                        {spotlightRating && (
                          <span className="inline-flex items-center gap-1 text-[#f4f4f5]">
                            <span className="text-[#e85d3f]">★</span>
                            <span>{spotlightRating}</span>
                          </span>
                        )}
                      </div>
                    )}
                    <p className="mt-2 text-xs text-[#d1d5db] leading-relaxed line-clamp-3">
                      {spotlightMovie.overview}
                    </p>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 bg-[#1a1c20] hover:bg-[#202227] text-[#f4f4f5] text-xs font-medium px-3.5 py-2 rounded-md border border-[#24262b] hover:border-[#4b5563] transition-colors cursor-pointer"
                    >
                      <span>+</span>
                      <span>{t.home.addToWatchlist}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-[#24262b] py-10 text-xs text-[#6b7280]">
                {t.aiPage.description}
              </div>
            )}
          </div>
        </section>

        {/* Full-Width Film Screening Shelf */}
        <section className="space-y-6">
          {/* Underline Title Filter Tabs */}
          {!isLoading && recommendedTitles.length > 0 && (
            <div className="border-b border-[#24262b] pb-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-x-4 sm:gap-x-5 gap-y-2 overflow-x-auto no-scrollbar max-w-full">
                <button
                  type="button"
                  onClick={() => setSelectedTitle(null)}
                  className={`text-xs sm:text-sm pb-3 -mb-3.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedTitle === null
                      ? "border-[#e85d3f] text-[#f4f4f5] font-semibold"
                      : "border-transparent text-[#9ca3af] hover:text-[#f4f4f5]"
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
                      className={`text-xs sm:text-sm pb-3 -mb-3.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? "border-[#e85d3f] text-[#f4f4f5] font-semibold"
                          : "border-transparent text-[#9ca3af] hover:text-[#f4f4f5]"
                      }`}
                    >
                      {title}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-[#9ca3af] shrink-0">
                {visibleMovies.length}{" "}
                {visibleMovies.length === 1 ? "film" : "films"}
              </span>
            </div>
          )}

          {/* Loading Shimmers */}
          {isLoading && (
            <div className="flex flex-wrap gap-3.5 sm:gap-4 md:gap-5 justify-center">
              {Array.from({ length: 8 }).map((_, idx) => (
                <MovieCardShimmer key={idx} />
              ))}
            </div>
          )}

          {/* Movie Posters Grid */}
          {!isLoading && visibleMovies.length > 0 && (
            <div className="flex flex-wrap gap-3.5 sm:gap-4 md:gap-5 justify-center">
              {visibleMovies.map((movie) => (
                <MovieCards
                  key={movie.id}
                  posterPath={movie.poster_path}
                  title={movie.title || movie.original_title}
                  rating={movie.vote_average}
                  showMetaBelow
                />
              ))}
            </div>
          )}

          {/* Quiet Idle State */}
          {!isLoading &&
            recommendedTitles.length === 0 &&
            visibleMovies.length === 0 && (
              <div className="border border-dashed border-[#24262b] bg-[#141518]/50 rounded-xl px-6 py-16 text-center">
                <p className="font-cinema text-2xl text-[#f4f4f5]">
                  {t.aiPage.title}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#9ca3af] max-w-md mx-auto">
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
