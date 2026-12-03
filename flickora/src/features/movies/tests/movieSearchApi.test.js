import getSearchedMovie, {
  clearSearchCache,
  getSearchedMoviesBatch,
} from "../api/movieSearchApi";

describe("getSearchedMovie", () => {
  beforeEach(() => {
    clearSearchCache();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("returns empty array for empty or non-string input without fetching", async () => {
    await expect(getSearchedMovie("")).resolves.toEqual([]);
    await expect(getSearchedMovie("   ")).resolves.toEqual([]);
    await expect(getSearchedMovie(null)).resolves.toEqual([]);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("calls TMDB /search/movie endpoint with encoded query and caches result", async () => {
    const mockResults = [{ id: 1, title: "Shaun of the Dead" }];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ results: mockResults }),
    });

    const first = await getSearchedMovie("Shaun of the Dead");
    const second = await getSearchedMovie("  shaun of the dead ");

    expect(first).toEqual(mockResults);
    expect(second).toEqual(mockResults);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch.mock.calls[0][0]).toContain(
      "/search/movie?query=Shaun+of+the+Dead&include_adult=false&language=en-US&page=1"
    );
  });

  test("throws an error when TMDB responds with non-OK status", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      statusText: "Unauthorized",
    });

    await expect(getSearchedMovie("Inception")).rejects.toThrow(
      "TMDB request failed (401 Unauthorized)"
    );
  });

  test("getSearchedMoviesBatch resolves partial results when one lookup fails", async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [{ id: 10, title: "Inception" }] }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Server Error",
      });

    const batch = await getSearchedMoviesBatch(["Inception", "BrokenMovie"]);
    expect(batch[0]).toEqual({
      query: "Inception",
      results: [{ id: 10, title: "Inception" }],
      error: null,
    });
    expect(batch[1].query).toBe("BrokenMovie");
    expect(batch[1].results).toEqual([]);
    expect(batch[1].error).toBeInstanceOf(Error);
  });
});
