import React from 'react';
import { m } from 'framer-motion';
import { FaGoogle, FaStar, FaUsers, FaQuoteLeft, FaExternalLinkAlt } from 'react-icons/fa';
import { TESTIMONIALS_DATA, SITE_INFO } from '../data/siteData';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="below-fold-section bg-[#07090d] text-slate-100 py-20 lg:py-24 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <m.div
          className="text-center max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-3">
            Verified Trichy Client Stories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-teal-400">Clients Say</span>
          </h2>

          {/* Rating Summary Strip */}
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 px-6 py-4 rounded-2xl bg-[#0e141c] border border-white/10 shadow-luxury">
            <a
              href={SITE_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-gold-300 hover:text-gold-400 transition-colors font-semibold"
              aria-label="Read Royal Foot Care reviews on Google"
            >
              <FaGoogle className="text-xl" aria-hidden="true" />
              <span>{SITE_INFO.googleRating}/5.0 Google Rating</span>
              <FaExternalLinkAlt className="text-xs opacity-75" aria-hidden="true" />
            </a>
            <span className="hidden sm:inline h-5 w-px bg-white/15" aria-hidden="true" />
            <div className="inline-flex items-center gap-2.5 text-teal-300 font-semibold">
              <FaUsers className="text-xl" aria-hidden="true" />
              <span>{SITE_INFO.happyClients} Happy Clients</span>
            </div>
          </div>
        </m.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item, index) => (
            <m.article
              key={item.name}
              className="relative flex flex-col bg-[#0e141c] border border-white/10 rounded-3xl p-6 shadow-luxury hover:border-teal-400/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <FaQuoteLeft
                className="text-teal-500/20 text-3xl mb-3"
                aria-hidden="true"
              />

              <div
                className="flex items-center gap-1 mb-3"
                aria-label={`Rated ${item.rating} out of 5 stars`}
              >
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} className="text-gold-400 text-sm" aria-hidden="true" />
                ))}
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-6 flex-1">
                &ldquo;{item.feedback}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{item.name}</h3>
                  <p className="text-xs text-teal-300">{item.service}</p>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-400">
                  Google Review
                </span>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
