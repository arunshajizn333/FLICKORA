import React from "react";

const MovieCardShimmer = ({ className = "" }) => {
  return (
    <div
      className={`w-[132px] sm:w-44 md:w-48 shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-[#131720] border border-[#1e2430] animate-pulse ${className}`}
    >
      <div className="w-full h-full bg-[#1a202c]/60" />
    </div>
  );
};

export default MovieCardShimmer;
