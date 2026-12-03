import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../../shared/config/firebase";
import logo from "../../../assets/Flickora AI Film Ribbon Logo.png";
import lang from "../../../utils/languageConstants";
import HeaderSearch from "./HeaderSearch";
import HeaderNav from "./HeaderNav";
import HeaderAccountMenu from "./HeaderAccountMenu";
import useWatchlist from "../../../features/watchlist/hooks/useWatchlist";

const ROUTE_TAB_MAP = {
  "/AiAssistant": "AI Assistant",
  "/Trending": "Trending",
  "/WatchProviders": "Watch Providers",
  "/Watchlist": "My Watchlist",
  "/Profile": "",
  "/Home": "Home",
};

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store) => store.user);
  const t = lang.en;
  const { items: watchlistItems } = useWatchlist();

  const [activeTab, setActiveTab] = useState("Home");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (
      location.pathname === "/Profile" &&
      location.hash === "#watchlist"
    ) {
      setActiveTab("My Watchlist");
      return;
    }
    if (location.pathname in ROUTE_TAB_MAP) {
      setActiveTab(ROUTE_TAB_MAP[location.pathname]);
    }
  }, [location.pathname, location.hash]);

  const handleSignOut = () => {
    signOut(auth).catch((error) => {
      console.error("Sign out error:", error);
    });
  };

  const navItems = [
    { id: "Home", name: t.nav.home, path: "/Home" },
    { id: "Trending", name: t.nav.trending || "Trending", path: "/Trending" },
    {
      id: "Watch Providers",
      name: t.nav.watchProviders || "Watch Providers",
      path: "/WatchProviders",
    },
    {
      id: "AI Assistant",
      name: t.nav.aiAssistant,
      isAi: true,
      path: "/AiAssistant",
    },
    {
      id: "My Watchlist",
      name: t.nav.myWatchlist,
      path: "/Profile#watchlist",
    },
  ];

  const handleNavitem = (item) => {
    setActiveTab(item.id);
    setShowMobileMenu(false);
    navigate(item.path);
  };

  return (
    <header className="w-full bg-[#0b0c0e]/95 backdrop-blur-md border-b border-[#24262b] px-3 sm:px-6 lg:px-8 py-3 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center shrink-0">
          <div
            onClick={() => {
              setShowMobileMenu(false);
              if (user) {
                setActiveTab("Home");
                navigate("/Home");
              } else {
                navigate("/");
              }
            }}
            className="flex items-center cursor-pointer select-none"
          >
            <img
              src={logo}
              alt="Flickora AI"
              className="h-7 sm:h-9 lg:h-10 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </div>
        </div>

        {user && (
          <HeaderNav
            items={navItems}
            activeTab={activeTab}
            onSelect={handleNavitem}
            variant="desktop"
          />
        )}

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {user && (
            <>
              <HeaderSearch
                placeholder={t.header.searchPlaceholder}
                className="hidden sm:block w-48 md:w-56 xl:w-64"
              />

              <HeaderAccountMenu
                user={user}
                t={t}
                watchlistItems={watchlistItems}
                onSignOut={handleSignOut}
                onCloseMobileMenu={() => setShowMobileMenu(false)}
              />

              <button
                type="button"
                onClick={() => setShowMobileMenu((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={showMobileMenu}
                className="lg:hidden p-2 rounded-md text-[#9ca3af] hover:text-[#f4f4f5] hover:bg-[#141518] transition-colors shrink-0 cursor-pointer"
              >
                {showMobileMenu ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {user && showMobileMenu && (
        <div className="lg:hidden mt-3 pt-3 border-t border-[#24262b] space-y-3">
          <HeaderSearch
            placeholder={t.header.searchPlaceholder}
            className="sm:hidden w-full"
            onSelectResult={() => setShowMobileMenu(false)}
          />
          <HeaderNav
            items={navItems}
            activeTab={activeTab}
            onSelect={handleNavitem}
            variant="mobile"
          />
        </div>
      )}
    </header>
  );
};

export default Header;
