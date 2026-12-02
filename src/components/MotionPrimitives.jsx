import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Signature luxury automotive easing curve (Klausen-inspired: swift launch, silken deceleration)
export const LUXURY_EASE = [0.16, 1, 0.3, 1];

/**
 * MaskedLineReveal
 * Editorial split-line mask reveal: text glides smoothly upward out of an overflow-hidden baseline.
 * Automatically degrades to instant visible text under prefers-reduced-motion.
 */
export function MaskedLineReveal({
  children,
  delay = 0,
  duration = 0.85,
  className = '',
  immediate = false,
  ready = true,
}) {
  const prefersReduced = useReducedMotion();
  const outerRef = useRef(null);
  // Observe the un-transformed OUTER wrapper so overflow-hidden clipping never blocks IntersectionObserver!
  const isInView = useInView(outerRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const shouldShow = immediate ? ready : isInView;

  return (
    <span ref={outerRef} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        initial={{ y: '108%', opacity: 0.01 }}
        animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.01 }}
        transition={{ duration, delay, ease: LUXURY_EASE }}
        className={`block will-change-transform ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * EditorialReveal
 * Sophisticated viewport entrance with directional choreography (up | left | right | scale).
 * Uses GPU-only transform & opacity and viewport amount="some" so content is never trapped invisible.
 */
export function EditorialReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 32,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialMap = {
    up: { opacity: 0, y: distance },
    down: { opacity: 0, y: -distance },
    left: { opacity: 0, x: -distance },
    right: { opacity: 0, x: distance },
    scale: { opacity: 0, scale: 0.94, y: 18 },
  };

  return (
    <motion.div
      initial={initialMap[direction] || initialMap.up}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * CinematicImageMask
 * Klausen-inspired automotive photo reveal:
 * - Smooth clip-path curtain mask reveal (up | left | right | center)
 * - Inner image gently settles from scale(1.12) -> scale(1.0)
 * - Optional restrained scroll-linked GSAP parallax on desktop only (disabled on mobile & reduced-motion)
 * Preserves existing container aspect ratio, border radius, and image classes cleanly.
 */
export function CinematicImageMask({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.95,
  parallax = false,
  parallaxStrength = 8,
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef(null);
  const mediaRef = useRef(null);

  // Desktop-only subtle GSAP ScrollTrigger parallax (auto-cleaned via gsap.matchMedia)
  useEffect(() => {
    if (!parallax || prefersReduced || !wrapperRef.current || !mediaRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        mediaRef.current,
        { yPercent: -parallaxStrength, scale: 1.14 },
        {
          yPercent: parallaxStrength,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    });

    return () => mm.revert();
  }, [parallax, parallaxStrength, prefersReduced]);

  if (prefersReduced) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  const clipInitialMap = {
    up: 'inset(14% 0% 0% 0%)',
    left: 'inset(0% 16% 0% 0%)',
    right: 'inset(0% 0% 0% 16%)',
    center: 'inset(6% 6% 6% 6%)',
  };

  return (
    <motion.div
      ref={wrapperRef}
      initial={{
        clipPath: clipInitialMap[direction] || clipInitialMap.up,
        opacity: 0.2,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        ref={mediaRef}
        initial={{ scale: parallax ? 1.14 : 1.1 }}
        whileInView={{ scale: parallax ? 1.14 : 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: duration + 0.2, delay, ease: LUXURY_EASE }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * AnimatedStatNumber
 * Restrained luxury telemetry counter for existing numeric statistics (e.g., 10+, 50,000+, 4.9).
 */
export function AnimatedStatNumber({
  target,
  decimals = 0,
  suffix = '',
  useGrouping = false,
  duration = 1400,
  ready = true,
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(() =>
    formatNumber(target, decimals, useGrouping, suffix)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || !inView || !ready || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Expo ease-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = target * eased;
      setDisplay(formatNumber(val, decimals, useGrouping, suffix));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(formatNumber(target, decimals, useGrouping, suffix));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, decimals, suffix, useGrouping, duration, inView, ready, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

function formatNumber(val, decimals, useGrouping, suffix) {
  if (decimals > 0) {
    return `${val.toFixed(decimals)}${suffix}`;
  }
  const rounded = Math.round(val);
  const formatted = useGrouping ? rounded.toLocaleString('en-US') : String(rounded);
  return `${formatted}${suffix}`;
}
