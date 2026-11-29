import React, { useState } from 'react';
import { m } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaClock, FaEnvelope } from 'react-icons/fa';
import { INDIVIDUAL_PLANS, SITE_INFO, getWhatsAppUrl } from '../data/siteData';

export default function Contact() {
  const [guestName, setGuestName] = useState('');
  const [selectedService, setSelectedService] = useState(INDIVIDUAL_PLANS[2].title);
  const [preferredTime, setPreferredTime] = useState('Evening (5:00 PM – 8:00 PM)');

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const cleanName = guestName.trim() || 'Guest';
    const message = `Hi Royal Foot Care! My name is ${cleanName}. I'd like to book *${selectedService}* (${preferredTime}) at your Melapudur, Trichy studio.`;
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="below-fold-section py-20 lg:py-24 px-4 sm:px-6 bg-[#07090d] text-slate-100"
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
            Visit or Reserve Instantly
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Book Your Session in <span className="text-teal-400">Melapudur, Trichy</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Instant confirmation via WhatsApp or phone — open 7 days a week for your convenience.
          </p>
        </m.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Studio Location & Direct Channels */}
          <m.div
            className="lg:col-span-6 bg-[#0e141c] border border-white/10 rounded-3xl p-7 sm:p-9 shadow-luxury flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  Royal Foot Care Studio
                </h3>
                <p className="text-sm text-slate-400">
                  Peaceful ground-floor studio in Melapudur with easy access from Cantonment &amp; Central Bus Stand.
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3.5">
                  <FaMapMarkerAlt className="text-teal-400 text-lg mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="text-slate-300">{SITE_INFO.addressLine1}</p>
                    <p className="text-slate-300">{SITE_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <FaClock className="text-gold-400 text-lg mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Opening Hours</p>
                    <p className="text-slate-300">{SITE_INFO.hours} (Monday – Sunday)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <FaPhoneAlt className="text-teal-400 text-lg mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-teal-300 hover:underline font-medium"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <FaEnvelope className="text-teal-400 text-lg mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-slate-300 hover:text-teal-300 transition-colors"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-8 mt-8 border-t border-white/10">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all"
              >
                <FaPhoneAlt aria-hidden="true" /> Call Us
              </a>
              <a
                href={getWhatsAppUrl('Hi Royal Foot Care! I would like to book an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all"
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all"
              >
                <FaMapMarkerAlt aria-hidden="true" /> Directions
              </a>
            </div>
          </m.div>

          {/* Right: Quick WhatsApp Reservation Builder */}
          <m.form
            onSubmit={handleBookingSubmit}
            className="lg:col-span-6 bg-[#111720] border border-white/10 rounded-3xl p-7 sm:p-9 shadow-luxury flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  Quick Slot Request
                </h3>
                <p className="text-sm text-slate-400">
                  Pick your preferred therapy and time window — we&apos;ll pre-fill your WhatsApp booking message.
                </p>
              </div>

              <div>
                <label htmlFor="guest-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Your Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-[#07090d] border border-white/15 focus:border-teal-400 focus:ring-teal-400 text-white placeholder-slate-500 px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label htmlFor="service-select" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Select Therapy / Package
                </label>
                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl bg-[#07090d] border border-white/15 focus:border-teal-400 focus:ring-teal-400 text-white px-4 py-3 text-sm"
                >
                  {INDIVIDUAL_PLANS.map((plan) => (
                    <option key={plan.title} value={`${plan.title} (${plan.duration}, ${plan.price})`}>
                      {plan.title} — {plan.duration} ({plan.price})
                    </option>
                  ))}
                  <option value="Silver Package (5 Hours, ₹5,000)">Silver Package — 5 Hours (₹5,000)</option>
                  <option value="Gold Package (12 Hours, ₹10,000)">Gold Package — 12 Hours (₹10,000)</option>
                  <option value="Platinum Package (20 Hours, ₹15,000)">Platinum Package — 20 Hours (₹15,000)</option>
                </select>
              </div>

              <div>
                <label htmlFor="time-slot" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Preferred Time Window
                </label>
                <select
                  id="time-slot"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl bg-[#07090d] border border-white/15 focus:border-teal-400 focus:ring-teal-400 text-white px-4 py-3 text-sm"
                >
                  <option>Morning (10:30 AM – 1:30 PM)</option>
                  <option>Afternoon (1:30 PM – 5:00 PM)</option>
                  <option>Evening (5:00 PM – 9:00 PM)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-slate-950 font-bold text-base shadow-teal-glow transition-all"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              Confirm Slot on WhatsApp
            </button>
          </m.form>
        </div>
      </div>
    </section>
  );
}
