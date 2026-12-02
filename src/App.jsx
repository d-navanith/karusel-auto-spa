import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import SocialRail from './components/SocialRail';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import ScrollToTop from './components/ScrollToTop';
import SplashScreen from './components/SplashScreen';

// Primary Home Page (loaded eagerly for instant first paint)
import HomePage from './pages/HomePage';

// Code-split Secondary Pages & Modals (loaded on demand to keep initial bundle lean)
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const VideoPage = lazy(() => import('./pages/VideoPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const PricesPage = lazy(() => import('./pages/PricesPage'));
const VipCardPage = lazy(() => import('./pages/VipCardPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FacturareModal = lazy(() => import('./components/FacturareModal'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const ReviewsModal = lazy(() => import('./components/ReviewsModal'));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isFacturareOpen, setIsFacturareOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const lenisRef = useRef(null);

  // Buttery Smooth Momentum Scrolling with Lenis (Klausen & luxury standards)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;

    // Synchronize Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Professional Spring Physics Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  const handleScrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -60, duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050608] text-zinc-100 flex flex-col relative selection:bg-[#ff2a1a] selection:text-white">
        {/* Cinematic 3-Second Brand Construction Splash Intro */}
        {showSplash && (
          <SplashScreen
            onRevealStart={() => setHeroReady(true)}
            onComplete={() => {
              setHeroReady(true);
              setShowSplash(false);
            }}
          />
        )}

        {/* Scroll To Top helper on route changes */}
        <ScrollToTop lenisRef={lenisRef} />

        {/* Interactive Cursor Ambient Glow (Desktop) */}
        <CursorGlow />

        {/* Top Spring Physics Scroll Progress Indicator */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#ff2a1a] z-[80] origin-left shadow-[0_0_15px_#ff2a1a]"
          style={{ scaleX }}
        />

        {/* Top Navbar */}
        <Navbar 
          onOpenBooking={() => setIsBookingOpen(true)}
          onOpenFacturare={() => setIsFacturareOpen(true)}
          onScrollTo={handleScrollTo}
        />

        {/* Floating Sidebars */}
        <SocialRail />

        {/* Main Content Multi-Page Routing */}
        <main className="flex-grow">
          <Suspense fallback={<div className="min-h-screen bg-[#050608]" />}>
            <Routes>
            {/* Home Page */}
            <Route 
              path="/" 
              element={
                <HomePage 
                  onOpenBooking={() => setIsBookingOpen(true)}
                  onOpenFacturare={() => setIsFacturareOpen(true)}
                  onScrollTo={handleScrollTo}
                  heroReady={heroReady}
                />
              } 
            />

            {/* Services Page */}
            <Route 
              path="/services" 
              element={<ServicesPage onOpenBooking={() => setIsBookingOpen(true)} />} 
            />
            <Route 
              path="/servicii" 
              element={<ServicesPage onOpenBooking={() => setIsBookingOpen(true)} />} 
            />

            {/* Video Showcase Page */}
            <Route 
              path="/video" 
              element={<VideoPage onOpenBooking={() => setIsBookingOpen(true)} />} 
            />

            {/* Gallery Page */}
            <Route 
              path="/gallery" 
              element={<GalleryPage onOpenBooking={() => setIsBookingOpen(true)} />} 
            />
            <Route 
              path="/galerie" 
              element={<GalleryPage onOpenBooking={() => setIsBookingOpen(true)} />} 
            />

            {/* Prices & Packages Page */}
            <Route 
              path="/prices" 
              element={
                <PricesPage 
                  onOpenBooking={() => setIsBookingOpen(true)} 
                  onOpenFacturare={() => setIsFacturareOpen(true)} 
                />
              } 
            />
            <Route 
              path="/preturi" 
              element={
                <PricesPage 
                  onOpenBooking={() => setIsBookingOpen(true)} 
                  onOpenFacturare={() => setIsFacturareOpen(true)} 
                />
              } 
            />
            <Route 
              path="/pachete" 
              element={
                <PricesPage 
                  onOpenBooking={() => setIsBookingOpen(true)} 
                  onOpenFacturare={() => setIsFacturareOpen(true)} 
                />
              } 
            />

            {/* VIP Card & Loyalty Page */}
            <Route 
              path="/vip-card" 
              element={<VipCardPage onOpenFacturare={() => setIsFacturareOpen(true)} />} 
            />
            <Route 
              path="/card-vip" 
              element={<VipCardPage onOpenFacturare={() => setIsFacturareOpen(true)} />} 
            />
            <Route 
              path="/card" 
              element={<VipCardPage onOpenFacturare={() => setIsFacturareOpen(true)} />} 
            />

            {/* Contact Page */}
            <Route 
              path="/contact" 
              element={
                <ContactPage 
                  onOpenFacturare={() => setIsFacturareOpen(true)} 
                  onOpenBooking={() => setIsBookingOpen(true)} 
                />
              } 
            />

            {/* Fallback to Home */}
            <Route 
              path="*" 
              element={
                <HomePage 
                  onOpenBooking={() => setIsBookingOpen(true)}
                  onOpenFacturare={() => setIsFacturareOpen(true)}
                  onScrollTo={handleScrollTo}
                  heroReady={heroReady}
                />
              } 
            />
            </Routes>
          </Suspense>
        </main>

        {/* Global Footer */}
        <Footer 
          onOpenFacturare={() => setIsFacturareOpen(true)}
          onOpenReviews={() => setIsReviewsOpen(true)}
          onScrollTo={handleScrollTo}
        />

        {/* Global Overlays & Modals (mounted only when opened) */}
        <Suspense fallback={null}>
          {isFacturareOpen && (
            <FacturareModal 
              isOpen={isFacturareOpen} 
              onClose={() => setIsFacturareOpen(false)} 
            />
          )}
          {isBookingOpen && (
            <BookingModal 
              isOpen={isBookingOpen} 
              onClose={() => setIsBookingOpen(false)} 
            />
          )}
          {isReviewsOpen && (
            <ReviewsModal 
              isOpen={isReviewsOpen} 
              onClose={() => setIsReviewsOpen(false)} 
            />
          )}
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
