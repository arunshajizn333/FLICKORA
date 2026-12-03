import React from "react";
import VideoBackground from "../../../home/components/VideoBackground";
import VideoTitle from "../../../home/components/VideoTitle";
import AvailableLanguages from "./AvailableLanguages";
import useGetMovieDetails from "../../hooks/useMovieDetails";

const TopContainerShimmer = () => (
  <section className="w-full bg-[#0b0c0e] animate-pulse">
    <div className="flex flex-col lg:flex-row w-full lg:min-h-[75vh]">
      <div className="w-full lg:w-[65%] aspect-video lg:aspect-auto lg:min-h-[75vh] bg-[#141518]" />
      <div className="w-full lg:w-[35%] flex flex-col justify-center px-5 sm:px-8 py-6 lg:py-10 space-y-4">
        <div className="h-10 sm:h-12 w-3/4 bg-[#1e2430] rounded-lg" />
        <div className="h-4 w-28 bg-[#1a1c24] rounded" />
        <div className="space-y-2">
          <div className="h-3.5 w-full bg-[#1a1c24] rounded" />
          <div className="h-3.5 w-5/6 bg-[#1a1c24] rounded" />
        </div>
        <div className="flex gap-3 pt-2">
          <div className="h-10 w-32 bg-[#242836] rounded-md" />
          <div className="h-10 w-36 bg-[#1a1c24] rounded-md" />
        </div>
      </div>
    </div>
  </section>
);

const TopContainer = ({ movieId }) => {
  const { movieDetails, loading, error } = useGetMovieDetails(movieId);

  if (loading) return <TopContainerShimmer />;

  if (error) {
    return (
      <section className="w-full bg-[#0b0c0e] px-4 sm:px-6 lg:px-8 pt-6">
        <div className="max-w-7xl mx-auto rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
          <p className="text-xs sm:text-sm text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  if (!movieDetails) return null;

  const {
    id,
    title,
    overview,
    backdrop_path,
    poster_path,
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
          {/* Smooth blend into the details panel on mobile/tablet */}
          <div className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0c0e] to-transparent" />
        </div>

        {/* Right 35%: VideoTitle + AvailableLanguages below it */}
        <div className="w-full lg:w-[35%] flex flex-col justify-center bg-[#0b0c0e] px-4 sm:px-8 py-5 sm:py-6 lg:py-10">
          <div className="[&>div]:!px-0 [&>div]:!py-0 [&>div]:!h-auto">
            <VideoTitle
              movieId={id}
              title={title}
              overview={overview}
              releaseDate={release_date}
              rating={vote_average}
              posterPath={poster_path}
              backdropPath={backdrop_path}
            />
          </div>

          <AvailableLanguages movieId={movieId} limit={9} />
        </div>
      </div>
    </section>
  );
};

export default TopContainer;
