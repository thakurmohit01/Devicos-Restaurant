import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Dining & Bar', href: '#dining-bar' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F0D0C]/95 backdrop-blur-md border-b border-[#C9A45C]/20 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#0F0D0C]/90 via-[#0F0D0C]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={closeMenu}
            className="group flex flex-col focus:outline-none"
            aria-label="Devicos Restaurant & D Lounge Bar Home"
          >
            <span className="font-serif text-2xl sm:text-[1.7rem] font-bold tracking-[0.22em] text-[#F5EFE6] group-hover:text-[#C9A45C] transition-colors">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#C9A45C] -mt-1 font-medium">
              {BUSINESS_INFO.tagline} • Shimla
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide text-[#F5EFE6]/85 hover:text-[#C9A45C] transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C9A45C] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.mobileDial}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#B8AFA6] hover:text-[#C9A45C] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>{BUSINESS_INFO.mobileDisplay}</span>
            </a>

            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-[#C9A45C] hover:bg-[#DDBB77] text-[#0F0D0C] font-semibold text-sm px-5 py-2.5 rounded-full shadow-gold transition-all duration-300 hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book a Table</span>
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#booking"
              onClick={closeMenu}
              className="bg-[#C9A45C] hover:bg-[#DDBB77] text-[#0F0D0C] font-semibold text-xs px-3.5 py-2 rounded-full transition-colors"
            >
              Book a Table
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl border border-[#C9A45C]/30 bg-[#181412]/80 text-[#F5EFE6] hover:border-[#C9A45C] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5 text-[#C9A45C]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={closeMenu}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Slide-over Panel */}
        <aside
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-[#181412] border-l border-[#C9A45C]/25 shadow-2xl p-6 pt-24 flex flex-col justify-between transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#C9A45C] mb-4 px-3">
              Explore Devicos
            </p>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block px-3 py-3 rounded-xl font-serif text-xl text-[#F5EFE6] hover:bg-[#211C19] hover:text-[#C9A45C] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="border-t border-[#C9A45C]/20 pt-6 space-y-4">
            <a
              href="#booking"
              onClick={closeMenu}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C9A45C] hover:bg-[#DDBB77] text-[#0F0D0C] font-semibold text-sm px-5 py-3.5 rounded-xl shadow-gold transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Reserve Your Table</span>
            </a>

            <div className="text-xs text-[#B8AFA6] space-y-1 px-1">
              <p className="font-medium text-[#F5EFE6]">{BUSINESS_INFO.shortAddress}</p>
              <p>{BUSINESS_INFO.hours}</p>
              <p className="pt-1">
                Mobile:{' '}
                <a href={`tel:${BUSINESS_INFO.mobileDial}`} className="text-[#C9A45C] underline">
                  {BUSINESS_INFO.mobileDisplay}
                </a>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
