import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import {
  FaStar,
  FaWhatsapp,
  FaShieldAlt,
  FaUserCheck,
  FaLeaf,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from 'react-icons/fa';
import { HERO_SLIDES, SITE_INFO, TRUST_PILLARS, getWhatsAppUrl } from '../data/siteData';

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [paused]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section
      id="home"
      aria-label="Royal Foot Care Trichy Hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#07090d] pt-24 pb-8"
    >
      {/* Background Slides (cross-fade without unmounting LCP image) */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              decoding={idx === 0 ? 'sync' : 'async'}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          );
        })}

        {/* Luxury Multi-Layer Gradient Scrim for WCAG Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090d]/95 via-[#07090d]/75 to-[#07090d]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-transparent to-[#07090d]/60" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 my-auto py-12 md:py-16">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold-400/30 text-xs sm:text-sm font-medium text-gold-300 mb-6">
            <FaStar className="text-gold-400" aria-hidden="true" />
            <span>{activeSlide.eyebrow}</span>
          </div>

          {/* Single Semantic H1 */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-4">
            {activeSlide.title}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-medium text-teal-300 mb-4">
            {activeSlide.subtitle}
          </p>

          <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed mb-8">
            {activeSlide.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href={getWhatsAppUrl(
                `Hi Royal Foot Care! I'd like to book a ${activeSlide.title} session in Trichy.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-slate-950 font-bold text-base shadow-teal-glow transition-all duration-200 hover:-translate-y-0.5"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              Book Session via WhatsApp
            </a>

            <Link
              to="pricing"
              smooth
              duration={500}
              offset={-80}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-base cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
            >
              Explore Pricing &amp; Packages
              <FaArrowRight className="text-sm text-gold-300" aria-hidden="true" />
            </Link>
          </div>

          {/* Slide Controls + Quick Indicators */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous highlight slide"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next highlight slide"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === current ? 'w-8 bg-teal-400' : 'w-2.5 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust & Credibility Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 mt-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#0d1218]/85 backdrop-blur-xl border border-white/10 shadow-luxury">
          {TRUST_PILLARS.map((pillar, index) => {
            const icons = [FaUserCheck, FaStar, FaShieldAlt, FaLeaf];
            const Icon = icons[index];
            return (
              <div key={pillar.label} className="flex items-start gap-3">
                <span className="mt-0.5 p-2 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 shrink-0">
                  <Icon className="text-base" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white leading-snug">{pillar.label}</p>
                  <p className="text-xs text-slate-400 leading-snug mt-0.5">{pillar.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="sr-only">
          {SITE_INFO.brandName} — {SITE_INFO.fullAddress}. Call {SITE_INFO.phoneDisplay}.
        </p>
      </div>
    </section>
  );
}
