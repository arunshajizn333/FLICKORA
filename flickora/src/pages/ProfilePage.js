import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import ProfileHeaderCard from "../components/Profile/ProfileHeaderCard";
import WatchlistSection from "../components/Profile/WatchlistSection";

const ProfilePage = ({ focusWatchlist = false }) => {
  const location = useLocation();
  const watchlistSectionRef = useRef(null);

  useEffect(() => {
    if (focusWatchlist || location.hash === "#watchlist") {
      watchlistSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [focusWatchlist, location.hash]);

  return (
    <main className="min-h-screen w-full bg-[#0b0c0e] text-[#f4f4f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        <ProfileHeaderCard />
        <WatchlistSection sectionRef={watchlistSectionRef} />
      </div>
    </main>
  );
};

export default ProfilePage;
