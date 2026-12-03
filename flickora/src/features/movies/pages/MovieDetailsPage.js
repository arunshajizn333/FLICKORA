import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import TopContainer from "../components/details/TopContainer";
import WatchProviders from "../components/details/WatchProviders";
import CastCrew from "../components/details/CastCrew";
import MovieReviews from "../components/details/MovieReviews";
import SimiliarMovies from "../components/details/SimilarMovies";

const MoviePage = () => {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  return (
    <main className="min-h-screen w-full bg-[#0b0c0e] text-[#f4f4f5]">
      {/* Hero area: trailer, poster, title, rating, and movie overview */}
      <TopContainer movieId={id} />

      {/* Main responsive content sections */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 sm:space-y-6">
        {/* Streaming, rent, and purchase providers */}
        <WatchProviders movieId={id} />

        {/* Actors and other movie credits */}
        <CastCrew movieId={id} />

        {/* Viewer reviews for this movie */}
        <MovieReviews movieId={id} />

        {/* Other movies the user may enjoy */}
        <SimiliarMovies movieId={id} />
      </div>
    </main>
  );
};

export default MoviePage;
