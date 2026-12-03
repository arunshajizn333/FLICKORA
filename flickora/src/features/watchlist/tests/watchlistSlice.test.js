import { configureStore } from "@reduxjs/toolkit";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import watchlistReducer, {
  clearWatchlist,
  fetchWatchlist,
  selectIsInWatchlist,
  selectWatchlistItems,
  toggleWatchlistMovie,
} from "../state/watchlistSlice";

jest.mock("../../../shared/config/firebase", () => ({
  db: { __mockDb: true },
}));

jest.mock("firebase/firestore", () => ({
  collection: jest.fn(() => "mock-collection"),
  doc: jest.fn((_db, _u, _uid, _w, id) => `mock-doc-${id}`),
  getDocs: jest.fn(),
  setDoc: jest.fn(),
  deleteDoc: jest.fn(),
  orderBy: jest.fn(() => "mock-orderBy"),
  query: jest.fn(() => "mock-query"),
  serverTimestamp: jest.fn(() => "mock-server-timestamp"),
}));

const createStore = () =>
  configureStore({
    reducer: {
      watchlist: watchlistReducer,
    },
  });

const sampleMovie = {
  id: 101,
  title: "Inception",
  poster_path: "/inception.jpg",
  backdrop_path: "/inception-bg.jpg",
  release_date: "2010-07-16",
  vote_average: 8.8,
  overview: "A thief who steals corporate secrets through dream-sharing.",
};

describe("watchlistSlice", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    collection.mockReturnValue("mock-collection");
    doc.mockImplementation((_db, _u, _uid, _w, id) => `mock-doc-${id}`);
    orderBy.mockReturnValue("mock-orderBy");
    query.mockReturnValue("mock-query");
    serverTimestamp.mockReturnValue("mock-server-timestamp");
  });

  test("fetchWatchlist loads and normalizes Firestore documents", async () => {
    getDocs.mockResolvedValueOnce({
      docs: [
        {
          id: "101",
          data: () => ({
            ...sampleMovie,
            addedAt: { toMillis: () => 1700000000000 },
          }),
        },
      ],
    });

    const store = createStore();
    await store.dispatch(fetchWatchlist("user-1"));

    expect(collection).toHaveBeenCalledWith(
      { __mockDb: true },
      "users",
      "user-1",
      "watchlist"
    );
    expect(orderBy).toHaveBeenCalledWith("addedAt", "desc");
    expect(query).toHaveBeenCalled();

    const items = selectWatchlistItems(store.getState());
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Inception");
    expect(items[0].addedAt).toBe(1700000000000);
    expect(selectIsInWatchlist(101)(store.getState())).toBe(true);
  });

  test("toggleWatchlistMovie adds then removes a movie in Firestore", async () => {
    setDoc.mockResolvedValueOnce();
    deleteDoc.mockResolvedValueOnce();

    const store = createStore();

    // Add
    await store.dispatch(
      toggleWatchlistMovie({ uid: "user-1", movie: sampleMovie })
    );
    expect(doc).toHaveBeenCalledWith(
      { __mockDb: true },
      "users",
      "user-1",
      "watchlist",
      "101"
    );
    expect(setDoc).toHaveBeenCalledWith(
      "mock-doc-101",
      expect.objectContaining({
        id: 101,
        title: "Inception",
        addedAt: serverTimestamp(),
      })
    );
    expect(selectIsInWatchlist(101)(store.getState())).toBe(true);

    // Remove
    await store.dispatch(
      toggleWatchlistMovie({ uid: "user-1", movie: sampleMovie })
    );
    expect(deleteDoc).toHaveBeenCalledWith("mock-doc-101");
    expect(selectIsInWatchlist(101)(store.getState())).toBe(false);
  });

  test("toggleWatchlistMovie rolls back optimistic add if Firestore fails", async () => {
    setDoc.mockRejectedValueOnce(new Error("Permission denied"));

    const store = createStore();
    await store.dispatch(
      toggleWatchlistMovie({ uid: "user-1", movie: sampleMovie })
    );

    expect(selectWatchlistItems(store.getState())).toHaveLength(0);
    expect(store.getState().watchlist.error).toBe("Permission denied");
  });

  test("clearWatchlist resets state", async () => {
    setDoc.mockResolvedValueOnce();

    const store = createStore();
    await store.dispatch(
      toggleWatchlistMovie({ uid: "user-1", movie: sampleMovie })
    );
    expect(selectWatchlistItems(store.getState())).toHaveLength(1);

    store.dispatch(clearWatchlist());
    expect(selectWatchlistItems(store.getState())).toHaveLength(0);
  });

  test("ignores stale fetchWatchlist results after account switch or sign-out", async () => {
    let resolveUser1;
    const user1Promise = new Promise((resolve) => {
      resolveUser1 = resolve;
    });

    getDocs
      .mockImplementationOnce(() => user1Promise)
      .mockResolvedValueOnce({
        docs: [
          {
            id: "202",
            data: () => ({
              id: 202,
              title: "Interstellar",
              addedAt: 1700000001000,
            }),
          },
        ],
      });

    const store = createStore();
    const fetch1 = store.dispatch(fetchWatchlist("user-1"));
    const fetch2 = store.dispatch(fetchWatchlist("user-2"));

    await fetch2;
    resolveUser1({
      docs: [
        {
          id: "101",
          data: () => ({
            ...sampleMovie,
            addedAt: 1700000000000,
          }),
        },
      ],
    });
    await fetch1;

    const items = selectWatchlistItems(store.getState());
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Interstellar");
  });
});
