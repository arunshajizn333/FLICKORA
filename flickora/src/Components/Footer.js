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
    <footer className="w-full bg-[#0b0e14] border-t border-[#1e2430] text-[#94a3b8]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <h4 className="text-[#f1f5f9] text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.discoverTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {discoverLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-[#f1f5f9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#f1f5f9] text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.companyTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {companyLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-[#f1f5f9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#f1f5f9] text-xs font-semibold uppercase tracking-wider mb-3">
              {t.footer.supportTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {supportLinks.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="hover:text-[#f1f5f9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-cinema text-lg text-[#f1f5f9] tracking-normal mb-2">
              Flickora <span className="text-[#38bdf8]">AI</span>
            </h4>
            <p className="text-xs text-[#94a3b8] leading-relaxed mb-4">
              {t.footer.brandDescription}
            </p>
            <p className="text-[11px] text-[#64748b]">
              © {currentYear} Flickora AI. {t.footer.rightsReserved}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
