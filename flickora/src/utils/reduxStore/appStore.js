import { configureStore } from '@reduxjs/toolkit'

import userReducer from "./userSlice"
import movieReducer from "./moviesSlice"
import aiReducer from "./aiSlice"
import userSettingReducer from "./userSettings"


export const appStore = configureStore({
  reducer: {
    user: userReducer,
    movies: movieReducer,
    ai: aiReducer,
    userSetting :userSettingReducer
  }
})
