import React from "react";

const MainContainerShimmer = () => {
  return (
    <div className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] rounded-xl bg-[#141518] border border-[#24262b] animate-pulse flex items-center px-8 sm:px-14">
      <div className="space-y-4 max-w-md w-full">
        <div className="h-6 w-32 bg-[#24262b] rounded-md" />
        <div className="h-10 bg-[#24262b] rounded-md w-3/4" />
        <div className="h-4 bg-[#24262b] rounded w-1/2" />
        <div className="h-4 bg-[#24262b] rounded w-full" />
        <div className="flex gap-3 pt-2">
          <div className="h-10 w-32 bg-[#f4f4f5]/20 rounded-md" />
          <div className="h-10 w-36 bg-[#24262b] rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default MainContainerShimmer;
