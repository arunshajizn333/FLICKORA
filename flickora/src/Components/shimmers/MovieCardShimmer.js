import React from "react";

const MovieCardShimmer = ({ className = "" }) => {
  return (
    <div
      className={`w-[132px] sm:w-44 md:w-48 shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] animate-pulse ${className}`}
    >
      <div className="w-full h-full bg-[#1a1c20]/70" />
    </div>
  );
};

export default MovieCardShimmer;
