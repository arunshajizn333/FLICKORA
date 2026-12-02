import React from 'react'
import TopContainer from '../components/Movie Page/TopContainer'
import WatchProviders from '../components/Movie Page/WatchProviders'

import CastCrew from '../components/Movie Page/CastCrew'
import MovieReviews from '../components/Movie Page/MovieReviews'
import SimiliarMovies from '../components/Movie Page/SimiliarMovies'

import { useParams } from "react-router-dom";

const MoviePage = () => {
  const { id } = useParams();



  return (
  <div>
    {/* Hero area: trailer, poster, title, rating, and movie overview */}
    <div>
      <TopContainer movieId={id} />
    </div>

    {/* Viewing options and language information */}
    <div>
      {/* Streaming, rent, and purchase providers */}
      <div>
        <WatchProviders movieId={id} />
      </div>
    </div>

    {/* Actors and other movie credits */}
    <div>
      <CastCrew movieId={id} />
    </div>

    {/* Viewer reviews for this movie */}
    <div>
      <MovieReviews movieId={id} />
    </div>

    {/* Other movies the user may enjoy */}
    <div>
      <SimiliarMovies movieId={id} />
    </div>
  </div>
);
}

export default MoviePage
