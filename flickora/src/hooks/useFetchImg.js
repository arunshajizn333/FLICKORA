import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_IMG_URL, TMDB_API_OPTIONS } from "../utils/constants";
import { cacheMovieImages } from "../utils/reduxStore/moviesSlice";

const useFetchImg = (movieId) => {
  const dispatch = useDispatch();
  const cachedImages = useSelector(
    (store) => (movieId ? store.movies?.movieImagesById?.[movieId] : null)
  );

  useEffect(() => {
    if (!movieId || cachedImages !== undefined) return;
    let isCancelled = false;

    const getData = async () => {
      try {
        const res = await fetch(
          `${API_IMG_URL}${movieId}/images`,
          TMDB_API_OPTIONS
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!isCancelled) {
          dispatch(cacheMovieImages({ movieId, images: json }));
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to fetch TMDB images:", err);
        }
      }
    };

    getData();

    return () => {
      isCancelled = true;
    };
  }, [movieId, cachedImages, dispatch]);

  return cachedImages ?? null;
};

export default useFetchImg;
