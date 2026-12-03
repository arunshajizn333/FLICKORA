import { configureStore } from '@reduxjs/toolkit'

import userReducer from "./userSlice"
import movieReducer from "./moviesSlice"
import aiReducer from "./aiSlice"
import userSettingReducer from "./userSettings"
import watchlistReducer from "./watchlistSlice"


export const appStore = configureStore({
  reducer: {
    user: userReducer,
    movies: movieReducer,
    ai: aiReducer,
    userSetting :userSettingReducer,
    watchlist: watchlistReducer,
  }
})
