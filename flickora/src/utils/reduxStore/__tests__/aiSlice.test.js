import aiReducer, {
  addMovieRecommendations,
  addSearchedMovieResults,
  addSearchTerm,
} from "../aiSlice";

describe("aiSlice", () => {
  test("returns initial state with null searchTerm and empty arrays", () => {
    const state = aiReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      searchTerm: null,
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
});
