import React from 'react';
import { m } from 'framer-motion';
import { FaMapMarkerAlt, FaCheckCircle, FaDirections } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { CONDITIONS_SUPPORTED, TRICHY_AREAS_SERVED, SITE_INFO } from '../data/siteData';

export default function LocalSeoSection() {
  return (
    <section
      id="trichy-guide"
      aria-label="Foot Reflexology Care Areas and Neighborhoods Served in Trichy"
      className="below-fold-section py-16 lg:py-20 px-4 sm:px-6 bg-[#090d13] border-t border-white/5 text-slate-100"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Wellness Concerns Supported */}
        <m.div
          className="lg:col-span-7 bg-[#0e141c] border border-white/10 rounded-3xl p-7 sm:p-8 shadow-luxury"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-2">
            Holistic Relief in Tiruchirappalli
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            Why Trichy Residents &amp; Travelers Choose{' '}
            <span className="text-teal-400">Royal Foot Care</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed">
            Searching for trusted <strong className="text-white">foot reflexology near me in Trichy</strong>?
            Our ground-floor studio combines certified pressure-point bodywork with spotless hygiene for everyday relief:
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {CONDITIONS_SUPPORTED.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-[#111822] border border-white/5"
              >
                <div className="flex items-start gap-2.5">
                  <FaCheckCircle className="text-teal-400 mt-1 shrink-0 text-sm" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-4 text-xs sm:text-sm font-medium">
            <Link
              to="services"
              smooth
              duration={500}
              offset={-80}
              className="text-teal-300 hover:text-teal-200 cursor-pointer underline underline-offset-4"
            >
              Explore Reflexology &amp; Pedicure Therapies
            </Link>
            <Link
              to="pricing"
              smooth
              duration={500}
              offset={-80}
              className="text-gold-300 hover:text-gold-200 cursor-pointer underline underline-offset-4"
            >
              View Foot Reflexology Prices in Trichy
            </Link>
          </div>
        </m.div>

        {/* Right: Trichy Neighborhoods & Landmarks */}
        <m.div
          className="lg:col-span-5 bg-[#0e141c] border border-white/10 rounded-3xl p-7 sm:p-8 shadow-luxury"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-2">
            Central Trichy Accessibility
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            Serving All of <span className="text-teal-400">Tiruchirappalli</span>
          </h2>
          <p className="text-sm text-slate-300 mb-5 leading-relaxed">
            Located on the ground floor in <strong className="text-white">Melapudur (620001)</strong>, our
            reflexology &amp; pedicure spa is quick to reach across Trichy:
          </p>

          <ul className="space-y-2.5 mb-6">
            {TRICHY_AREAS_SERVED.map((loc) => (
              <li
                key={loc.area}
                className="flex items-center justify-between gap-3 text-xs sm:text-sm py-2 px-3 rounded-xl bg-white/[0.03] border border-white/5"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-white">
                  <FaMapMarkerAlt className="text-teal-400 text-xs shrink-0" aria-hidden="true" />
                  {loc.area}
                </span>
                <span className="text-slate-400 text-right">{loc.note}</span>
              </li>
            ))}
          </ul>

          <a
            href={SITE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-teal-500 text-white hover:text-slate-950 font-semibold text-sm transition-all"
          >
            <FaDirections aria-hidden="true" />
            Get Google Maps Directions to Melapudur
          </a>
        </m.div>
      </div>
    </section>
  );
}
