import React, { useState, useEffect, useRef } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaComments, FaTimes } from 'react-icons/fa';
import { m, AnimatePresence } from 'framer-motion';
import { SITE_INFO, getWhatsAppUrl } from '../data/siteData';

export default function ContactStickyButton() {
  const [open, setOpen] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" ref={popupRef}>
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex flex-col items-end gap-2.5"
          >
            <a
              href={getWhatsAppUrl('Hi! I would like to book a session at Royal Foot Care, Trichy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold px-4 py-2.5 rounded-full shadow-lg transition-all"
            >
              <FaWhatsapp className="text-base" aria-hidden="true" />
              WhatsApp Booking
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 bg-[#121922] hover:bg-[#1a2431] border border-white/15 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg transition-all"
            >
              <FaPhoneAlt className="text-teal-400 text-xs" aria-hidden="true" />
              Call {SITE_INFO.phoneDisplay}
            </a>
          </m.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 hover:from-teal-300 hover:to-teal-500 text-slate-950 flex items-center justify-center shadow-teal-glow transition-transform duration-200 hover:scale-105"
        aria-label={open ? 'Close quick contact options' : 'Open quick contact options'}
        aria-expanded={open}
      >
        {open ? <FaTimes className="text-xl" /> : <FaComments className="text-2xl" />}
      </button>
    </div>
  );
}
