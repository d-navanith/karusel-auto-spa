import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * KARUSEL AUTO SPA — Unique "Studio Ignition & Bay Shutter" Splash Screen
 *
 * Original luxury automotive choreography tailored to KARUSEL Auto Spa:
 *  0.00s – 0.65s : Symmetrical crimson studio LED pillars ignite inward + calibrated tachometer arc sweeps
 *  0.55s – 1.45s : Signature KARUSEL dome arch draws in crimson neon with ceramic-shield ripple pulse
 *  1.25s – 2.35s : Official KARUSEL AUTO SPA logo locks in cleanly with live 0–100% studio calibration bar
 *  2.55s – 3.15s : Dual horizontal studio-bay shutters split open from the crimson horizon into the Hero
 *
 * Non-skippable by design; unmounts cleanly after exit transition with zero layout impact.
 */

// Pre-computed calibrated tachometer ticks around a 240° upper arch (from -210° to +30°)
const GAUGE_TICKS = Array.from({ length: 25 }, (_, i) => {
  const angleDeg = -210 + i * 10;
  const rad = (angleDeg * Math.PI) / 180;
  const isMajor = i % 4 === 0;
  const rInner = isMajor ? 106 : 112;
  const rOuter = 122;
  return {
    id: i,
    isMajor,
    x1: 150 + rInner * Math.cos(rad),
    y1: 150 + rInner * Math.sin(rad),
    x2: 150 + rOuter * Math.cos(rad),
    y2: 150 + rOuter * Math.sin(rad),
  };
});

