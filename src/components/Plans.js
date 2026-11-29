import React, { useState } from 'react';
import { m } from 'framer-motion';
import { FaClock, FaCalendarAlt, FaCheck, FaWhatsapp, FaCrown } from 'react-icons/fa';
import { INDIVIDUAL_PLANS, VALUE_PACKAGES, getWhatsAppUrl } from '../data/siteData';

export default function Plans() {
  const [activeTab, setActiveTab] = useState('all');

  const showIndividual = activeTab === 'all' || activeTab === 'individual';
  const showPackages = activeTab === 'all' || activeTab === 'packages';

  return (
    <section
      id="pricing"
      className="below-fold-section py-20 lg:py-24 px-4 sm:px-6 bg-[#0b0f15] border-y border-white/5 text-slate-100"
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
            Transparent Rates • Zero Hidden Charges
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Services &amp; <span className="text-teal-400">Value Packages</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Choose a single restorative session or save significantly with our flexible multi-hour wellness memberships.
          </p>

          {/* Filter Tabs */}
          <div
            className="inline-flex p-1.5 rounded-full bg-[#121922] border border-white/10"
            role="tablist"
            aria-label="Pricing categories"
          >
            {[
              { id: 'all', label: 'All Plans' },
              { id: 'individual', label: 'Single Sessions' },
              { id: 'packages', label: 'Value Packages' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-teal-500 text-slate-950 shadow-teal-glow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </m.div>

        {/* Individual Sessions */}
        {showIndividual && (
          <div className="mb-16">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white text-center mb-8">
              Individual Therapy Sessions
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {INDIVIDUAL_PLANS.map((plan, index) => (
                <m.div
                  key={plan.title}
                  className={`relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                    plan.popular
                      ? 'bg-gradient-to-b from-[#132229] to-[#0f161f] border-2 border-teal-400/60 shadow-teal-glow'
                      : 'bg-[#111720] border border-white/10 shadow-luxury hover:border-teal-400/30'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true, amount: 0.15 }}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-6 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-400 text-slate-950 shadow-md">
                      Client Favorite
                    </span>
                  )}

                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-300 mb-1">
                    {plan.highlight}
                  </span>
                  <h4 className="text-xl font-bold text-white mb-3">{plan.title}</h4>

                  <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-white/10">
                    <span className="text-3xl font-extrabold text-teal-300">{plan.price}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-300 bg-white/5 px-3 py-1 rounded-full">
                      <FaClock className="text-teal-400 text-xs" aria-hidden="true" />
                      {plan.duration}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-slate-300 mb-6 flex-1">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <FaCheck className="text-teal-400 text-xs shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={getWhatsAppUrl(
                      `Hi Royal Foot Care! I'd like to book *${plan.title}* (${plan.duration} — ${plan.price}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl font-semibold text-sm transition-all ${
                      plan.popular
                        ? 'bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-teal-glow'
                        : 'bg-white/10 hover:bg-teal-500 text-white hover:text-slate-950'
                    }`}
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Book Now
                  </a>
                </m.div>
              ))}
            </div>
          </div>
        )}

        {/* Value Packages */}
        {showPackages && (
          <div>
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Value Wellness Packages
              </h3>
              <p className="text-sm text-slate-400">
                Redeem flexibly across multiple visits — lowest hourly rates in Trichy.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-7 items-stretch">
              {VALUE_PACKAGES.map((pkg, index) => (
                <m.div
                  key={pkg.title}
                  className={`relative flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                    pkg.popular
                      ? 'bg-gradient-to-b from-[#162228] via-[#111922] to-[#0e141c] border-2 border-gold-400/70 shadow-gold-glow'
                      : 'bg-[#111720] border border-white/10 shadow-luxury hover:border-gold-400/35'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  viewport={{ once: true, amount: 0.15 }}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-gold-400 to-gold-300 text-slate-950 shadow-md">
                      <FaCrown className="text-[11px]" aria-hidden="true" />
                      Best Value
                    </span>
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-2xl font-bold text-white">
                      {pkg.title} Package
                    </h4>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
                      {pkg.effectiveRate}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-gold-300 mb-4">{pkg.savings}</p>

                  <p className="text-4xl font-extrabold text-white mb-4">{pkg.price}</p>

                  <p className="text-sm text-slate-300 mb-5">{pkg.description}</p>

                  <ul className="space-y-2.5 text-sm text-slate-300 pt-4 border-t border-white/10 mb-7 flex-1">
                    <li className="flex items-center gap-2.5">
                      <FaClock className="text-teal-400 shrink-0" aria-hidden="true" />
                      <span>{pkg.duration} of Reflexology &amp; Care</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FaCalendarAlt className="text-gold-400 shrink-0" aria-hidden="true" />
                      <span>Valid for {pkg.validity}</span>
                    </li>
                  </ul>

                  <a
                    href={getWhatsAppUrl(
                      `Hi Royal Foot Care! I'm interested in the *${pkg.title} Package* (${pkg.price} — ${pkg.duration}, Valid ${pkg.validity}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-all ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-gold-400 to-gold-300 hover:brightness-105 text-slate-950 shadow-gold-glow'
                        : 'bg-teal-500 hover:bg-teal-400 text-slate-950'
                    }`}
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Choose {pkg.title} Package
                  </a>
                </m.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
