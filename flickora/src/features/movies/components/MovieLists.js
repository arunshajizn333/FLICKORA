import React from "react";
import { useLocation } from "react-router-dom";
import MovieCards from "./MovieCard";

const MovieLists = ({ title, movies, variant = "poster" }) => {
  const { pathname } = useLocation();
  const isMoviePage =
    pathname.toLowerCase().startsWith("/moviedetails/") ||
    pathname.toLowerCase().startsWith("/moviepage/");

  if (!movies || movies.length === 0) return null;

  return (
    <section className="space-y-3.5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-semibold text-2xl sm:text-[28px] text-[#f4f4f5] tracking-normal">
          {title}
        </h2>
        {!isMoviePage && (
          <span className="text-xs text-[#9ca3af] hover:text-[#f4f4f5] transition-colors cursor-pointer">
            Explore <span aria-hidden="true">→</span>
          </span>
        )}
      </div>                 

      <div className="flex gap-3.5 sm:gap-4 overflow-x-auto pb-3 scroll-smooth no-scrollbar">
        {movies.map((movie) => (
          <MovieCards
            key={movie.id}
            movieId={movie.id}
            posterPath={movie.poster_path}
            backdropPath={movie.backdrop_path}
            title={movie.title || movie.original_title || movie.name}
            overview={movie.overview}
            releaseDate={movie.release_date || movie.first_air_date}
            rating={movie.vote_average}
            mediaType={movie.media_type}
            variant={variant}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieLists;
