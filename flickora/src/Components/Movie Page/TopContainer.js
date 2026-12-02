import React from "react";
import VideoBackground from "../Home/VideoBackground";
import VideoTitle from "../Home/VideoTitle";
import AvailableLanguages from "./AvailableLanguages";
import useGetMovieDetails from "../../hooks/useGetMovieDetails";

const TopContainer = ({ movieId }) => {
  const { movieDetails, loading, error } = useGetMovieDetails(movieId);

  if (loading) {
    return (
      <div className="w-full min-h-[70vh] bg-[#0b0c0e] animate-pulse" />
    );
  }

  if (error || !movieDetails) return null;

  const {
    id,
    title,
    overview,
    backdrop_path,
    release_date,
    vote_average,
  } = movieDetails;

  return (
    <section className="w-full bg-[#0b0c0e] text-[#f4f4f5]">
      <div className="flex flex-col lg:flex-row w-full lg:min-h-[75vh]">
        {/* Left 65%: Trailer / VideoBackground */}
        <div className="relative w-full lg:w-[65%] aspect-video lg:aspect-auto lg:min-h-[75vh] overflow-hidden bg-[#0b0c0e]">
          <VideoBackground
            movieId={id}
            backdropPath={backdrop_path}
            title={title}
          />
          {/* Smooth blend into the right 35% panel on desktop */}
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0b0c0e] to-transparent" />
        </div>

        {/* Right 35%: VideoTitle + AvailableLanguages below it */}
        <div className="w-full lg:w-[35%] flex flex-col justify-center bg-[#0b0c0e] px-5 sm:px-8 py-6 lg:py-10">
          <div className="[&>div]:!px-0 [&>div]:!py-0 [&>div]:!h-auto">
            <VideoTitle
              title={title}
              overview={overview}
              releaseDate={release_date}
              rating={vote_average}
            />
          </div>

          <AvailableLanguages movieId={movieId} limit={9} />
        </div>
      </div>
    </section>
  );
};

export default TopContainer;