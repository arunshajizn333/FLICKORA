import { createSlice } from "@reduxjs/toolkit";

const aiSlice = createSlice({
  name: "ai",
  initialState: {
    searchTerm: null,
    movieRecommendations: [],
    searchedMovieResults: [],
  },
  reducers: {
    addSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    addMovieRecommendations: (state, action) => {
      state.movieRecommendations = action.payload;
    },
    addSearchedMovieResults: (state, action) => {
      state.searchedMovieResults = action.payload;
    },
  },
});

export const {
  addSearchTerm,
  addMovieRecommendations,
  addSearchedMovieResults,
} = aiSlice.actions;
export default aiSlice.reducer;
