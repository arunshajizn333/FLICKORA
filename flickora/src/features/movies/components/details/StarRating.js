import React, { useId } from "react";

const STAR_PATH =
  "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z";

const StarRating = ({ rating10, starsOutOf5 }) => {
  const gradientPrefix = useId();

  if (typeof rating10 !== "number") {
    return (
      <span className="text-[11px] font-medium text-zinc-400 bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded-full">
        Unrated
      </span>
    );
  }

  const stars =
    typeof starsOutOf5 === "number"
      ? starsOutOf5
      : Math.round((rating10 / 2) * 2) / 2;

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${rating10} out of 10`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = stars >= star;
          const half = !filled && stars >= star - 0.5;

          return (
            <svg
              key={star}
              viewBox="0 0 20 20"
              className={`w-3.5 h-3.5 ${
                filled || half ? "text-amber-400" : "text-zinc-600"
              }`}
              fill="currentColor"
              aria-hidden="true"
            >
              {half ? (
                <>
                  <defs>
                    <linearGradient id={`${gradientPrefix}-half-${star}`}>
                      <stop offset="50%" stopColor="currentColor" />
                      <stop offset="50%" stopColor="#52525b" />
                    </linearGradient>
                  </defs>
                  <path
                    fill={`url(#${gradientPrefix}-half-${star})`}
                    d={STAR_PATH}
                  />
                </>
              ) : (
                <path d={STAR_PATH} />
              )}
            </svg>
          );
        })}
      </div>
      <span className="text-[11px] font-semibold text-amber-300/90">
        {rating10}/10
      </span>
    </div>
  );
};

export default StarRating;
