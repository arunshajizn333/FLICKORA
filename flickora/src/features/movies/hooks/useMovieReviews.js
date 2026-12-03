import { useMemo } from "react";
import useGetMoviePageData from "./useMoviePageData";
import { TMDB_IMG_CDN_URL } from "../../../utils/constants";

export const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";

export const resolveAvatarUrl = (avatarPath) => {
  if (!avatarPath) return null;
  if (avatarPath.startsWith("/http")) return avatarPath.slice(1);
  if (avatarPath.startsWith("http")) return avatarPath;
  return `${TMDB_IMG_CDN_URL}${avatarPath}`;
};

export const formatRelativeDate = (isoDate) => {
  if (!isoDate) return "";
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return "";

  const diffSeconds = Math.floor((Date.now() - timestamp) / 1000);
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
  ];

  for (const { label, seconds } of intervals) {
    const count = Math.floor(diffSeconds / seconds);
    if (count >= 1) {
      return `${count} ${label}${count > 1 ? "s" : ""} ago`;
    }
  }
  return "Just now";
};

export const cleanReviewContent = (text = "") => {
  if (typeof text !== "string") return "";
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~`>#]/g, "")
    .replace(/\r?\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const isSafeHttpsUrl = (value) =>
  typeof value === "string" && /^https:\/\/.+/i.test(value.trim());

const useMovieReviews = (movieId) => {
  const { data, loading, error } = useGetMoviePageData(movieId, "reviews");

  const reviews = useMemo(() => {
    const rawResults = data?.results || [];
    return rawResults.map((review) => {
      const authorName =
        review?.author || review?.author_details?.username || "Anonymous";
      const rating = review?.author_details?.rating;
      const cleanedText = cleanReviewContent(review?.content);

      return {
        id: review.id,
        authorName,
        initials: getInitials(authorName),
        avatarUrl: resolveAvatarUrl(review?.author_details?.avatar_path),
        rating,
        starsOutOf5:
          typeof rating === "number" ? Math.round((rating / 2) * 2) / 2 : null,
        relativeDate: formatRelativeDate(review?.created_at),
        cleanedText,
        isLong: cleanedText.length > 170,
        url: isSafeHttpsUrl(review?.url) ? review.url.trim() : null,
      };
    });
  }, [data?.results]);

  const averageRating = useMemo(() => {
    const rated = reviews
      .map((r) => r.rating)
      .filter((r) => typeof r === "number");
    if (!rated.length) return null;
    const sum = rated.reduce((acc, val) => acc + val, 0);
    return (sum / rated.length).toFixed(1);
  }, [reviews]);

  return { reviews, averageRating, loading, error };
};

export default useMovieReviews;
