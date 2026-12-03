import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import getMovieRecommendations from "../api/recommendationsApi";
import { getSearchedMoviesBatch } from "../../movies/api/movieSearchApi";
import {
  addMovieRecommendations,
  addSearchedMovieResults,
  addSearchTerm,
  setLastCompletedQuery,
} from "../state/aiSlice";
import {
  getRequestedLanguages,
  pickSpotlightMovie,
  rankAndFilterRecommendations,
} from "../utils/aiRecommendationHelpers";

const useAiAssistantSearch = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((store) => store.ai?.searchTerm);
  const lastCompletedQuery = useSelector(
    (store) => store.ai?.lastCompletedQuery
  );
  const recommendedTitles = useSelector(
    (store) => store.ai?.movieRecommendations || []
  );
  const searchedMovieResults = useSelector(
    (store) => store.ai?.searchedMovieResults || []
  );
  const nowPlayingMovies = useSelector(
    (store) => store.movies?.nowPlayingMovies || []
  );

  const [inputValue, setInputValue] = useState(searchTerm || "");
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const activeControllerRef = useRef(null);

  const runSearch = useCallback(
    async (query, externalSignal) => {
      const trimmed = typeof query === "string" ? query.trim().slice(0, 300) : "";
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
        const titles = await getMovieRecommendations(trimmed, {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        dispatch(addMovieRecommendations(titles));

        if (titles.length === 0) {
          dispatch(addSearchedMovieResults([]));
          dispatch(setLastCompletedQuery(trimmed));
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
        dispatch(setLastCompletedQuery(trimmed));
      } catch (err) {
        if (err?.name === "AbortError" || controller.signal.aborted) return;
        setError(
          err?.message || "Couldn’t load movie recommendations. Please try again."
        );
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

    // Reuse cached results in Redux when navigating back to an already-completed prompt
    if (
      lastCompletedQuery &&
      lastCompletedQuery === searchTerm.trim() &&
      searchedMovieResults.length > 0
    ) {
      return;
    }

    const controller = new AbortController();
    runSearch(searchTerm, controller.signal);

    return () => {
      controller.abort();
    };
  }, [searchTerm, lastCompletedQuery, searchedMovieResults.length, runSearch]);

  const submitQuery = (rawQuery) => {
    const trimmed =
      typeof rawQuery === "string" ? rawQuery.trim().slice(0, 300) : "";
    if (!trimmed || isLoading) return;

    if (trimmed === searchTerm) {
      if (lastCompletedQuery !== trimmed) {
        runSearch(trimmed);
      }
    } else {
      dispatch(addSearchTerm(trimmed));
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    submitQuery(inputValue);
  };

  const handleSuggestionClick = (topic) => {
    setInputValue(topic);
    submitQuery(topic);
  };

  const handleRegenerate = () => {
    if (!searchTerm || isLoading) return;
    runSearch(searchTerm);
  };

  const requestedLanguages = useMemo(
    () => getRequestedLanguages(searchTerm),
    [searchTerm]
  );

  const { visibleMovies, primaryMatchedMovies } = useMemo(
    () =>
      rankAndFilterRecommendations(
        searchedMovieResults,
        selectedTitle,
        requestedLanguages
      ),
    [searchedMovieResults, selectedTitle, requestedLanguages]
  );

  const spotlightMovie = useMemo(
    () =>
      pickSpotlightMovie(
        primaryMatchedMovies,
        visibleMovies,
        nowPlayingMovies[0]
      ),
    [primaryMatchedMovies, visibleMovies, nowPlayingMovies]
  );

  return {
    searchTerm,
    lastCompletedQuery,
    recommendedTitles,
    inputValue,
    setInputValue,
    selectedTitle,
    setSelectedTitle,
    error,
    isLoading,
    visibleMovies,
    spotlightMovie,
    handleSearch,
    handleSuggestionClick,
    handleRegenerate,
  };
};

export default useAiAssistantSearch;
