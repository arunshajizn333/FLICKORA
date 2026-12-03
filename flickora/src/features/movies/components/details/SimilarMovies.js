import React from "react";
import useGetMoviePageData from "../../hooks/useMoviePageData";
import MovieListShimmer from "../../../../components/shimmers/MovieListShimmer";
import MovieLists from "../MovieLists";

const SimiliarMovies = ({ movieId }) => {
  const { data, loading, error } = useGetMoviePageData(
    movieId,
    "similarMovies"
  );

  if (loading) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
        <MovieListShimmer count={6} />
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
        <p className="text-xs sm:text-sm text-red-400">{error}</p>
      </section>
    );
  }

  const movies = data?.results || [];

  if (!movieId || !movies.length) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4">
        <h2 className="text-base font-semibold text-white">Similar Movies</h2>
        <p className="text-xs text-zinc-400 mt-0.5">
          No similar movie recommendations are available for this title yet.
        </p>
      </section>
    );
  }

  return (
    <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
      <MovieLists title="Similar Movies" movies={movies} />
    </section>
  );
};

export default SimiliarMovies;
