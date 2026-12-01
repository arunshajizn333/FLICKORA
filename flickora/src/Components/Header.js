import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebase';
import logo from '../assets/Flickora AI Film Ribbon Logo.png';
import { SUPPORTED_LANGUAGES } from "../utils/constants"
import { addUserLanguage } from '../utils/reduxStore/userSettings';
import lang from '../utils/languageConstants';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store) => store.user);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || 'en');
  const t = lang[pageLanguage] || lang.en;
  const dispatch = useDispatch()

  const [activeTab, setActiveTab] = useState('Home');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const langDropdownRef = useRef(null);

  const selectedLanguageObj =
    SUPPORTED_LANGUAGES.find((item) => item.identifier === pageLanguage) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target)
      ) {
        setShowLangDropdown(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowLangDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (location.pathname === '/AiAssistant') {
      setActiveTab('AI Assistant');
    } else if (location.pathname === '/Home') {
      setActiveTab((prev) => (prev === 'AI Assistant' ? 'Home' : prev));
    }
  }, [location.pathname]);


  const handleSignOut = () => {
    signOut(auth).catch((error) => {
      console.error('Sign out error:', error);
    });
  };

  const navItems = [
    {
      id: 'Home',
      name: t.nav.home,
      path: "/Home"
    },
    {
      id: 'Explore',
      name: t.nav.explore,
      path: "/Home"
    },
    {
      id: 'AI Assistant',
      name: t.nav.aiAssistant,
      isAi: true,
      path: "/AiAssistant"
    },
    {
      id: 'Actors',
      name: t.nav.actors,
      path: "/Home"
    },
    {
      id: 'My Watchlist',
      name: t.nav.myWatchlist,
      path: "/Home"
    },
  ];

  const handleLanguageSelect = (lang) => {
    if (lang) {
      dispatch(addUserLanguage(lang));
    }
  };


  const handleNavitem = (item) => {
    setActiveTab(item.id)
    setShowMobileMenu(false)
    navigate(item.path)
  }

  return (
    <header className="w-full bg-[#0b0e14] border-b border-[#1e2430] px-3 sm:px-6 lg:px-8 py-3 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
      {/* Left: Brand Logo */}
      <div className="flex items-center shrink-0">
        <div
          onClick={() => {
            setShowMobileMenu(false);
            if (user) {
              setActiveTab('Home');
              navigate('/Home');
            } else {
              navigate('/');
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

      {/* Center: Nav Items (Only when logged in) */}
      {user && (
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavitem(item)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${isActive
                  ? 'bg-[#131720] text-[#f1f5f9] border border-[#0ea5e9]/50'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#131720]'
                  }`}
              >
                {item.isAi && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shrink-0" />
                )}
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Right: Search, Language, Notifications, User Avatar & Mobile Menu */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {user && (
          <div className="relative hidden sm:flex items-center">
            <svg
              className="w-4 h-4 text-[#64748b] absolute left-3.5 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder={t.header.searchPlaceholder}
              className="w-44 md:w-52 xl:w-64 bg-[#131720] text-xs sm:text-sm text-[#f1f5f9] placeholder-[#64748b] rounded-md pl-9 pr-4 py-2 border border-[#1e2430] focus:outline-none focus:border-[#0ea5e9] transition-colors"
            />
          </div>
        )}

        {/* Custom Language Selector */}
        <div className="relative" ref={langDropdownRef}>
          <button
            type="button"
            aria-label="Language"
            aria-haspopup="listbox"
            aria-expanded={showLangDropdown}
            onClick={() => setShowLangDropdown((prev) => !prev)}
            className={`flex items-center gap-1.5 sm:gap-2 bg-[#131720] hover:bg-[#1a202c] text-[#f1f5f9] text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md border transition-colors cursor-pointer ${
              showLangDropdown
                ? 'border-[#0ea5e9] text-[#f1f5f9]'
                : 'border-[#1e2430] hover:border-[#2d3646]'
            }`}
          >
            <svg
              className="w-3.5 h-3.5 text-[#38bdf8] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span className="whitespace-nowrap">{selectedLanguageObj.name}</span>
            <svg
              className={`w-3.5 h-3.5 text-[#64748b] shrink-0 transition-transform duration-200 ${
                showLangDropdown ? 'rotate-180 text-[#f1f5f9]' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showLangDropdown && (
            <div
              role="listbox"
              aria-label="Select language"
              className="absolute right-0 mt-2 w-40 bg-[#131720] border border-[#1e2430] rounded-md shadow-[0_12px_32px_rgba(0,0,0,0.65)] py-1.5 z-50"
            >
              {SUPPORTED_LANGUAGES.map((item) => {
                const isSelected = item.identifier === pageLanguage;
                return (
                  <button
                    key={item.identifier}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      handleLanguageSelect(item.identifier);
                      setShowLangDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1a202c] text-[#f1f5f9] font-medium'
                        : 'text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1a202c]'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isSelected && (
                      <svg
                        className="w-3.5 h-3.5 text-[#38bdf8] shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {user && (
          <>
            {/* Notification Bell */}
            <button
              type="button"
              aria-label={t.header.notifications}
              className="relative p-2 rounded-md text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#131720] transition-colors shrink-0"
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
              {/* Cyan Notification Badge Dot */}
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0ea5e9] rounded-full ring-2 ring-[#0b0e14]" />
            </button>

            {/* User Profile Avatar with dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setShowDropdown((prev) => !prev)}
                aria-label="User menu"
                className="w-8 h-8 rounded-full bg-[#1a202c] flex items-center justify-center text-[#f1f5f9] overflow-hidden border border-[#2d3646] hover:border-[#0ea5e9] transition-colors cursor-pointer"
              >
                <img
                  src={
                    user?.photoURL ||
                    "https://avatars.githubusercontent.com/u/154526818?v=4"
                  }
                  alt={user?.displayName || t.header.user}
                  className="w-full h-full object-cover"
                />
              </button>

              {/* User Dropdown */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-[#131720] border border-[#1e2430] rounded-md shadow-2xl py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-[#1e2430]">
                    <p className="font-semibold text-[#f1f5f9] truncate">
                      {user?.displayName || t.header.user}
                    </p>
                    <p className="text-[#64748b] truncate">{user?.email || ''}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2 text-rose-400 hover:bg-[#1a202c] transition-colors"
                  >
                    {t.header.signOut}
                  </button>
                </div>
              )}
            </div>

            {/* Mobile & Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setShowMobileMenu((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={showMobileMenu}
              className="lg:hidden p-2 rounded-md text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#131720] transition-colors shrink-0 cursor-pointer"
            >
              {showMobileMenu ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </>
        )}
      </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {user && showMobileMenu && (
        <div className="lg:hidden mt-3 pt-3 border-t border-[#1e2430] space-y-3">
          <div className="relative flex sm:hidden items-center">
            <svg
              className="w-4 h-4 text-[#64748b] absolute left-3.5 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder={t.header.searchPlaceholder}
              className="w-full bg-[#131720] text-xs text-[#f1f5f9] placeholder-[#64748b] rounded-md pl-9 pr-4 py-2 border border-[#1e2430] focus:outline-none focus:border-[#0ea5e9]"
            />
          </div>

          <nav className="flex flex-wrap gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavitem(item)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#131720] text-[#f1f5f9] border border-[#0ea5e9]/50'
                      : 'text-[#94a3b8] hover:text-[#f1f5f9] bg-[#131720]'
                  }`}
                >
                  {item.isAi && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shrink-0" />
                  )}
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
