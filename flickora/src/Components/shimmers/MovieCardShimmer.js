import React from "react";

const MovieCardShimmer = ({ className = "" }) => {
  return (
    <div
      className={`w-[122px] sm:w-[152px] md:w-[168px] shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-[#141518] border border-[#24262b] animate-pulse ${className}`}
    >
      <div className="w-full h-full bg-[#1a1c20]/70" />
    </div>
  );
};

export default MovieCardShimmer;
