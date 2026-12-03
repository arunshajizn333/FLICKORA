import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchTerm: null,
  lastCompletedQuery: null,
  movieRecommendations: [],
  searchedMovieResults: [],
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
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
    setLastCompletedQuery: (state, action) => {
      state.lastCompletedQuery = action.payload;
    },
    clearAiState: () => initialState,
  },
});

export const {
  addSearchTerm,
  addMovieRecommendations,
  addSearchedMovieResults,
  setLastCompletedQuery,
  clearAiState,
} = aiSlice.actions;

export default aiSlice.reducer;
