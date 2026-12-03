import React, { useRef, useState } from "react";
import useMovieReviews from "../../hooks/useMovieReviews";
import StarRating from "./StarRating";

const ReviewCard = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const {
    authorName,
    initials,
    avatarUrl,
    rating,
    starsOutOf5,
    relativeDate,
    cleanedText,
    isLong,
    url,
  } = review;

  return (
    <article className="shrink-0 w-[85%] sm:w-[48%] lg:w-[calc((100%-2rem)/3)] snap-start rounded-xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 hover:border-purple-400/40 hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)] transition-all duration-300 p-4 flex flex-col justify-between gap-3">
      <div>
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-full overflow-hidden bg-zinc-800 ring-2 ring-purple-400/25 flex items-center justify-center">
              {avatarUrl && !imgFailed ? (
                <img
                  src={avatarUrl}
                  alt={authorName}
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs font-semibold text-purple-200">
                  {initials}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h3
                title={authorName}
                className="text-sm font-semibold text-white truncate"
              >
                {authorName}
              </h3>
              {relativeDate && (
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  {relativeDate}
                </p>
              )}
            </div>
          </div>

          <div className="shrink-0 pt-0.5">
            <StarRating rating10={rating} starsOutOf5={starsOutOf5} />
          </div>
        </div>

        <p
          className={`mt-3 text-xs sm:text-[13px] leading-relaxed text-zinc-300 ${
            expanded ? "" : "line-clamp-4"
          }`}
        >
          {cleanedText || "No written review provided."}
        </p>
      </div>

      {(isLong || url) && (
        <div className="flex items-center justify-between pt-1">
          {isLong ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-medium text-purple-400 hover:text-purple-300 transition"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          ) : (
            <span />
          )}

          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-zinc-400 hover:text-white transition"
            >
              Full review ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
};

const ReviewsShimmer = () => (
  <section className="w-full rounded-xl bg-[#141518] border border-[#24262b] px-4 py-3.5 sm:px-5 sm:py-4 animate-pulse">
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="h-5 w-32 bg-[#1e2430] rounded" />
      <div className="h-6 w-20 bg-[#1a1c20]/70 rounded-lg" />
    </div>
    <div className="flex gap-4 overflow-hidden">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="shrink-0 w-[85%] sm:w-[48%] lg:w-[calc((100%-2rem)/3)] rounded-xl bg-[#1a1c24] border border-white/5 p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#242836]" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-24 bg-[#242836] rounded" />
                <div className="h-2.5 w-16 bg-[#1e2430] rounded" />
              </div>
            </div>
            <div className="h-4 w-20 bg-[#242836] rounded-full" />
          </div>
          <div className="space-y-2 pt-1">
            <div className="h-3 w-full bg-[#1e2430] rounded" />
            <div className="h-3 w-5/6 bg-[#1e2430] rounded" />
            <div className="h-3 w-4/6 bg-[#1e2430] rounded" />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const MovieReviews = ({ movieId }) => {
  const { reviews, averageRating, loading, error } = useMovieReviews(movieId);
  const scrollRef = useRef(null);

  const scrollByRow = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const offset = container.clientWidth * 0.9;
    container.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  if (loading) return <ReviewsShimmer />;

  if (error) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
        <p className="text-xs sm:text-sm text-red-400">{error}</p>
      </section>
    );
  }

  if (!movieId || !reviews.length) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4">
        <h2 className="text-base font-semibold text-white">Reviews</h2>
        <p className="text-xs text-zinc-400 mt-0.5">
          No viewer reviews have been posted for this title yet.
        </p>
      </section>
    );
  }

  return (
    <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Reviews
          </h2>
          <span className="text-xs text-zinc-400">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </span>
          {averageRating && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 border border-amber-400/25 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              ★ {averageRating}/10 avg
            </span>
          )}
        </div>

        {reviews.length > 3 && (
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByRow("left")}
              aria-label="Scroll reviews left"
              className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollByRow("right")}
              aria-label="Scroll reviews right"
              className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition"
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
      >
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
};

export default MovieReviews;
