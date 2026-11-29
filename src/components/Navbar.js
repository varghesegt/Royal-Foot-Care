import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { SITE_INFO, getWhatsAppUrl } from '../data/siteData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07090d]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-[#07090d]/85 via-[#07090d]/45 to-transparent'
      }`}
    >
      {/* Subtle Top Utility Bar on Desktop */}
      <div className="hidden lg:block border-b border-white/5 bg-[#07090d]/70">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-teal-400" aria-hidden="true" />
              Melapudur, Tiruchirappalli (Trichy)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaClock className="text-gold-400" aria-hidden="true" />
              {SITE_INFO.hours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
            >
              <FaPhoneAlt className="text-teal-400" aria-hidden="true" />
              {SITE_INFO.phoneDisplay}
            </a>
            <span className="text-gold-300 font-medium">★ {SITE_INFO.googleRating} Google Rated</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <Link
          to="home"
          smooth
          duration={500}
          className="flex items-center gap-3 cursor-pointer group"
          aria-label="Royal Foot Care Home"
        >
          <img
            src="/logo192.png"
            alt="Royal Foot Care emblem"
            width="38"
            height="35"
            className="w-9 h-9 rounded-full object-cover ring-1 ring-gold-400/40 shadow-sm"
          />
          <div className="leading-tight">
            <span className="block font-display text-2xl font-bold tracking-wide text-white group-hover:text-teal-300 transition-colors">
              Royal Foot Care
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-gold-300/90">
              Reflexology &amp; Wellness Spa
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(({ id, label }) => (
            <Link
              key={id}
              to={id}
              spy
              smooth
              duration={500}
              offset={-82}
              activeClass="text-teal-300 after:w-full"
              className="relative py-1 text-sm font-medium text-slate-200 hover:text-teal-300 cursor-pointer transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-teal-400 after:to-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl('Hi! I would like to book a reflexology session at Royal Foot Care, Trichy.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 shadow-teal-glow transition-all duration-200 hover:-translate-y-0.5"
          >
            <FaWhatsapp className="text-base" aria-hidden="true" />
            Book Session
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-2xl text-slate-100 hover:bg-white/10 transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#0a0e14]/98 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            {NAV_ITEMS.map(({ id, label }) => (
              <Link
                key={id}
                to={id}
                smooth
                duration={500}
                offset={-76}
                onClick={closeMenu}
                className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-teal-500/15 border border-white/5 text-sm font-medium text-slate-100 hover:text-teal-300 transition-colors text-center cursor-pointer"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href={getWhatsAppUrl('Hi! I would like to book a session at Royal Foot Care, Trichy.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-500 text-slate-950 font-semibold text-sm"
            >
              <FaWhatsapp /> Book on WhatsApp
            </a>
            <a
              href={SITE_INFO.phoneHref}
              onClick={closeMenu}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm"
            >
              <FaPhoneAlt /> Call {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
