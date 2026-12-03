import React from "react";
import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../state/moviesSlice";
import MovieCards from "../components/MovieCard";

const mockNavigate = jest.fn();

jest.mock("../../../shared/config/firebase", () => ({
  auth: { currentUser: null },
  db: {},
  googleProvider: {},
}));

jest.mock(
  "react-router-dom",
  () => ({
    useNavigate: () => mockNavigate,
  }),
  { virtual: true }
);

const createStore = () =>
  configureStore({
    reducer: {
      movies: moviesReducer,
    },
  });

describe("MovieCards hover trailer popup", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockNavigate.mockReset();
    global.fetch = jest.fn();
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test("shows compact trailer popup on hover with title, overview, and YouTube embed", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            site: "YouTube",
            type: "Trailer",
            key: "dQw4w9WgXcQ",
          },
        ],
      }),
    });

    const store = createStore();

    render(
      <Provider store={store}>
        <MovieCards
          movieId={42}
          posterPath="/poster.jpg"
          backdropPath="/backdrop.jpg"
          title="Interstellar"
          overview="A team of explorers travel through a wormhole in space."
          releaseDate="2014-11-05"
          rating={8.7}
        />
      </Provider>
    );

    const cardImg = screen.getByAltText("Interstellar");
    fireEvent.mouseEnter(cardImg.closest("div"));

    act(() => {
      jest.advanceTimersByTime(300);
    });

    const dialog = await screen.findByRole("dialog", {
      name: /Interstellar preview/i,
    });
    expect(dialog).toBeInTheDocument();
    expect(
      screen.getByText(/A team of explorers travel through a wormhole/i)
    ).toBeInTheDocument();

    await waitFor(() => {
      const iframe = screen.getByTitle("Interstellar trailer");
      expect(iframe).toHaveAttribute(
        "src",
        expect.stringContaining("https://www.youtube.com/embed/dQw4w9WgXcQ")
      );
    });
  });
});
