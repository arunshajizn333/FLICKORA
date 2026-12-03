import { auth } from "../../../shared/config/firebase";

const MAX_PROMPT_LENGTH = 300;
const MAX_TITLES = 5;
const MAX_TITLE_LENGTH = 100;

export const sanitizeRecommendationTitles = (rawTitles = []) => {
  if (!Array.isArray(rawTitles)) return [];
  const seen = new Set();
  const result = [];

  for (const title of rawTitles) {
    if (typeof title !== "string") continue;
    const cleaned = title.trim().slice(0, MAX_TITLE_LENGTH);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
    if (result.length >= MAX_TITLES) break;
  }

  return result;
};

const getMovieRecommendations = async (searchValue, { signal } = {}) => {
  const trimmed =
    typeof searchValue === "string"
      ? searchValue.trim().slice(0, MAX_PROMPT_LENGTH)
      : "";
  if (!trimmed) return [];

  const endpoint = process.env.REACT_APP_AI_PROXY_URL || "/api/recommend";
  const idToken = auth.currentUser ? await auth.currentUser.getIdToken() : "";

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
    },
    body: JSON.stringify({ query: trimmed }),
    signal,
  });

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      "AI recommendation service is not connected yet. Deploy api/recommend.js and set REACT_APP_AI_PROXY_URL."
    );
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody?.error || `Recommendation request failed (${res.status})`
    );
  }

  const data = await res.json();
  return sanitizeRecommendationTitles(data?.titles);
};

export default getMovieRecommendations;
