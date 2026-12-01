import React from 'react';
import { useSelector } from 'react-redux';
import lang from '../utils/languageConstants';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || 'en');
  const t = lang[pageLanguage] || lang.en;

  const discoverLinks = [
    { key: 'trending', label: t.footer.trendingMovies, href: '/' },
    { key: 'topRated', label: t.footer.topRated, href: '/' },
    { key: 'newReleases', label: t.footer.newReleases, href: '/' },
    { key: 'genres', label: t.footer.genres, href: '/' },
  ];

  const companyLinks = [
    { key: 'about', label: t.footer.aboutUs, href: '/' },
    { key: 'careers', label: t.footer.careers, href: '/' },
    { key: 'press', label: t.footer.press, href: '/' },
  ];

  const supportLinks = [
    { key: 'help', label: t.footer.helpCenter, href: '/' },
    { key: 'contact', label: t.footer.contactUs, href: '/' },
    { key: 'privacy', label: t.footer.privacyPolicy, href: '/' },
    { key: 'terms', label: t.footer.termsOfService, href: '/' },
  ];

  return (
    <footer className="w-full bg-[#0b0b0f] border-t border-neutral-800/80 text-neutral-400">
      <div className="w-full max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.discoverTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {discoverLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-neutral-200 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.companyTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {companyLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-neutral-200 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.supportTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {supportLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-neutral-200 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-3">
              Flickora AI
            </h4>
            <p className="text-xs text-neutral-500 leading-relaxed mb-4">
              {t.footer.brandDescription}
            </p>
            <p className="text-[11px] text-neutral-600">
              © {currentYear} Flickora AI. {t.footer.rightsReserved}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
