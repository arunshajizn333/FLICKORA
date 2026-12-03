import React from "react";

const WatchProvidersShimmer = () => {
  return (
    <section className="w-full rounded-xl bg-[#141518] border border-[#24262b] px-4 py-3.5 sm:px-5 sm:py-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-5 w-32 bg-[#1e2430] rounded" />
        <div className="hidden sm:block h-3.5 w-56 bg-[#1a1c20]/70 rounded" />
      </div>

      <div className="flex flex-wrap gap-2.5">
        {[1, 2, 3, 4].map((card) => (
          <div
            key={card}
            className="flex-1 min-w-[210px] rounded-xl bg-[#1a1c20]/40 border border-[#24262b] px-3.5 py-2.5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-20 bg-[#1e2430] rounded" />
              <div className="h-3 w-14 bg-[#1a1c20]/70 rounded" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[1, 2].map((chip) => (
                <div
                  key={chip}
                  className="h-9 w-24 rounded-lg bg-[#1e2430]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WatchProvidersShimmer;
