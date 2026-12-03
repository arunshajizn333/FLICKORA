import React from "react";
import { useDispatch, useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";
import MainContainerShimmer from "../../../components/shimmers/MainContainerShimmer";
import useMainCarousel from "../hooks/useMainCarousel";
import {
  addCurrentCarousel,
  setCurrentCarouselIndex,
} from "../../movies/state/moviesSlice";

const MainContainer = () => {
  const dispatch = useDispatch();
  const data = useMainCarousel();
  const movieList = useSelector((state) => state.movies?.nowPlayingMovies);
  const currentIndex = useSelector(
    (state) => state.movies?.currentCarouselIndex ?? 0
  );

  const handlePrev = () => {
    if (!movieList || movieList.length === 0) return;
    const prevIndex = (currentIndex - 1 + movieList.length) % movieList.length;
    dispatch(setCurrentCarouselIndex(prevIndex));
    dispatch(addCurrentCarousel(movieList[prevIndex]));
  };

  const handleNext = () => {
    if (!movieList || movieList.length === 0) return;
    const nextIndex = (currentIndex + 1) % movieList.length;
    dispatch(setCurrentCarouselIndex(nextIndex));
    dispatch(addCurrentCarousel(movieList[nextIndex]));
  };

  if (!data) {
    return <MainContainerShimmer />;
  }

  const {
    id,
    title,
    overview,
    backdrop_path,
    poster_path,
    release_date,
    vote_average,
  } = data;
  const totalDots = Math.min(movieList?.length || 4, 4);
  const activeDot = currentIndex % totalDots;

  return (
    <div className="relative flex flex-col justify-center w-full min-h-[290px] sm:min-h-[440px] md:min-h-[480px] lg:h-[560px] xl:h-[600px] rounded-xl overflow-hidden border border-[#24262b] bg-[#0b0c0e]">
      <VideoBackground
        movieId={id}
        backdropPath={backdrop_path}
        title={title}
      />
      <VideoTitle
        movieId={id}
        title={title}
        overview={overview}
        releaseDate={release_date}
        rating={vote_average}
        posterPath={poster_path}
        backdropPath={backdrop_path}
      />

      {/* Left Carousel Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous movie"
        className="absolute bottom-3 right-12 sm:bottom-auto sm:right-auto sm:left-4 sm:top-1/2 sm:-translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#141518]/85 hover:bg-[#1a1c20] border border-[#24262b] hover:border-[#4b5563] flex items-center justify-center text-[#9ca3af] hover:text-[#f4f4f5] backdrop-blur-sm transition-colors cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Right Carousel Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next movie"
        className="absolute bottom-3 right-3 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#141518]/85 hover:bg-[#1a1c20] border border-[#24262b] hover:border-[#4b5563] flex items-center justify-center text-[#9ca3af] hover:text-[#f4f4f5] backdrop-blur-sm transition-colors cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Bottom-left Carousel Dots */}
      <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-14 md:left-16 z-20 flex items-center gap-1.5">
        {Array.from({ length: totalDots }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeDot ? "w-5 bg-[#e85d3f]" : "w-1.5 bg-[#f4f4f5]/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MainContainer;
