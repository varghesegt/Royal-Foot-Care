import React from 'react';
import { Link } from 'react-scroll';
import { FaFacebookF, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { SITE_INFO, getWhatsAppUrl } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-[#05070a] text-slate-400 pt-14 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Summary */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/logo192.png"
              alt="Royal Foot Care logo"
              width="36"
              height="33"
              loading="lazy"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-gold-400/40"
            />
            <span className="font-display text-2xl font-bold text-white">
              {SITE_INFO.brandName}
            </span>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Trichy&apos;s trusted reflexology &amp; wellness studio in Melapudur. Certified female and
            male therapists delivering restorative foot reflexology, pain relief massage, and
            hygienic pedicures daily.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl('Hi Royal Foot Care!')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="p-2.5 rounded-full bg-white/5 hover:bg-teal-500/20 text-slate-200 hover:text-teal-300 border border-white/10 transition-colors"
            >
              <FaWhatsapp />
            </a>
            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Royal Foot Care on Facebook"
              className="p-2.5 rounded-full bg-white/5 hover:bg-teal-500/20 text-slate-200 hover:text-teal-300 border border-white/10 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on Google Maps"
              className="p-2.5 rounded-full bg-white/5 hover:bg-teal-500/20 text-slate-200 hover:text-teal-300 border border-white/10 transition-colors"
            >
              <FaMapMarkerAlt />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Our Therapies' },
              { id: 'benefits', label: 'Reflexology Benefits' },
              { id: 'pricing', label: 'Pricing & Packages' },
              { id: 'faq', label: 'FAQs' },
              { id: 'contact', label: 'Book Appointment' },
            ].map((item) => (
              <li key={item.id}>
                <Link
                  to={item.id}
                  smooth
                  duration={500}
                  offset={-80}
                  className="hover:text-teal-300 cursor-pointer transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* NAP Details */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Visit &amp; Contact
          </h3>
          <address className="not-italic text-sm space-y-2.5 leading-relaxed">
            <p>
              {SITE_INFO.addressLine1},<br />
              {SITE_INFO.addressLine2}
            </p>
            <p>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-teal-300 hover:underline font-medium"
              >
                <FaPhoneAlt className="text-xs" aria-hidden="true" />
                {SITE_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="hover:text-teal-300 transition-colors"
              >
                {SITE_INFO.email}
              </a>
            </p>
            <p className="text-gold-300 font-medium">{SITE_INFO.hours}</p>
          </address>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} {SITE_INFO.brandName}, Tiruchirappalli. All rights reserved.</p>
        <p>Foot Reflexology • Therapeutic Massage • Pedicure Spa in Melapudur, Trichy</p>
      </div>
    </footer>
  );
}
