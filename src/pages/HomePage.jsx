import React, { lazy, Suspense, useEffect, useState } from 'react';
import HeroSection from '../components/HeroSection';
import BrandTrustBar from '../components/BrandTrustBar';
import ServicesSection from '../components/ServicesSection';
import VideoShowcase from '../components/VideoShowcase';
import BeforeAfterGallery from '../components/BeforeAfterGallery';
import StudioGallery from '../components/StudioGallery';
import PackagesSection from '../components/PackagesSection';
import LoyaltySection from '../components/LoyaltySection';
import ContactSection from '../components/ContactSection';

// Code-split Three.js 360° Studio Showcase so vendor-three (~626KB) + GLB never block initial paint
const loadShowcase360 = () => import('../components/Showcase360');
const Showcase360 = lazy(loadShowcase360);

export default function HomePage({ onOpenBooking, onOpenFacturare, onScrollTo, heroReady = true }) {
  // Defer mounting Three.js 360° Showcase briefly so Splash + Hero paint instantly first,
  // then load smoothly in the background during the 3-second splash intro
  const [mountShowcase, setMountShowcase] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadShowcase360();
      setMountShowcase(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div>
      {/* 1. Hero Section with Parallax & Video Background */}
      <HeroSection 
        onOpenBooking={onOpenBooking}
        onScrollTo={onScrollTo}
        onSelectService={() => onScrollTo('servicii')}
        heroReady={heroReady}
      />

      {/* 2. Brand Trust Bar & Prestige Marques Marquee */}
      <BrandTrustBar />

      {/* 3. Services Overview Section (3 Feature Cards + Wall Banner + Numbered List) */}
      <ServicesSection 
        onOpenBooking={onOpenBooking}
      />

      {/* 4. 360° Scroll-Driven Showcase (Placed Below Services as specified) */}
      {mountShowcase ? (
        <Suspense fallback={<section id="showcase-360" className="w-full h-[100svh] bg-[#050608]" />}>
          <Showcase360 
            onOpenBooking={onOpenBooking}
          />
        </Suspense>
      ) : (
        <section id="showcase-360" className="w-full h-[100svh] bg-[#050608]" />
      )}

      {/* 5. Video Showcase Section (Studio & Tehnologie în Acțiune) */}
      <div id="video-showcase">
        <VideoShowcase 
          onOpenBooking={onOpenBooking}
        />
      </div>

      {/* 6. Studio Gallery (5-Photo Mosaic Grid) */}
      <StudioGallery 
        onOpenBooking={onOpenBooking}
      />

      {/* 7. Interactive Before & After Comparison Slider */}
      <BeforeAfterGallery 
        onOpenBooking={onOpenBooking}
      />

      {/* 8. Packages & Pricing Table (Tarife Transparente & Happy Hours) */}
      <PackagesSection 
        onOpenBooking={onOpenBooking}
      />

      {/* 9. Loyalty & Card Karusel VIP */}
      <LoyaltySection 
        onOpenBooking={onOpenBooking}
      />

      {/* 10. Contact & Map Section */}
      <ContactSection 
        onOpenFacturare={onOpenFacturare}
      />
    </div>
  );
}
