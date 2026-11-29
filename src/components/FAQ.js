import React, { useState } from 'react';
import { m } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { FAQ_DATA } from '../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="below-fold-section py-20 lg:py-24 px-4 sm:px-6 bg-[#0b0f15] border-t border-white/5 text-slate-100"
    >
      <div className="max-w-4xl mx-auto">
        <m.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-3">
            Common Questions Answered
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-teal-400">Questions</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything first-time and returning guests ask before visiting Royal Foot Care in Trichy.
          </p>
        </m.div>

        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#121a24] border-teal-400/40'
                    : 'bg-[#0e141c] border-white/10 hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base sm:text-lg font-semibold text-white">
                      {item.question}
                    </span>
                    <FaChevronDown
                      className={`text-teal-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="px-6 pb-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
