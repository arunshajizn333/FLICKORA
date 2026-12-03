import { createSlice } from '@reduxjs/toolkit';

const moviesSlice = createSlice({
    name: 'movies',
    initialState: {
        nowPlayingMovies: null,
        popularMovies: null,
        topRatedMovies: null,
        upcomingMovies: null,
        currentCarousel: null,
        currentCarouselIndex: 0,
        trailerVideo: null,
        movieLogo: null,
        isLogoLoading: true,
        movieLogosById: {},
        trailerVideosById: {},
        movieImagesById: {},
        movieDetailsById: {},
        movieSectionByKey: {},
    },
    reducers: {
        addNowPlayingMovies: (state, action) => {
            state.nowPlayingMovies = action.payload;
        },
        addPopularMovies: (state, action) => {
            state.popularMovies = action.payload;
        },
        addTopRatedMovies: (state, action) => {
            state.topRatedMovies = action.payload;
        },
        addUpcomingMovies: (state, action) => {
            state.upcomingMovies = action.payload;
        },
        addCurrentCarousel: (state, action) => {
            state.currentCarousel = action.payload;
        },
        setCurrentCarouselIndex: (state, action) => {
            state.currentCarouselIndex = action.payload;
        },
        addTrailerVideo: (state, action) => {
            state.trailerVideo = action.payload;
        },
        addMovieLogo: (state, action) => {
            state.movieLogo = action.payload;
        },
        setIsLogoLoading: (state, action) => {
            state.isLogoLoading = action.payload;
        },
        cacheMovieLogo: (state, action) => {
            const { movieId, logo } = action.payload;
            state.movieLogosById[movieId] = logo;
        },
        cacheTrailerVideo: (state, action) => {
            const { movieId, video } = action.payload;
            state.trailerVideosById[movieId] = video;
        },
        cacheMovieImages: (state, action) => {
            const { movieId, images } = action.payload;
            state.movieImagesById[movieId] = images;
        },
        cacheMovieDetails: (state, action) => {
            const { movieId, details } = action.payload;
            state.movieDetailsById[movieId] = details;
        },
        cacheMovieSection: (state, action) => {
            const { key, data } = action.payload;
            state.movieSectionByKey[key] = data;
        },
    },
});

export const {
    addNowPlayingMovies,
    addPopularMovies,
    addTopRatedMovies,
    addUpcomingMovies,
    addCurrentCarousel,
    setCurrentCarouselIndex,
    addTrailerVideo,
    addMovieLogo,
    setIsLogoLoading,
    cacheMovieLogo,
    cacheTrailerVideo,
    cacheMovieImages,
    cacheMovieDetails,
    cacheMovieSection,
} = moviesSlice.actions;

export default moviesSlice.reducer;