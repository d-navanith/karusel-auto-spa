import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Gem, ShieldCheck, Star } from 'lucide-react';
import { MaskedLineReveal, AnimatedStatNumber, LUXURY_EASE } from './MotionPrimitives';

export default function HeroSection({ onOpenBooking, onScrollTo, heroReady = true }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Smooth scroll-linked parallax physics (restrained, disabled under reduced motion)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const carY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 70]);
  const carScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.05]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, prefersReduced ? 1 : 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, prefersReduced ? 0 : -24]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative md:min-h-[640px] lg:min-h-screen pt-[60px] md:pt-24 pb-10 md:pb-12 flex flex-col justify-start md:justify-center overflow-hidden bg-[#050608]"
    >
      {/* Responsive Studio Video with Smooth Clip-Path Opening Reveal & Slow Cinematic Zoom:
          - Mobile (< md): True 16:9 widescreen uncropped video showing full Porsche, foam cannon & studio lights
          - Tablet & Desktop (md+): Full-bleed cinematic studio background with smooth scroll parallax */}
      <motion.div
        style={{ y: carY, scale: carScale }}
        initial={prefersReduced ? false : { clipPath: 'inset(3% 0% 3% 0%)', opacity: 0.7 }}
        animate={heroReady ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : undefined}
        transition={{ duration: 1.05, ease: LUXURY_EASE }}
        className="relative w-full aspect-video md:aspect-auto md:absolute md:inset-0 pointer-events-none select-none z-0 overflow-hidden bg-[#050608]"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/red_theme/vid_frame_01.jpg"
          className="w-full h-full object-cover object-center opacity-100 brightness-110 contrast-105 saturate-110 animate-hero-zoom"
        >
          <source src="/videos/hero-red-video.mp4" type="video/mp4" />
          <img
            src="/images/red_theme/vid_frame_01.jpg"
            alt="Karusel Detailing Done Right"
            className="w-full h-full object-cover object-center"
          />
        </video>

        {/* Mobile bottom melt so 16:9 video transitions seamlessly into the headline below */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050608] via-[#050608]/60 to-transparent" />
        <div className="md:hidden absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#050608]/60 to-transparent" />

        {/* Mobile Compact Animated Rotating Stamp Badge over Wash Bucket */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-[3.5%] bottom-[6%] z-20 flex items-center justify-center w-[58px] h-[58px] rounded-full drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]"
        >
          <svg viewBox="0 0 140 140" className="w-full h-full animate-spin-slow">
            <defs>
              <path
                id="karuselBadgeCirclePathMobile"
                d="M 70, 70 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
              />
            </defs>
            <circle cx="12" cy="70" r="3.4" fill="#ffffff" />
            <circle cx="99" cy="19.77" r="3.4" fill="#ffffff" />
            <circle cx="99" cy="120.23" r="3.4" fill="#ffffff" />
            <text fill="#ffffff" fontSize="9.2" fontWeight="700" letterSpacing="1.05" textAnchor="middle" dominantBaseline="central" className="uppercase">
              <textPath href="#karuselBadgeCirclePathMobile" startOffset="16.67%">KARUSEL AUTO SPA</textPath>
            </text>
            <text fill="#ffffff" fontSize="9.2" fontWeight="700" letterSpacing="1.05" textAnchor="middle" dominantBaseline="central" className="uppercase">
              <textPath href="#karuselBadgeCirclePathMobile" startOffset="50%">KARUSEL AUTO SPA</textPath>
            </text>
            <text fill="#ffffff" fontSize="9.2" fontWeight="700" letterSpacing="1.05" textAnchor="middle" dominantBaseline="central" className="uppercase">
              <textPath href="#karuselBadgeCirclePathMobile" startOffset="83.33%">KARUSEL AUTO SPA</textPath>
            </text>
          </svg>
          <span className="absolute w-[18px] h-[18px] rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.45)]" />
        </div>

        {/* Tablet/Desktop subtle center legibility shadow (keeps video bright and vibrant) */}
        <div className="hidden md:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(5,6,8,0.28)_0%,_rgba(5,6,8,0.05)_55%,_transparent_100%)]" />

        {/* Desktop deep focused right-edge obsidian gradient so floating icon stats pop crisply */}
        <div className="hidden lg:block absolute inset-y-0 right-0 lg:w-[34%] bg-gradient-to-l from-[#050608] via-[#050608]/85 to-transparent" />

        {/* Tablet bottom gradient so bottom stats remain readable without darkening the car */}
        <div className="hidden md:block lg:hidden absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050608] via-[#050608]/75 to-transparent" />

        {/* Desktop soft bottom transition into BrandTrustBar */}
        <div className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050608]/75 to-transparent" />
      </motion.div>

      {/* Bottom-Left Animated Rotating Circular Stamp Badge (KARUSEL AUTO SPA) */}
      <motion.button
        type="button"
        onClick={() => onScrollTo('showcase-360')}
        aria-label="Explore Karusel Auto Spa 360 Showcase"
        style={{ opacity: contentOpacity }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex group absolute left-[3.5%] lg:left-[4.2%] xl:left-[4.8%] bottom-10 lg:bottom-[8.5%] xl:bottom-[9%] z-20 items-center justify-center w-32 h-32 lg:w-[152px] lg:h-[152px] xl:w-[164px] xl:h-[164px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2a1a] drop-shadow-[0_4px_20px_rgba(0,0,0,0.88)]"
      >
        {/* Rotating Circular Text Ring (exact 120° symmetric spacing with airy ring gap) */}
        <svg
          viewBox="0 0 140 140"
          className="w-full h-full animate-spin-slow group-hover:[animation-duration:8s] transition-transform duration-500"
          aria-hidden="true"
        >
          <defs>
            <path
              id="karuselBadgeCirclePath"
              d="M 70, 70 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
            />
          </defs>
          {/* 3 evenly-spaced crisp white separator dots at exact 120° intervals */}
          <circle cx="12" cy="70" r="3.2" fill="#ffffff" />
          <circle cx="99" cy="19.77" r="3.2" fill="#ffffff" />
          <circle cx="99" cy="120.23" r="3.2" fill="#ffffff" />

          <text
            fill="#ffffff"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="1.1"
            textAnchor="middle"
            dominantBaseline="central"
            className="uppercase select-none"
          >
            <textPath href="#karuselBadgeCirclePath" startOffset="16.67%">
              KARUSEL AUTO SPA
            </textPath>
          </text>
          <text
            fill="#ffffff"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="1.1"
            textAnchor="middle"
            dominantBaseline="central"
            className="uppercase select-none"
          >
            <textPath href="#karuselBadgeCirclePath" startOffset="50%">
              KARUSEL AUTO SPA
            </textPath>
          </text>
          <text
            fill="#ffffff"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="1.1"
            textAnchor="middle"
            dominantBaseline="central"
            className="uppercase select-none"
          >
            <textPath href="#karuselBadgeCirclePath" startOffset="83.33%">
              KARUSEL AUTO SPA
            </textPath>
          </text>
        </svg>

        {/* Solid Pure White Center Disc with Wide Airy Gap */}
        <span
          aria-hidden="true"
          className="absolute w-11 h-11 lg:w-[50px] lg:h-[50px] xl:w-[54px] xl:h-[54px] rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.45)] group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(255,42,26,0.65)] transition-all duration-300"
        />
      </motion.button>

      {/* Vertical Red Outlined KARUSEL Watermark along Right Edge (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-center absolute right-14 xl:right-20 top-0 bottom-0 select-none pointer-events-none z-10 overflow-hidden"
      >
        <span className="text-red-outline font-heading font-bold text-[105px] xl:text-[128px] tracking-[0.18em] uppercase [writing-mode:vertical-rl] rotate-180 leading-none opacity-85">
          KARUSEL
        </span>
      </div>

      {/* Main Centered Hero Content (Slightly lower-center over the car on md+/desktop, mobile unchanged) */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center text-center -mt-4 md:mt-0 md:my-auto pt-2 md:pt-28 lg:pt-40 xl:pt-48"
      >
        {/* Pure White Centered 2-Line Headline with Klausen-Style Editorial Line Mask Reveal */}
        <h1 className="font-heading font-extrabold text-[2.5rem] sm:text-6xl md:text-[4.5rem] lg:text-[5.75rem] xl:text-[6.5rem] tracking-tight leading-[0.95] uppercase text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] mb-3.5 sm:mb-4 lg:mb-5">
          <MaskedLineReveal immediate ready={heroReady} delay={0.12} duration={0.85}>
            DETAILING
          </MaskedLineReveal>
          <MaskedLineReveal immediate ready={heroReady} delay={0.24} duration={0.85}>
            DONE RIGHT.
          </MaskedLineReveal>
        </h1>

        {/* Centered Subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.36, ease: LUXURY_EASE }}
          className="max-w-3xl text-xs sm:text-sm md:text-base lg:text-lg text-zinc-100 font-normal leading-relaxed mb-5 sm:mb-6 drop-shadow-[0_2px_14px_rgba(0,0,0,0.98)]"
        >
          The most advanced integrated car wash and cosmetic center in Timisoara. 32m German
          WashTec automatic tunnel, heated SpaHub hall with dedicated operators and advanced
          ceramic treatments.
        </motion.p>

        {/* Centered Dual Action Buttons */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.48, ease: LUXURY_EASE }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5"
        >
          <button
            onClick={onOpenBooking}
            className="px-6 py-3 sm:px-9 sm:py-3.5 lg:px-11 lg:py-4 rounded-full text-xs sm:text-sm lg:text-base font-heading font-bold uppercase tracking-wider bg-[#e5191f] hover:bg-[#ff2a1a] hover:-translate-y-0.5 text-white shadow-[0_0_24px_rgba(229,25,31,0.55)] hover:shadow-[0_0_32px_rgba(255,42,26,0.8)] transition-all duration-300"
          >
            SEE PACKAGES
          </button>

          <button
            onClick={() => onScrollTo('pachete')}
            className="px-6 py-3 sm:px-9 sm:py-3.5 lg:px-11 lg:py-4 rounded-full text-xs sm:text-sm lg:text-base font-heading font-bold uppercase tracking-wider border border-[#e5191f] text-[#ff2a1a] bg-black/30 backdrop-blur-sm hover:bg-[#e5191f]/15 hover:-translate-y-0.5 transition-all duration-300"
          >
            SEE PACKAGES
          </button>
        </motion.div>
      </motion.div>

      {/* Right-Corner Minimalist Luxury Stat Column (Icon → Animated Number → Uppercase Label) */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative lg:absolute lg:right-10 xl:right-14 lg:top-[56%] lg:-translate-y-1/2 z-20 mt-8 md:mt-10 lg:mt-0 px-4 sm:px-6 lg:px-0 grid grid-cols-3 lg:flex lg:flex-col lg:items-start gap-2 sm:gap-6 lg:gap-9 w-full lg:w-auto max-w-xl mx-auto lg:max-w-none lg:mx-0"
      >
        {/* Stat 1: Diamond + 10+ / YEARS EXPERIENCE */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 24 }}
          animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.75, delay: 0.45, ease: LUXURY_EASE }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          <Gem
            className="w-6 h-6 sm:w-8 sm:h-8 text-[#ff2a1a] mb-2 sm:mb-2.5 drop-shadow-[0_0_12px_rgba(255,42,26,0.45)]"
            strokeWidth={1.4}
          />
          <div className="font-heading font-semibold text-xl sm:text-3xl text-white tracking-wide leading-none">
            <AnimatedStatNumber target={10} suffix="+" duration={1200} ready={heroReady} />
          </div>
          <div className="text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-zinc-300 mt-1.5 font-medium">
            YEARS EXPERIENCE
          </div>
        </motion.div>

        {/* Stat 2: ShieldCheck + 50,000+ / VEHICLES DETAILED */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 24 }}
          animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.75, delay: 0.57, ease: LUXURY_EASE }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          <ShieldCheck
            className="w-6 h-6 sm:w-8 sm:h-8 text-[#ff2a1a] mb-2 sm:mb-2.5 drop-shadow-[0_0_12px_rgba(255,42,26,0.45)]"
            strokeWidth={1.4}
          />
          <div className="font-heading font-semibold text-xl sm:text-3xl text-white tracking-wide leading-none">
            <AnimatedStatNumber target={50000} suffix="+" useGrouping duration={1500} ready={heroReady} />
          </div>
          <div className="text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-zinc-300 mt-1.5 font-medium">
            VEHICLES DETAILED
          </div>
        </motion.div>

        {/* Stat 3: Outline Star + 4.9 / GOOGLE REVIEWS */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 24 }}
          animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.75, delay: 0.69, ease: LUXURY_EASE }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          <Star
            className="w-6 h-6 sm:w-8 sm:h-8 text-[#ff2a1a] mb-2 sm:mb-2.5 drop-shadow-[0_0_12px_rgba(255,42,26,0.45)]"
            strokeWidth={1.4}
          />
          <div className="font-heading font-semibold text-xl sm:text-3xl text-white tracking-wide leading-none">
            <AnimatedStatNumber target={4.9} decimals={1} duration={1300} ready={heroReady} />
          </div>
          <div className="text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-zinc-300 mt-1.5 font-medium">
            GOOGLE REVIEWS
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
