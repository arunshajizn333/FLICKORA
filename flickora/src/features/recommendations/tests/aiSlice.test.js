import aiReducer, {
  addMovieRecommendations,
  addSearchedMovieResults,
  addSearchTerm,
  clearAiState,
  setLastCompletedQuery,
} from "../state/aiSlice";

describe("aiSlice", () => {
  test("returns initial state with null searchTerm and empty arrays", () => {
    const state = aiReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      searchTerm: null,
      lastCompletedQuery: null,
      movieRecommendations: [],
      searchedMovieResults: [],
    });
  });

  test("addSearchTerm updates searchTerm", () => {
    const state = aiReducer(undefined, addSearchTerm("thriller"));
    expect(state.searchTerm).toBe("thriller");
  });

  test("addMovieRecommendations stores recommended movie titles", () => {
    const titles = ["Inception", "Interstellar", "Memento"];
    const state = aiReducer(undefined, addMovieRecommendations(titles));
    expect(state.movieRecommendations).toEqual(titles);
  });

  test("addSearchedMovieResults stores TMDB search result groups", () => {
    const results = [
      { query: "Inception", results: [{ id: 1, title: "Inception" }], error: null },
    ];
    const state = aiReducer(undefined, addSearchedMovieResults(results));
    expect(state.searchedMovieResults).toEqual(results);
  });

  test("clearAiState resets search, recommendations, and results", () => {
    let state = aiReducer(undefined, addSearchTerm("thriller"));
    state = aiReducer(state, setLastCompletedQuery("thriller"));
    state = aiReducer(state, addMovieRecommendations(["Se7en"]));
    state = aiReducer(state, clearAiState());

    expect(state).toEqual({
      searchTerm: null,
      lastCompletedQuery: null,
      movieRecommendations: [],
      searchedMovieResults: [],
    });
  });
});
