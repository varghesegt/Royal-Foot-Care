import React from 'react';
import { m } from 'framer-motion';
import { FaSpa, FaHeart, FaLeaf, FaCheckCircle, FaStar } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { SITE_INFO } from '../data/siteData';

export default function About() {
  return (
    <section
      id="about"
      className="below-fold-section relative bg-[#07090d] text-slate-100 py-20 lg:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <m.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-3">
            Our Sanctuary in Melapudur, Trichy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-teal-400">Royal Foot Care</span>, Trichy
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Where ancient reflexology science meets serene, modern wellness care for both women and men.
          </p>
        </m.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Framed Visual */}
          <m.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-luxury bg-[#0d1218]">
              <img
                src="/img4-card.jpg"
                alt="Certified therapist performing foot reflexology therapy at Royal Foot Care in Melapudur, Trichy"
                width="960"
                height="638"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover aspect-[3/2]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#07090d]/85 backdrop-blur-md border border-white/10">
                <div>
                  <div className="flex items-center gap-1.5 text-gold-400 text-sm font-semibold">
                    <FaStar aria-hidden="true" />
                    <span>{SITE_INFO.googleRating} / 5.0 Google Rating</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {SITE_INFO.happyClients} satisfied guests across Tiruchirappalli
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/15 text-teal-300 border border-teal-400/25 shrink-0">
                  Women-Friendly
                </span>
              </div>
            </div>
          </m.div>

          {/* Editorial Copy */}
          <m.div
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
              Authentic Foot Reflexology &amp; Holistic Wellness in the Heart of Trichy
            </h3>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              At <strong className="text-white">Royal Foot Care</strong>, we specialize in{' '}
              <strong className="text-teal-300 font-medium">therapeutic foot reflexology</strong>,{' '}
              <strong className="text-teal-300 font-medium">pain-relief foot massage</strong>, and{' '}
              <strong className="text-teal-300 font-medium">hygienic botanical pedicures</strong>.
              Whether you are managing daily work stress, standing fatigue, hormonal discomfort, or
              chronic heel pain, our certified therapists tailor every pressure-point session to your
              body&apos;s exact needs.
            </p>

            <ul className="space-y-3 text-sm sm:text-base text-slate-300">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-teal-400 mt-1 shrink-0" aria-hidden="true" />
                <span>Dedicated female therapists in private spaces for women guests</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-teal-400 mt-1 shrink-0" aria-hidden="true" />
                <span>Sanitized tools, single-use liners, and freshly laundered spa towels</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-teal-400 mt-1 shrink-0" aria-hidden="true" />
                <span>Convenient Melapudur location — minutes from Cantonment &amp; Central Bus Stand</span>
              </li>
            </ul>

            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#0d1218] border border-white/10 text-center">
                <FaSpa className="text-2xl text-teal-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold text-white">Certified Staff</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0d1218] border border-white/10 text-center">
                <FaLeaf className="text-2xl text-gold-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold text-white">Organic Oils</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0d1218] border border-white/10 text-center">
                <FaHeart className="text-2xl text-teal-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold text-white">500+ Clients</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="services"
                smooth
                duration={500}
                offset={-80}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-teal-200 cursor-pointer underline underline-offset-4 decoration-teal-500/40"
              >
                Explore our 6 specialized therapies →
              </Link>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
