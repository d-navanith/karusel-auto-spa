import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * KARUSEL AUTO SPA — Cinematic 3-Second Geometric Blueprint Splash Intro
 *
 * Frame-faithful choreography adapted from the geometric logo construction intro
 * into KARUSEL Auto Spa's obsidian (#050608) + glowing crimson (#ff2a1a) + white palette:
 *  0.00s – 0.55s : Glowing crimson ignition spark blinks twice in center and tilts
 *  0.50s – 1.35s : Translucent diagonal architectural ribbons (/ then \) sweep across viewport with bright crimson-white laser streaks
 *  1.15s – 2.15s : Horizontal alignment guides + concentric circular rings + bright orbiting crimson energy arc
 *  1.95s – 2.95s : Blueprint construction grid zooms slightly and dissolves; official KARUSEL AUTO SPA logo locks in crisply
 *  3.00s – 3.55s : Smooth fade-scale transition revealing the untouched Hero section underneath
 */
export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 3150);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="karusel-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Karusel Auto Spa Intro"
          className="fixed inset-0 z-[120] bg-[#050608] flex items-center justify-center overflow-hidden select-none cursor-pointer"
        >
          {/* Ambient Crimson Studio Atmosphere */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.25, scale: 0.8 }}
            animate={{ opacity: [0.25, 0.6, 0.4, 0.78, 0.55], scale: [0.8, 1.06, 0.96, 1.16, 1] }}
            transition={{ duration: 2.8, ease: 'easeInOut' }}
            className="absolute w-[640px] h-[640px] sm:w-[900px] sm:h-[900px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(229,25,31,0.28) 0%, rgba(255,42,26,0.10) 40%, rgba(5,6,8,0) 70%)',
            }}
          />

          {/* Full-Viewport Architectural Blueprint Construction Stage */}
          <motion.svg
            viewBox="0 0 1200 720"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: [1, 1, 1, 0], scale: [1, 1, 1, 0.93] }}
            transition={{ duration: 2.65, times: [0, 0.72, 0.82, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <filter id="splashCrimsonGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="9" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="splashArcGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <linearGradient id="splashRibbonFill1" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff2a1a" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.11" />
                <stop offset="100%" stopColor="#ff2a1a" stopOpacity="0.06" />
              </linearGradient>

              <linearGradient id="splashRibbonFill2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff2a1a" stopOpacity="0.14" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#ff2a1a" stopOpacity="0.14" />
              </linearGradient>

              <linearGradient id="splashArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff2a1a" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#ff2a1a" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* PHASE 1 (0.00s - 0.56s): Center Glowing Crimson Ignition Spark — blinks twice & tilts */}
            <motion.g
              style={{ transformOrigin: '600px 360px' }}
              initial={{ opacity: 0, rotate: 0, scaleY: 0.7 }}
              animate={{
                opacity: [0, 1, 0.1, 0.1, 1, 0],
                rotate: [0, 0, 0, 8, 8, 12],
                scaleY: [0.7, 1, 0.9, 1, 1.15, 2.2],
              }}
              transition={{
                duration: 0.58,
                times: [0, 0.14, 0.36, 0.52, 0.78, 1],
                ease: 'easeInOut',
              }}
            >
              <rect
                x="591"
                y="330"
                width="18"
                height="60"
                rx="3"
                fill="#ff2a1a"
                filter="url(#splashCrimsonGlow)"
              />
              <rect x="595" y="335" width="10" height="50" rx="2" fill="#ffffff" opacity="0.88" />
            </motion.g>

            {/* PHASE 2A (0.48s - 1.25s): Diagonal Translucent Architectural Ribbon 1 (/) + Laser Beam */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.46, duration: 0.25 }}
            >
              {/* Translucent ribbon body between the two parallel rails */}
              <motion.polygon
                points="465,760 675,-40 715,-40 505,760"
                fill="url(#splashRibbonFill1)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.75] }}
                transition={{ delay: 0.52, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 465 760 L 675 -40"
                fill="none"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.46, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 505 760 L 715 -40"
                fill="none"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Bright Glowing Crimson Energy Streak sweeping bottom-to-top along Rail 1 */}
              <motion.path
                d="M 485 760 L 695 -40"
                fill="none"
                stroke="#ff2a1a"
                strokeWidth="14"
                strokeLinecap="round"
                filter="url(#splashCrimsonGlow)"
                initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.85], opacity: [0, 1, 1, 0] }}
                transition={{ delay: 0.46, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M 485 760 L 695 -40"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.85], opacity: [0, 0.95, 0.95, 0] }}
                transition={{ delay: 0.46, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.g>

            {/* PHASE 2B (0.80s - 1.50s): Intersecting Diagonal Architectural Ribbon 2 (\) + Laser Beam */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.25 }}
            >
              <motion.polygon
                points="380,-40 420,-40 800,760 760,760"
                fill="url(#splashRibbonFill2)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.75] }}
                transition={{ delay: 0.84, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 380 -40 L 760 760"
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.78, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 420 -40 L 800 760"
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.82, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Bright Glowing Crimson Energy Streak sweeping top-to-bottom along Rail 2 */}
              <motion.path
                d="M 400 -40 L 780 760"
                fill="none"
                stroke="#ff2a1a"
                strokeWidth="14"
                strokeLinecap="round"
                filter="url(#splashCrimsonGlow)"
                initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.85], opacity: [0, 1, 1, 0] }}
                transition={{ delay: 0.78, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M 400 -40 L 780 760"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.85], opacity: [0, 0.95, 0.95, 0] }}
                transition={{ delay: 0.78, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.g>

            {/* PHASE 2C (1.05s - 2.00s): Precision Horizontal Blueprint Framing Guides */}
            <motion.path
              d="M 0 288 L 1200 288"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.95, 0.65] }}
              transition={{ delay: 1.05, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M 0 432 L 1200 432"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.95, 0.65] }}
              transition={{ delay: 1.1, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* PHASE 3 (1.15s - 2.15s): Concentric Construction Rings & Orbiting Crimson Energy Arc */}
            <g>
              <motion.circle
                cx="600"
                cy="360"
                r="122"
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1.6"
                style={{ transformOrigin: '600px 360px' }}
                initial={{ scale: 0.74, opacity: 0 }}
                animate={{ scale: 1, opacity: [0, 0.95, 0.7] }}
                transition={{ delay: 1.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="600"
                cy="360"
                r="92"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.6"
                style={{ transformOrigin: '600px 360px' }}
                initial={{ scale: 0.74, opacity: 0 }}
                animate={{ scale: 1, opacity: [0, 0.88, 0.6] }}
                transition={{ delay: 1.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Bright Orbiting Neon Crimson Energy Arc sweeping around the concentric track */}
              <motion.g
                style={{ transformOrigin: '600px 360px' }}
                initial={{ rotate: -80, opacity: 0 }}
                animate={{ rotate: 310, opacity: [0, 1, 1, 0] }}
                transition={{
                  delay: 1.12,
                  duration: 1.05,
                  times: [0, 0.1, 0.86, 1],
                  ease: [0.35, 0, 0.2, 1],
                }}
              >
                <circle
                  cx="600"
                  cy="360"
                  r="107"
                  fill="none"
                  stroke="#ff2a1a"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="145 550"
                  filter="url(#splashCrimsonGlow)"
                />
                <circle
                  cx="600"
                  cy="360"
                  r="107"
                  fill="none"
                  stroke="url(#splashArcGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="138 550"
                />
              </motion.g>

              {/* Center Intersection Energy Flash right as logo materializes */}
              <motion.circle
                cx="600"
                cy="360"
                r="38"
                fill="rgba(255,42,26,0.45)"
                filter="url(#splashCrimsonGlow)"
                style={{ transformOrigin: '600px 360px' }}
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: [0.2, 2.3, 3.4], opacity: [0, 0.9, 0] }}
                transition={{ delay: 1.88, duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              />
            </g>
          </motion.svg>

          {/* PHASE 4 (1.92s - 3.15s): Official KARUSEL AUTO SPA Logo Precision Lockup */}
          <motion.div
            initial={{ opacity: 0, scale: 1.14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{
              delay: 1.88,
              duration: 0.72,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <div className="relative py-2 px-4">
              <img
                src="/images/logo-karusel-white.png"
                alt="KARUSEL Auto Spa"
                className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain drop-shadow-[0_0_32px_rgba(229,25,31,0.5)]"
              />
            </div>

            {/* Precision Crimson Accent Line + Subtitle */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                delay: 2.18,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 h-[2px] w-44 sm:w-56 bg-gradient-to-r from-transparent via-[#ff2a1a] to-transparent origin-center shadow-[0_0_16px_rgba(255,42,26,0.85)]"
            />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{
                delay: 2.28,
                duration: 0.45,
                ease: 'easeOut',
              }}
              className="mt-3 text-[10px] sm:text-xs font-heading font-semibold uppercase tracking-[0.34em] text-zinc-300"
            >
              Detailing Done Right
            </motion.p>
          </motion.div>

          {/* Subtle Skip Hint (non-intrusive) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setVisible(false);
            }}
            className="absolute bottom-6 right-6 z-20 px-3.5 py-1.5 rounded-full text-[10px] font-heading font-semibold uppercase tracking-[0.22em] text-zinc-400 hover:text-white border border-white/10 hover:border-[#ff2a1a]/60 bg-white/[0.03] backdrop-blur-sm transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
