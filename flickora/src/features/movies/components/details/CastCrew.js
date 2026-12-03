import React, { useMemo, useState } from "react";
import useGetMoviePageData from "../../hooks/useMoviePageData";
import CastCrewShimmer from "../../../../components/shimmers/CastCrewShimmer";
import PersonCard from "./PersonCard";

const MAX_CAST = 15;
const MAX_CREW = 10;
const KEY_CREW_JOBS = [
  "Director",
  "Writer",
  "Screenplay",
  "Story",
  "Producer",
  "Executive Producer",
  "Director of Photography",
  "Original Music Composer",
  "Editor",
  "Production Design",
  "Costume Design",
  "Casting",
];

const getTopCast = (cast = []) =>
  [...cast]
    .filter(
      (person) =>
        person?.name &&
        !person.character?.toLowerCase().includes("(uncredited)")
    )
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .slice(0, MAX_CAST);

const getKeyCrew = (crew = []) => {
  const byId = new Map();

  crew.forEach((person) => {
    const jobIndex = KEY_CREW_JOBS.indexOf(person.job);
    if (!person?.id || jobIndex === -1) return;

    const existing = byId.get(person.id);
    if (existing) {
      if (!existing.jobs.includes(person.job)) {
        existing.jobs.push(person.job);
      }
      if (jobIndex < existing.priority) {
        existing.priority = jobIndex;
      }
    } else {
      byId.set(person.id, {
        id: person.id,
        name: person.name,
        profile_path: person.profile_path,
        jobs: [person.job],
        priority: jobIndex,
      });
    }
  });

  return Array.from(byId.values())
    .sort((a, b) => a.priority - b.priority)
    .slice(0, MAX_CREW)
    .map((person) => ({
      ...person,
      role: person.jobs.join(", "),
    }));
};

const CastCrew = ({ movieId }) => {
  const { data, loading, error } = useGetMoviePageData(movieId, "cast");
  const [activeTab, setActiveTab] = useState("cast");

  const topCast = useMemo(() => getTopCast(data?.cast), [data?.cast]);
  const keyCrew = useMemo(() => getKeyCrew(data?.crew), [data?.crew]);

  if (loading) return <CastCrewShimmer />;

  if (error) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-red-500/20 px-4 py-3">
        <p className="text-xs sm:text-sm text-red-400">{error}</p>
      </section>
    );
  }

  if (!movieId || (!topCast.length && !keyCrew.length)) {
    return (
      <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-4">
        <h2 className="text-base font-semibold text-white">
          Cast &amp; Crew unavailable
        </h2>
        <p className="text-xs text-zinc-400 mt-0.5">
          Credits haven&apos;t been listed for this title yet.
        </p>
      </section>
    );
  }

  const showingCast = activeTab === "cast" && topCast.length > 0;
  const list = showingCast ? topCast : keyCrew;

  return (
    <section className="w-full rounded-xl bg-[#0e1118]/90 border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Cast &amp; Crew
          </h2>
          <span className="text-xs text-zinc-400">
            {showingCast
              ? `Top ${topCast.length} billed`
              : `${keyCrew.length} key leads`}
          </span>
        </div>

        <div className="inline-flex rounded-lg bg-white/[0.04] border border-white/10 p-0.5">
          {topCast.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab("cast")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                showingCast
                  ? "bg-purple-600 text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Cast ({topCast.length})
            </button>
          )}
          {keyCrew.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab("crew")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                !showingCast
                  ? "bg-purple-600 text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Key Crew ({keyCrew.length})
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-1 scroll-smooth no-scrollbar">
        {list.map((person) => (
          <PersonCard
            key={person.id}
            name={person.name}
            role={showingCast ? person.character : person.role}
            profilePath={person.profile_path}
          />
        ))}
      </div>
    </section>
  );
};

export default CastCrew;
