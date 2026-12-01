import React from "react";

const MainContainerShimmer = () => {
  return (
    <div className="relative w-full h-full min-h-[360px] sm:min-h-[380px] lg:min-h-0 lg:aspect-video rounded-xl bg-[#131720] border border-[#1e2430] animate-pulse flex items-center px-11 sm:px-14">
      <div className="space-y-4 max-w-md w-full">
        <div className="h-6 w-32 bg-[#1e2430] rounded-md" />
        <div className="h-10 bg-[#1e2430] rounded-md w-3/4" />
        <div className="h-4 bg-[#1e2430] rounded w-1/2" />
        <div className="h-4 bg-[#1e2430] rounded w-full" />
        <div className="flex gap-3 pt-2">
          <div className="h-10 w-32 bg-[#0ea5e9]/30 rounded-md" />
          <div className="h-10 w-36 bg-[#1e2430] rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default MainContainerShimmer;
