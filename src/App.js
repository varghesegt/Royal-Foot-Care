import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Plans from './components/Plans';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactStickyButton from './components/ContactStickyButton';
import ScrollToTopButton from './components/ScrollToTopButton';

const ROUTE_SECTION_MAP = {
  '/about': {
    id: 'about',
    title: 'About Royal Foot Care | Foot Reflexology Studio in Melapudur, Trichy',
  },
  '/services': {
    id: 'services',
    title: 'Reflexology & Pedicure Services in Trichy | Royal Foot Care',
  },
  '/benefits': {
    id: 'benefits',
    title: 'Benefits of Foot Reflexology | Royal Foot Care Trichy',
  },
  '/pricing': {
    id: 'pricing',
    title: 'Pricing & Value Packages | Royal Foot Care Trichy',
  },
  '/testimonials': {
    id: 'testimonials',
    title: '4.9★ Client Reviews | Royal Foot Care Trichy',
  },
  '/faq': {
    id: 'faq',
    title: 'Frequently Asked Questions | Royal Foot Care Trichy',
  },
  '/contact': {
    id: 'contact',
    title: 'Book Appointment & Location | Royal Foot Care Melapudur, Trichy',
  },
};

const DEFAULT_TITLE =
  'Royal Foot Care | Best Foot Reflexology, Massage & Pedicure Spa in Trichy';

function MainPage({ targetSection }) {
  const location = useLocation();

  useEffect(() => {
    const routeMeta = ROUTE_SECTION_MAP[location.pathname];
    document.title = routeMeta ? routeMeta.title : DEFAULT_TITLE;

    const sectionId = targetSection || routeMeta?.id;
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.pathname, targetSection]);

  return (
    <main id="main-content">
      <Home />
      <About />
      <Services />
      <Benefits />
      <Plans />
      <Testimonials />
      <FAQ />
      <Contact />
    </main>
  );
}

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Router>
          <div className="min-h-screen bg-[#07090d] text-slate-100 font-sans">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-500 focus:text-slate-950 focus:font-semibold"
            >
              Skip to main content
            </a>

            <Navbar />

            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/about" element={<MainPage targetSection="about" />} />
              <Route path="/services" element={<MainPage targetSection="services" />} />
              <Route path="/benefits" element={<MainPage targetSection="benefits" />} />
              <Route path="/pricing" element={<MainPage targetSection="pricing" />} />
              <Route path="/testimonials" element={<MainPage targetSection="testimonials" />} />
              <Route path="/faq" element={<MainPage targetSection="faq" />} />
              <Route path="/contact" element={<MainPage targetSection="contact" />} />
              <Route path="*" element={<MainPage />} />
            </Routes>

            <ContactStickyButton />
            <ScrollToTopButton />
            <Footer />
          </div>
        </Router>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
