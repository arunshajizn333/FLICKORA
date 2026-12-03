import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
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
import { db } from "../../../shared/config/firebase";

/**
 * Normalizes a TMDB movie object into the compact shape stored in Firestore and Redux.
 * Keeps Redux state 100% serializable (addedAt is stored as epoch milliseconds).
 */
export const normalizeWatchlistMovie = (movie) => ({
  id: movie.id,
  title: movie.title || movie.name || "Untitled",
  poster_path: movie.poster_path ?? movie.posterPath ?? null,
  backdrop_path: movie.backdrop_path ?? movie.backdropPath ?? null,
  release_date: movie.release_date ?? movie.releaseDate ?? "",
  vote_average:
    typeof (movie.vote_average ?? movie.rating) === "number"
      ? movie.vote_average ?? movie.rating
      : 0,
  overview: movie.overview || "",
  addedAt:
    typeof movie.addedAt === "number"
      ? movie.addedAt
      : movie.addedAt?.toMillis?.() ?? Date.now(),
});

const EMPTY_WATCHLIST = [];
const isSameMovie = (a, bId) => String(a?.id) === String(bId);

export const fetchWatchlist = createAsyncThunk(
  "watchlist/fetchWatchlist",
  async (uid, { rejectWithValue }) => {
    if (!uid) return [];
    try {
      const watchlistRef = collection(db, "users", uid, "watchlist");
      const q = query(watchlistRef, orderBy("addedAt", "desc"));
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnap) =>
        normalizeWatchlistMovie({ id: docSnap.id, ...docSnap.data() })
      );
    } catch (error) {
      return rejectWithValue(error?.message || "Failed to load watchlist");
    }
  }
);

export const toggleWatchlistMovie = createAsyncThunk(
  "watchlist/toggleWatchlistMovie",
  async ({ uid, movie }, { dispatch, getState, rejectWithValue }) => {
    if (!uid || !movie?.id) {
      return rejectWithValue({
        uid,
        message: "Sign in to manage your watchlist",
        movie,
        wasInWatchlist: false,
      });
    }

    const items = getState().watchlist?.items || EMPTY_WATCHLIST;
    const wasInWatchlist = items.some((item) => isSameMovie(item, movie.id));
    const normalized = normalizeWatchlistMovie(movie);
    const docRef = doc(db, "users", uid, "watchlist", String(movie.id));

    // Apply optimistic UI update after reading current state, before network write
    dispatch(optimisticToggleMovie({ uid, movie: normalized, wasInWatchlist }));

    try {
      if (wasInWatchlist) {
        await deleteDoc(docRef);
        return { uid, action: "removed", movieId: movie.id };
      }

      await setDoc(docRef, {
        ...normalized,
        addedAt: serverTimestamp(),
      });
      return { uid, action: "added", movie: normalized };
    } catch (error) {
      return rejectWithValue({
        uid,
        message: error?.message || "Failed to update watchlist",
        movie: normalized,
        wasInWatchlist,
      });
    }
  },
  {
    condition: ({ uid, movie }, { getState }) => {
      if (!uid || !movie?.id) return false;
      return !getState().watchlist?.pendingIds?.[String(movie.id)];
    },
  }
);

const initialState = {
  activeUid: null,
  items: [],
  loading: false,
  error: null,
  pendingIds: {},
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    clearWatchlist: () => initialState,
    clearWatchlistError: (state) => {
      state.error = null;
    },
    optimisticToggleMovie: (state, action) => {
      const { uid, movie, wasInWatchlist } = action.payload;
      if (!movie?.id) return;
      if (!state.activeUid && uid) {
        state.activeUid = uid;
      }
      state.error = null;
      state.pendingIds[String(movie.id)] = true;
      if (wasInWatchlist) {
        state.items = state.items.filter((item) => !isSameMovie(item, movie.id));
      } else {
        state.items.unshift(movie);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchlist.pending, (state, action) => {
        state.activeUid = action.meta.arg || null;
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWatchlist.fulfilled, (state, action) => {
        if (state.activeUid !== action.meta.arg) return;
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWatchlist.rejected, (state, action) => {
        if (state.activeUid !== action.meta.arg) return;
        state.loading = false;
        state.error = action.payload || "Failed to load watchlist";
      })
      .addCase(toggleWatchlistMovie.fulfilled, (state, action) => {
        if (action.payload?.uid && state.activeUid && state.activeUid !== action.payload.uid) {
          return;
        }
        const movieId =
          action.payload?.movieId ?? action.payload?.movie?.id ?? action.meta.arg?.movie?.id;
        if (movieId !== undefined) {
          delete state.pendingIds[String(movieId)];
        }
      })
      .addCase(toggleWatchlistMovie.rejected, (state, action) => {
        if (action.payload?.uid && state.activeUid && state.activeUid !== action.payload.uid) {
          return;
        }
        const movie = action.payload?.movie || action.meta.arg?.movie;
        if (movie?.id) {
          delete state.pendingIds[String(movie.id)];
          const wasInWatchlist = action.payload?.wasInWatchlist;
          const currentlyInList = state.items.some((item) =>
            isSameMovie(item, movie.id)
          );

          // Roll back optimistic update if Firestore write failed
          if (wasInWatchlist && !currentlyInList) {
            state.items.unshift(normalizeWatchlistMovie(movie));
          } else if (!wasInWatchlist && currentlyInList) {
            state.items = state.items.filter((item) => !isSameMovie(item, movie.id));
          }
        }
        state.error = action.payload?.message || "Failed to update watchlist";
      });
  },
});

export const { clearWatchlist, clearWatchlistError, optimisticToggleMovie } =
  watchlistSlice.actions;

export const selectWatchlistItems = (state) =>
  state.watchlist?.items || EMPTY_WATCHLIST;
export const selectWatchlistLoading = (state) => Boolean(state.watchlist?.loading);
export const selectWatchlistError = (state) => state.watchlist?.error || null;
export const selectIsInWatchlist = (movieId) => (state) =>
  Boolean(
    movieId &&
      (state.watchlist?.items || []).some((item) => isSameMovie(item, movieId))
  );

export default watchlistSlice.reducer;