export default function SplashScreen({ onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('intro'); // 'intro' -> 'splitting' -> unmounted
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Smooth eased 0 -> 100 calibration counter synced with the 2.35s studio ignition
    let rafId = 0;
    const start = performance.now();
    const countDuration = 2250;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / countDuration);
      // Cubic ease-out for crisp luxury acceleration then precision settle
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    // Trigger dual-shutter bay door split reveal at 2.55s and cue Hero entrance
    const splitTimer = window.setTimeout(() => {
      setPhase('splitting');
      onRevealStart?.();
    }, 2550);

    // Unmount cleanly once shutters finish opening (2.55s + 0.68s)
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 3250);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onRevealStart, onComplete]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';

  return (
    <div
      role="dialog"
      aria-label="Karusel Auto Spa Intro"
      className="fixed inset-0 z-[120] overflow-hidden select-none pointer-events-auto"
    >
      {/* UPPER STUDIO BAY SHUTTER */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{ y: isSplitting ? '-102%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#050608] border-b border-[#ff2a1a]/30 overflow-hidden"
      >
        {/* Subtle dark carbon studio grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Symmetrical Vertical Crimson Studio LED Pillars (Upper Half) */}
        <div className="absolute inset-0 max-w-6xl mx-auto">
          {[
            { left: '8%', delay: 0.05, opacity: 0.35 },
            { left: '19%', delay: 0.16, opacity: 0.55 },
            { left: '81%', delay: 0.16, opacity: 0.55 },
            { left: '92%', delay: 0.05, opacity: 0.35 },
          ].map((bar, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: bar.opacity }}
              transition={{ delay: bar.delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: bar.left }}
              className="absolute bottom-0 w-[2px] h-[72%] origin-bottom bg-gradient-to-t from-[#ff2a1a] via-[#ff2a1a]/60 to-transparent shadow-[0_0_22px_rgba(255,42,26,0.9)]"
            />
          ))}
        </div>
      </motion.div>

      {/* LOWER STUDIO BAY SHUTTER */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{ y: isSplitting ? '102%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050608] border-t border-[#ff2a1a]/30 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Symmetrical Vertical Crimson Studio LED Pillars (Lower Reflection Half) */}
        <div className="absolute inset-0 max-w-6xl mx-auto">
          {[
            { left: '8%', delay: 0.05, opacity: 0.22 },
            { left: '19%', delay: 0.16, opacity: 0.36 },
            { left: '81%', delay: 0.16, opacity: 0.36 },
            { left: '92%', delay: 0.05, opacity: 0.22 },
          ].map((bar, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: bar.opacity }}
              transition={{ delay: bar.delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: bar.left }}
              className="absolute top-0 w-[2px] h-[68%] origin-top bg-gradient-to-b from-[#ff2a1a] via-[#ff2a1a]/45 to-transparent shadow-[0_0_20px_rgba(255,42,26,0.75)]"
            />
          ))}
        </div>
      </motion.div>

      {/* CENTER STAGE CONTENT (Fades cleanly just as the bay shutters split open) */}
      <motion.div
        animate={{
          opacity: isSplitting ? 0 : 1,
          scale: isSplitting ? 1.06 : 1,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6"
      >
        {/* Warm Crimson Center Studio Bloom */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.65, 0.45, 0.72], scale: [0.6, 1.08, 0.98, 1.05] }}
          transition={{ duration: 2.3, ease: 'easeInOut' }}
          className="absolute w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(229,25,31,0.28) 0%, rgba(255,42,26,0.08) 45%, rgba(5,6,8,0) 72%)',
          }}
        />

        {/* Expanding Ceramic Shield Pulse Ring */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.45, opacity: 0 }}
          animate={{ scale: [0.45, 1.75], opacity: [0, 0.55, 0] }}
          transition={{ delay: 0.95, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#ff2a1a]/60 shadow-[0_0_40px_rgba(255,42,26,0.45)] pointer-events-none"
        />

        {/* Calibrated Tachometer Gauge & Signature KARUSEL Arch SVG */}
        <div className="relative flex items-center justify-center w-[280px] h-[220px] sm:w-[380px] sm:h-[260px]">
          <motion.svg
            viewBox="0 0 300 300"
            aria-hidden="true"
            initial={{ opacity: 1, scale: 0.92 }}
            animate={{ opacity: [1, 1, 0.25], scale: [0.92, 1, 1.12] }}
            transition={{ duration: 2.35, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] pointer-events-none"
          >
            <defs>
              <filter id="karuselArchGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="tachArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e5191f" stopOpacity="0.2" />
                <stop offset="60%" stopColor="#ff2a1a" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Calibrated Precision Tachometer Ticks */}
            {GAUGE_TICKS.map((t, idx) => (
              <motion.line
                key={t.id}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isMajor ? '#ff2a1a' : 'rgba(255,255,255,0.28)'}
                strokeWidth={t.isMajor ? 2.2 : 1.2}
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: t.isMajor ? 0.95 : 0.45 }}
                transition={{ delay: 0.1 + idx * 0.025, duration: 0.2 }}
              />
            ))}

            {/* Signature Sweeping Crimson Tunnel Arch (240° Precision Arc) */}
            <motion.path
              d="M 59.9 202 A 104 104 0 1 1 240.1 202"
              fill="none"
              stroke="url(#tachArcGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#karuselArchGlow)"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: [0.4, 1, 0.85] }}
              transition={{ delay: 0.22, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Subtle Inner Precision Orbit Ring */}
            <motion.path
              d="M 72 195 A 90 90 0 1 1 228 195"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ delay: 0.45, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.svg>

          {/* Official KARUSEL AUTO SPA Logo Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: 0.95, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <img
              src="/images/logo-karusel-white.png"
              alt="KARUSEL Auto Spa"
              className="h-14 sm:h-20 md:h-24 w-auto object-contain drop-shadow-[0_0_32px_rgba(229,25,31,0.55)]"
            />
          </motion.div>
        </div>

        {/* Full-Width Glowing Crimson Studio Horizon Beam */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="w-64 sm:w-96 h-[1.5px] bg-gradient-to-r from-transparent via-[#ff2a1a] to-transparent shadow-[0_0_18px_rgba(255,42,26,0.95)] origin-center"
        />

        {/* Brand Tagline & Live Calibration Telemetry Readout */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.5, ease: 'easeOut' }}
          className="mt-4 flex flex-col items-center gap-2.5"
        >
          <p className="text-[10px] sm:text-xs font-heading font-semibold uppercase tracking-[0.34em] text-zinc-200">
            Timișoara • Auto Spa & Detailing
          </p>

          {/* Precision Calibration Bar + Percentage */}
          <div className="flex items-center gap-3 mt-1">
            <div className="w-28 sm:w-36 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${percent}%` }}
                className="h-full bg-gradient-to-r from-[#e5191f] to-[#ff4d3d] shadow-[0_0_10px_#ff2a1a]"
              />
            </div>
            <span className="font-heading font-bold text-[11px] tracking-[0.18em] text-[#ff2a1a] tabular-nums w-9 text-right">
              {String(percent).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
