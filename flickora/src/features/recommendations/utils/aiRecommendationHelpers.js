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

export const getRequestedLanguages = (query) => {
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

export const scoreCandidate = (movie, targetTitle, requestedLanguages) => {
  let score = 0;
  const target = normalizeTitle(targetTitle);
  const title = normalizeTitle(movie?.title);
  const originalTitle = normalizeTitle(movie?.original_title);

  if (
    requestedLanguages.size > 0 &&
    requestedLanguages.has(movie?.original_language)
  ) {
    score += 1000;
  }
  if (target && (title === target || originalTitle === target)) {
    score += 500;
  } else if (
    target &&
    (title.startsWith(target) || originalTitle.startsWith(target))
  ) {
    score += 200;
  }
  if ((movie?.vote_count || 0) >= 20) {
    score += 100;
  }
  score += Math.min(movie?.popularity || 0, 100);
  return score;
};

export const rankAndFilterRecommendations = (
  searchedMovieResults,
  selectedTitle,
  requestedLanguages
) => {
  const seenIds = new Set();
  const visibleMovies = [];
  const primaryMatchedMovies = [];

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
      primaryMatchedMovies.push(ranked[0]);
    }

    for (const movie of ranked) {
      if (seenIds.has(movie.id)) continue;
      seenIds.add(movie.id);
      visibleMovies.push(movie);
    }
  }

  return { visibleMovies, primaryMatchedMovies };
};

export const pickSpotlightMovie = (
  primaryMatchedMovies,
  visibleMovies,
  fallbackMovie
) => {
  const candidates =
    primaryMatchedMovies.length > 0 ? primaryMatchedMovies : visibleMovies;
  if (candidates.length === 0) return fallbackMovie || null;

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
};
