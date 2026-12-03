/**
 * Filters TMDB video results to YouTube entries with a key and orders them
 * with Trailers first, then Teasers, then remaining clips.
 */
export const prioritizeYouTubeVideos = (videos = []) => {
  const ytVideos = videos.filter((v) => v.site === "YouTube" && v.key);
  return [
    ...ytVideos.filter((v) => v.type === "Trailer"),
    ...ytVideos.filter((v) => v.type === "Teaser"),
    ...ytVideos.filter((v) => v.type !== "Trailer" && v.type !== "Teaser"),
  ];
};

export const pickBestYouTubeVideo = (videos = []) =>
  prioritizeYouTubeVideos(videos)[0] || null;

export const checkYouTubeAvailability = async (key) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${key}`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);
    if (!res.ok) return "unavailable";
    const json = await res.json();
    return json?.error ? "unavailable" : "valid";
  } catch {
    clearTimeout(timeoutId);
    return "unknown";
  }
};
