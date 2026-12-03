import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const DEFAULT_AVATAR = "https://avatars.githubusercontent.com/u/154526818?v=4";

const HeaderAccountMenu = ({
  user,
  t,
  watchlistItems,
  onSignOut,
  onCloseMobileMenu,
}) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const userDropdownRef = useRef(null);
  const notifDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
      if (
        notifDropdownRef.current &&
        !notifDropdownRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowDropdown(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <div className="relative shrink-0" ref={notifDropdownRef}>
        <button
          type="button"
          onClick={() => setShowNotifications((prev) => !prev)}
          aria-label={t.header.notifications}
          aria-expanded={showNotifications}
          className="relative p-2 rounded-md text-[#9ca3af] hover:text-[#f4f4f5] hover:bg-[#141518] transition-colors shrink-0 cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {watchlistItems.length > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e85d3f] rounded-full ring-2 ring-[#0b0c0e]" />
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 mt-2 w-64 bg-[#141518] border border-[#24262b] rounded-md shadow-2xl py-2 z-50 text-xs">
            <div className="px-3.5 py-2 border-b border-[#24262b] flex items-center justify-between">
              <span className="font-semibold text-[#f4f4f5]">
                {t.header.notifications}
              </span>
              <span className="text-[11px] text-[#9ca3af]">
                {watchlistItems.length} saved
              </span>
            </div>
            {watchlistItems.length === 0 ? (
              <p className="px-3.5 py-3 text-[#9ca3af]">
                No notifications yet. Add movies to your watchlist to see
                updates here.
              </p>
            ) : (
              <div className="max-h-56 overflow-y-auto divide-y divide-[#24262b]/60">
                {watchlistItems.slice(0, 4).map((movie) => (
                  <button
                    key={movie.id}
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      navigate(`/MovieDetails/${movie.id}`);
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-[#1a1c20] transition-colors cursor-pointer"
                  >
                    <p className="text-[#f4f4f5] font-medium truncate">
                      Saved: {movie.title}
                    </p>
                    <p className="text-[11px] text-[#9ca3af]">
                      In your watchlist
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative shrink-0" ref={userDropdownRef}>
        <button
          type="button"
          onClick={() => setShowDropdown((prev) => !prev)}
          aria-label="User menu"
          className="w-8 h-8 rounded-full bg-[#1a1c20] flex items-center justify-center text-[#f4f4f5] overflow-hidden border border-[#24262b] hover:border-[#4b5563] transition-colors cursor-pointer"
        >
          <img
            src={user?.photoURL || DEFAULT_AVATAR}
            alt={user?.displayName || t.header.user}
            className="w-full h-full object-cover"
          />
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-48 bg-[#141518] border border-[#24262b] rounded-md shadow-2xl py-2 z-50 text-xs">
            <div className="px-4 py-2 border-b border-[#24262b]">
              <p className="font-semibold text-[#f4f4f5] truncate">
                {user?.displayName || t.header.user}
              </p>
              <p className="text-[#6b7280] truncate">{user?.email || ""}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowDropdown(false);
                if (onCloseMobileMenu) onCloseMobileMenu();
                navigate("/Profile");
              }}
              className="w-full text-left px-4 py-2 text-[#f4f4f5] hover:bg-[#1a1c20] transition-colors cursor-pointer"
            >
              Profile Page
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="w-full text-left px-4 py-2 text-[#e85d3f] hover:bg-[#1a1c20] transition-colors cursor-pointer"
            >
              {t.header.signOut}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default HeaderAccountMenu;
