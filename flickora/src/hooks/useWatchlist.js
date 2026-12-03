import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectWatchlistError,
  selectWatchlistItems,
  selectWatchlistLoading,
  toggleWatchlistMovie,
} from "../utils/reduxStore/watchlistSlice";

/**
 * Reusable hook for reading watchlist state and toggling movies in Redux + Firestore.
 */
const useWatchlist = () => {
  const dispatch = useDispatch();
  const uid = useSelector((state) => state.user?.uid);
  const items = useSelector(selectWatchlistItems);
  const loading = useSelector(selectWatchlistLoading);
  const error = useSelector(selectWatchlistError);

  const isInWatchlist = useCallback(
    (movieId) =>
      Boolean(
        movieId && items.some((item) => String(item.id) === String(movieId))
      ),
    [items]
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      if (!uid || !movie?.id) return;
      return dispatch(toggleWatchlistMovie({ uid, movie }));
    },
    [dispatch, uid]
  );

  return {
    items,
    loading,
    error,
    isAuthenticated: Boolean(uid),
    isInWatchlist,
    toggleWatchlist,
  };
};

export default useWatchlist;
