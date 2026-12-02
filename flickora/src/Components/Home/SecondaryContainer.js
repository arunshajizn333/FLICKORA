import React from "react";
import { useSelector } from "react-redux";
import MovieLists from "./MovieLists";
import MovieListShimmer from "../shimmers/MovieListShimmer";
import lang from "../../utils/languageConstants";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || "en");
  const t = lang[pageLanguage] || lang.en;

  const sections = [
    { key: "nowPlaying", title: t.home.nowPlaying, data: movies?.nowPlayingMovies, variant: "landscape" },
    { key: "popular", title: t.home.popular, data: movies?.popularMovies },
    { key: "topRated", title: t.home.topRated, data: movies?.topRatedMovies },
    { key: "upcoming", title: t.home.upcoming, data: movies?.upcomingMovies },
  ];

  return (
    <div className="space-y-9">
      {sections.map((section) =>
        section.data ? (
          <MovieLists
            key={section.key}
            title={section.title}
            movies={section.data}
            variant={section.variant}
          />
        ) : (
          <MovieListShimmer key={section.key} />
        )
      )}
    </div>
  );
};

export default SecondaryContainer;
