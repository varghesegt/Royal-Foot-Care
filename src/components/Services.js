import React from 'react';
import { m } from 'framer-motion';
import { FaClock, FaWhatsapp } from 'react-icons/fa';
import { SERVICES_DATA, getWhatsAppUrl } from '../data/siteData';

export default function Services() {
  return (
    <section
      id="services"
      className="below-fold-section py-20 lg:py-24 px-4 sm:px-6 bg-[#0b0f15] border-y border-white/5 text-slate-100"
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
            Tailored Healing Therapies
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Our Signature <span className="text-teal-400">Reflexology &amp; Spa</span> Services
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Every session blends time-tested reflexology maps with calming botanical oils for measurable relief.
          </p>
        </m.div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => (
            <m.article
              key={service.title}
              className="group flex flex-col bg-[#111720] border border-white/10 rounded-3xl overflow-hidden shadow-luxury hover:border-teal-400/35 transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="relative overflow-hidden aspect-[16/10] bg-[#07090d]">
                <img
                  src={service.image}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111720] via-transparent to-black/20" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-[#07090d]/85 backdrop-blur-md text-gold-300 border border-gold-400/25">
                  {service.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-teal-300 font-medium mb-2">
                  <FaClock aria-hidden="true" />
                  <span>{service.duration}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">{service.idealFor}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-teal-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>

                <a
                  href={getWhatsAppUrl(
                    `Hi! I'd like to inquire about *${service.title}* at Royal Foot Care, Trichy.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-teal-400/25 hover:border-teal-400 font-semibold text-sm transition-all duration-200"
                >
                  <FaWhatsapp aria-hidden="true" />
                  Book This Therapy
                </a>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
