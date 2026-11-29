import React from 'react';
import { m } from 'framer-motion';
import {
  FaHandsHelping,
  FaSmileBeam,
  FaHeartbeat,
  FaLeaf,
  FaBed,
  FaBolt,
  FaSpa,
  FaBrain,
  FaWalking,
} from 'react-icons/fa';
import { BENEFITS_DATA } from '../data/siteData';

const BENEFIT_ICONS = [
  FaHandsHelping,
  FaSmileBeam,
  FaHeartbeat,
  FaLeaf,
  FaBed,
  FaBolt,
  FaSpa,
  FaBrain,
  FaWalking,
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="below-fold-section bg-[#07090d] text-slate-100 py-20 lg:py-24 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <m.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-3">
            Science-Backed Holistic Wellness
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Benefits of <span className="text-teal-400">Foot Reflexology</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Over 7,000 nerve endings in each foot connect to major organs and muscular pathways—stimulating them restores whole-body harmony.
          </p>
        </m.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS_DATA.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index];
            return (
              <m.div
                key={benefit.title}
                className="group relative bg-[#0e141c] rounded-2xl p-6 border border-white/10 hover:border-teal-400/35 shadow-luxury transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.4 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 group-hover:bg-teal-500/20 group-hover:scale-105 transition-all shrink-0">
                    <Icon className="text-2xl" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-teal-300 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
