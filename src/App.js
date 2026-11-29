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
import LocalSeoSection from './components/LocalSeoSection';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactStickyButton from './components/ContactStickyButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import { ROUTE_SEO_CONFIG } from './data/siteData';

function updateHeadMeta(meta) {
  if (!meta) return;
  document.title = meta.title;

  const setMetaTag = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  setMetaTag('meta[name="description"]', 'content', meta.description);
  setMetaTag('meta[property="og:title"]', 'content', meta.title);
  setMetaTag('meta[property="og:description"]', 'content', meta.description);
  setMetaTag('meta[property="og:url"]', 'content', meta.canonical);
  setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
  setMetaTag('link[rel="canonical"]', 'href', meta.canonical);
}

function MainPage({ targetSection }) {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath =
      location.pathname.length > 1 && location.pathname.endsWith('/')
        ? location.pathname.slice(0, -1)
        : location.pathname;
    const routeMeta = ROUTE_SEO_CONFIG[normalizedPath] || ROUTE_SEO_CONFIG['/'];
    updateHeadMeta(routeMeta);

    const sectionId = targetSection || (normalizedPath !== '/' ? routeMeta.id : null);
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
      <LocalSeoSection />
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
