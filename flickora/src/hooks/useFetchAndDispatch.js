import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TMDB_BASE_URL, TMDB_API_OPTIONS } from "../utils/constants";

const useFetchAndDispatch = (endpoint, actionCreator, selector) => {
  const dispatch = useDispatch();
  const cachedData = useSelector(selector || (() => null));

  useEffect(() => {
    // Only fetch if data is not already in Redux store (memoization/caching)
    if (cachedData) return;

    let isCancelled = false;

    const getData = async () => {
      try {
        const res = await fetch(`${TMDB_BASE_URL}${endpoint}`, TMDB_API_OPTIONS);
        if (!res.ok) return;
        const json = await res.json();
        if (!isCancelled && json?.results) {
          dispatch(actionCreator(json.results));
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to fetch TMDB data:", err);
        }
      }
    };

    getData();

    return () => {
      isCancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, cachedData]);
};

export default useFetchAndDispatch;
