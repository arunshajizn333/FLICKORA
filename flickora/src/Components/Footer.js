import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import lang from '../utils/languageConstants';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const user = useSelector((store) => store.user);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || 'en');
  const t = lang[pageLanguage] || lang.en;

  const exploreLinks = [
    { key: 'home', label: t.nav.home, to: '/Home' },
    { key: 'trending', label: t.nav.trending || 'Trending', to: '/Trending' },
    { key: 'providers', label: t.nav.watchProviders || 'Watch Providers', to: '/WatchProviders' },
    { key: 'ai', label: t.nav.aiAssistant, to: '/AiAssistant' },
  ];

  const accountLinks = [
    { key: 'profile', label: 'Profile', to: '/Profile' },
    { key: 'watchlist', label: t.nav.myWatchlist, to: '/Profile#watchlist' },
  ];

  return (
    <footer className="w-full bg-[#0b0c0e] border-t border-[#24262b] text-[#9ca3af]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div
          className={`grid gap-6 sm:gap-8 ${
            user ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          {user && (
            <>
              <div>
                <h4 className="text-[#f4f4f5] text-xs font-semibold uppercase tracking-wider mb-3">
                  {t.footer.discoverTitle}
                </h4>
                <ul className="space-y-2 text-xs">
                  {exploreLinks.map((item) => (
                    <li key={item.key}>
                      <Link
                        to={item.to}
                        className="hover:text-[#f4f4f5] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[#f4f4f5] text-xs font-semibold uppercase tracking-wider mb-3">
                  Account
                </h4>
                <ul className="space-y-2 text-xs">
                  {accountLinks.map((item) => (
                    <li key={item.key}>
                      <Link
                        to={item.to}
                        className="hover:text-[#f4f4f5] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <div className={user ? 'col-span-2 md:col-span-1' : ''}>
            <h4 className="font-cinema text-lg text-[#f4f4f5] tracking-normal mb-2">
              Flickora <span className="text-[#e85d3f]">AI</span>
            </h4>
            <p className="text-xs text-[#9ca3af] leading-relaxed mb-4">
              {t.footer.brandDescription}
            </p>
            <p className="text-[11px] text-[#6b7280]">
              © {currentYear} Flickora AI. {t.footer.rightsReserved}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
