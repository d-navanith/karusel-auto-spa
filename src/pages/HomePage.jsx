import React from 'react';
import HeroSection from '../components/HeroSection';
import BrandTrustBar from '../components/BrandTrustBar';
import ServicesSection from '../components/ServicesSection';
import Showcase360 from '../components/Showcase360';
import VideoShowcase from '../components/VideoShowcase';
import BeforeAfterGallery from '../components/BeforeAfterGallery';
import StudioGallery from '../components/StudioGallery';
import PackagesSection from '../components/PackagesSection';
import LoyaltySection from '../components/LoyaltySection';
import ContactSection from '../components/ContactSection';

export default function HomePage({ onOpenBooking, onOpenFacturare, onScrollTo }) {
  return (
    <div>
      {/* 1. Hero Section with Parallax & Video Background */}
      <HeroSection 
        onOpenBooking={onOpenBooking}
        onScrollTo={onScrollTo}
        onSelectService={() => onScrollTo('servicii')}
      />

      {/* 2. Brand Trust Bar & Prestige Marques Marquee */}
      <BrandTrustBar />

      {/* 3. Services Overview Section (3 Feature Cards + Wall Banner + Numbered List) */}
      <ServicesSection 
        onOpenBooking={onOpenBooking}
      />

      {/* 4. 360° Scroll-Driven Showcase (Placed Below Services as specified) */}
      <Showcase360 
        onOpenBooking={onOpenBooking}
      />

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
