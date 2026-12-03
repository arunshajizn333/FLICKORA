import React from "react";

const CastCrewShimmer = () => {
  return (
    <section className="w-full rounded-xl bg-[#141518] border border-[#24262b] px-4 py-3.5 sm:px-5 sm:py-4 animate-pulse">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="h-5 w-36 bg-[#1e2430] rounded" />
        <div className="h-7 w-36 bg-[#1a1c20]/70 rounded-lg" />
      </div>

      <div className="flex gap-4 overflow-hidden">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div
            key={item}
            className="shrink-0 w-28 sm:w-32 flex flex-col items-center gap-2"
          >
            <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-full bg-[#1e2430]" />
            <div className="h-3.5 w-20 bg-[#1e2430] rounded" />
            <div className="h-3 w-16 bg-[#1a1c20]/70 rounded" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CastCrewShimmer;
