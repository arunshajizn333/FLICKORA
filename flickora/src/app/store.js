import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/auth/state/userSlice";
import movieReducer from "../features/movies/state/moviesSlice";
import aiReducer from "../features/recommendations/state/aiSlice";
import watchlistReducer from "../features/watchlist/state/watchlistSlice";

export const appStore = configureStore({
  reducer: {
    user: userReducer,
    movies: movieReducer,
    ai: aiReducer,
    watchlist: watchlistReducer,
  },
});
