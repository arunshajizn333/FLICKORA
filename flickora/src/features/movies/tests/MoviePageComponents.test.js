import React from "react";
import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import {
  cleanReviewContent,
  getInitials,
  resolveAvatarUrl,
} from "../hooks/useMovieReviews";
import useGetMovieDetails from "../hooks/useMovieDetails";
import VideoTitle from "../../home/components/VideoTitle";
import MovieLists from "../components/MovieLists";
import MovieReviews from "../components/details/MovieReviews";
import SimiliarMovies from "../components/details/SimilarMovies";
import TopContainer from "../components/details/TopContainer";

let mockPathname = "/Home";
const mockNavigate = jest.fn();

jest.mock("../../../shared/config/firebase", () => ({
  auth: { currentUser: null },
  db: {},
  googleProvider: {},
}));

jest.mock(
  "react-router-dom",
  () => ({
    useLocation: () => ({ pathname: mockPathname }),
    useNavigate: () => mockNavigate,
  }),
  { virtual: true }
);

const createMockStore = () =>
  configureStore({
    reducer: {
      movies: () => ({ movieLogo: null, isLogoLoading: false }),
      userSetting: () => ({ userLanguage: "en" }),
    },
  });

const TestDetailsHook = ({ movieId }) => {
  const { movieDetails, loading, error } = useGetMovieDetails(movieId);
  return (
    <div>
      <span data-testid="loading">{String(loading)}</span>
      <span data-testid="error">{error || ""}</span>
      <span data-testid="title">{movieDetails?.title || ""}</span>
    </div>
  );
};

describe("MoviePage hooks and components", () => {
  beforeEach(() => {
    mockPathname = "/Home";
    mockNavigate.mockReset();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("useMovieReviews helpers format initials, avatars, and markdown safely", () => {
    expect(getInitials("Daniel K.")).toBe("DK");
    expect(getInitials("")).toBe("?");
    expect(resolveAvatarUrl(null)).toBeNull();
    expect(resolveAvatarUrl("/https://gravatar.com/avatar/123")).toBe(
      "https://gravatar.com/avatar/123"
    );
    expect(resolveAvatarUrl("/abc.jpg")).toContain("/abc.jpg");
    expect(cleanReviewContent("**Great** [film](https://x.com)\n\nLoved it!")).toBe(
      "Great film Loved it!"
    );
  });

  test("useGetMovieDetails clears stale details on error and resets when movieId is empty", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, title: "Inception" }),
    });

    const { rerender } = render(<TestDetailsHook movieId="1" />);
    await waitFor(() =>
      expect(screen.getByTestId("title")).toHaveTextContent("Inception")
    );

    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Server Error",
    });

    rerender(<TestDetailsHook movieId="2" />);
    await waitFor(() =>
      expect(screen.getByTestId("error")).toHaveTextContent(
        "TMDB request failed (500 Server Error)"
      )
    );
    expect(screen.getByTestId("title")).toHaveTextContent("");

    rerender(<TestDetailsHook movieId="" />);
    expect(screen.getByTestId("error")).toHaveTextContent("");
    expect(screen.getByTestId("loading")).toHaveTextContent("false");
  });

  test("VideoTitle hides Featured Movie label on /MovieDetails/:id and /moviepage/:id", () => {
    const store = createMockStore();

    mockPathname = "/Home";
    const { rerender } = render(
      <Provider store={store}>
        <VideoTitle title="Interstellar" overview="Sci-fi" />
      </Provider>
    );
    expect(screen.getByText(/Featured Movie/i)).toBeInTheDocument();

    mockPathname = "/MovieDetails/157336";
    rerender(
      <Provider store={store}>
        <VideoTitle title="Interstellar" overview="Sci-fi" />
      </Provider>
    );
    expect(screen.queryByText(/Featured Movie/i)).not.toBeInTheDocument();

    mockPathname = "/moviepage/157336";
    rerender(
      <Provider store={store}>
        <VideoTitle title="Interstellar" overview="Sci-fi" />
      </Provider>
    );
    expect(screen.queryByText(/Featured Movie/i)).not.toBeInTheDocument();
  });

  test("MovieLists hides Explore link on /MovieDetails/:id and /moviepage/:id", () => {
    const movies = [
      { id: 10, title: "Dune", poster_path: "/dune.jpg", vote_average: 8.1 },
    ];

    mockPathname = "/Home";
    const { rerender } = render(
      <MovieLists title="Trending" movies={movies} />
    );
    expect(screen.getByText(/Explore/i)).toBeInTheDocument();

    mockPathname = "/MovieDetails/10";
    rerender(<MovieLists title="Similar Movies" movies={movies} />);
    expect(screen.queryByText(/Explore/i)).not.toBeInTheDocument();

    mockPathname = "/moviepage/10";
    rerender(<MovieLists title="Similar Movies" movies={movies} />);
    expect(screen.queryByText(/Explore/i)).not.toBeInTheDocument();
  });

  test("MovieReviews renders reviews safely including null author_details", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            id: "r1",
            author: "Daniel K.",
            content: "Stunning visuals.",
            author_details: { rating: 9, avatar_path: null },
          },
          {
            id: "r2",
            author: "Priya S.",
            content: "Moving performances.",
            author_details: null,
          },
          {
            id: "r3",
            author: "Alex M.",
            content: "Masterpiece.",
            author_details: { rating: 10, avatar_path: "/alex.jpg" },
          },
        ],
      }),
    });

    render(<MovieReviews movieId="10" />);

    await waitFor(() =>
      expect(screen.getByText("Daniel K.")).toBeInTheDocument()
    );
    expect(screen.getByText("Priya S.")).toBeInTheDocument();
    expect(screen.getByText("Alex M.")).toBeInTheDocument();
    expect(screen.getByText("Unrated")).toBeInTheDocument();
    expect(screen.getByText("3 reviews")).toBeInTheDocument();
  });

  test("TopContainer and SimiliarMovies display error messages when fetch fails", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    render(
      <>
        <TopContainer movieId="999" />
        <SimiliarMovies movieId="999" />
      </>
    );

    await waitFor(() =>
      expect(
        screen.getAllByText("TMDB request failed (404 Not Found)")
      ).toHaveLength(2)
    );
  });
});
