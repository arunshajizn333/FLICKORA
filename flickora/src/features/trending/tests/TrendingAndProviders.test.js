import React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../../movies/state/moviesSlice";
import TrendingPage from "../pages/TrendingPage";
import WatchProvidersPage from "../../providers/pages/WatchProvidersPage";

const mockNavigate = jest.fn();

jest.mock("../../../shared/config/firebase", () => ({
  auth: { currentUser: null },
  db: {},
  googleProvider: {},
}));

jest.mock(
  "react-router-dom",
  () => ({
    useLocation: () => ({ pathname: "/Trending" }),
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

describe("TrendingPage and WatchProvidersPage", () => {
  beforeEach(() => {
    mockNavigate.mockReset();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("TrendingPage fetches all 4 trending endpoints and switches time_window", async () => {
    global.fetch.mockImplementation((url) => {
      if (url.includes("/trending/all/")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [{ id: 1, title: "All Hit", poster_path: "/all.jpg", vote_average: 8.2 }],
          }),
        });
      }
      if (url.includes("/trending/movie/")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [{ id: 2, title: "Top Movie", poster_path: "/mov.jpg", vote_average: 8.5 }],
          }),
        });
      }
      if (url.includes("/trending/tv/")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [{ id: 3, name: "Top Series", poster_path: "/tv.jpg", vote_average: 9.0 }],
          }),
        });
      }
      if (url.includes("/trending/person/")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [{ id: 4, name: "Cillian Murphy", known_for_department: "Acting" }],
          }),
        });
      }
      return Promise.resolve({ ok: false, status: 404, statusText: "Not Found" });
    });

    render(
      <Provider store={createStore()}>
        <TrendingPage />
      </Provider>
    );

    await waitFor(() =>
      expect(screen.getByText("Trending Across Everything")).toBeInTheDocument()
    );
    expect(screen.getByText("Trending Movies")).toBeInTheDocument();
    expect(screen.getByText("Trending TV Shows")).toBeInTheDocument();
    expect(screen.getByText("Cillian Murphy")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "This Week" }));
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/trending/all/week"),
        expect.any(Object)
      );
    });
  });

  test("WatchProvidersPage loads regions, movie providers, and TV providers and filters by name", async () => {
    global.fetch.mockImplementation((url) => {
      if (url.includes("/watch/providers/regions")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [
              { iso_3166_1: "IN", english_name: "India" },
              { iso_3166_1: "US", english_name: "United States" },
            ],
          }),
        });
      }
      if (url.includes("/watch/providers/movie")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [
              { provider_id: 8, provider_name: "Netflix", logo_path: "/nf.jpg", display_priority: 1 },
              { provider_id: 119, provider_name: "Amazon Prime Video", logo_path: "/ap.jpg", display_priority: 2 },
            ],
          }),
        });
      }
      if (url.includes("/watch/providers/tv")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [
              { provider_id: 350, provider_name: "Apple TV+", logo_path: "/atv.jpg", display_priority: 3 },
            ],
          }),
        });
      }
      return Promise.resolve({ ok: false, status: 404, statusText: "Not Found" });
    });

    render(<WatchProvidersPage />);

    await waitFor(() =>
      expect(screen.getByText("Netflix")).toBeInTheDocument()
    );
    expect(screen.getByText("Amazon Prime Video")).toBeInTheDocument();
    expect(screen.getByText("Apple TV+")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Filter watch providers"), {
      target: { value: "Netflix" },
    });

    expect(screen.getByText("Netflix")).toBeInTheDocument();
    expect(screen.queryByText("Apple TV+")).not.toBeInTheDocument();
  });
});
