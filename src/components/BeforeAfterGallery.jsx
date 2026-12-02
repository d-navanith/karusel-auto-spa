import React, { useState, useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeftRight, Sparkles, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { MaskedLineReveal, EditorialReveal } from './MotionPrimitives';

export default function BeforeAfterGallery({ onOpenBooking }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const userInteractedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  // One-time subtle slider teaser sweep when scrolled into view so visitors immediately notice interactivity
  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !('IntersectionObserver' in window)) return;
    let rafId = 0;
    let hasRun = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun && !userInteractedRef.current) {
          hasRun = true;
          const start = performance.now();
          const duration = 1250;
          const animateTease = (now) => {
            if (userInteractedRef.current) return;
            const t = Math.min(1, (now - start) / duration);
            // Smooth sine wave: 50% -> 38% -> 62% -> 50%
            const offset = Math.sin(t * Math.PI * 2) * 11 * (1 - t * 0.25);
            setSliderPosition(50 - offset);
            if (t < 1) {
              rafId = requestAnimationFrame(animateTease);
            } else {
              setSliderPosition(50);
            }
          };
          rafId = requestAnimationFrame(animateTease);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionRef.current);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [prefersReduced]);

  const cases = [
    {
      id: 0,
      title: 'Decontaminare Chimică & Detailing Complet SUV',
      category: 'DETAILING EXTERIOR SUV',
      desc: 'Îndepărtarea completă a noroiului, a murdăriei rutiere și a filmului de trafic, curățarea intensivă a jantelor și aplicarea tratamentului hidrofob de protecție.',
      beforeImg: '/images/red_theme/Gemini_Generated_Image_nf38lgnf38lgnf38.jpg',
      afterImg: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
      beforeLabel: 'ÎNAINTE: Noroi & Mizerie Rutieră',
      afterLabel: 'DUPĂ: Decontaminat & Luciu Ceramic'
    },
    {
      id: 1,
      title: 'Corecție Lac 2 Pași & Eliminare Zgârieturi',
      category: 'PAINT CORRECTION',
      desc: 'Îndepărtarea micro-zgârieturilor („pânză de păianjen”) și oxidării. Redarea profunzimii de culoare și a luciului oglindă.',
      beforeImg: '/images/paint_swirls_before.jpg',
      afterImg: '/images/paint_mirror_after.jpg',
      beforeLabel: 'ÎNAINTE: Micro-zgârieturi & Mătuire',
      afterLabel: 'DUPĂ: Luciu Oglindă & Protecție Ceramică'
    },
    {
      id: 2,
      title: 'Igienizare & Hidratare Tapițerie Piele',
      category: 'SPA INTERIOR',
      desc: 'Extragerea impurităților din porii pielii, tratament hidrofob și redarea texturii originale mate fără luciu gras.',
      beforeImg: '/images/interior_worn_before.jpg',
      afterImg: '/images/interior_clean_after.jpg',
      beforeLabel: 'ÎNAINTE: Piele Îmbătrânită & Murdărie',
      afterLabel: 'DUPĂ: Finisaj Mat Original de Showroom'
    }
  ];

  const currentCase = cases[activeTab];

  const handleMove = (clientX) => {
    userInteractedRef.current = true;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min((x / rect.width) * 100, 95));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-[#050608] relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header with Editorial Masked Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <EditorialReveal direction="up" distance={16}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ff2a1a]" />
              <span>TRANSFORMĂRI VIZIBILE</span>
            </div>
          </EditorialReveal>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
            <MaskedLineReveal delay={0.08}>Before & After Results</MaskedLineReveal>
          </h2>
          <EditorialReveal direction="up" delay={0.16} distance={14}>
            <p className="text-xs text-zinc-400 mt-2 max-w-lg mx-auto">
              Trage de cursorul interactiv stânga-dreapta pentru a compara finisajele brute cu rezultatele tratamentelor profesionale Karusel.
            </p>
          </EditorialReveal>

          {/* Switcher */}
          <EditorialReveal direction="up" delay={0.24} distance={16} className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {cases.map((c) => (
              <button
                key={c.id}
                onClick={() => { userInteractedRef.current = true; setActiveTab(c.id); setSliderPosition(50); }}
                className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === c.id
                    ? 'bg-[#ff2a1a] text-white shadow-[0_0_20px_rgba(255,42,26,0.5)]'
                    : 'glass-panel text-zinc-400 hover:text-white hover:border-[#ff2a1a]/40'
                }`}
              >
                {c.category}
              </button>
            ))}
          </EditorialReveal>
        </div>

        {/* Interactive Comparison Container */}
        <EditorialReveal direction="scale" delay={0.12} className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => { userInteractedRef.current = true; setIsDragging(true); }}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[280px] sm:h-[420px] md:h-[480px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-ew-resize select-none touch-none border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] bg-black"
          >
            {/* After image (background) */}
            <img
              src={currentCase.afterImg}
              alt="After"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before image (clipped by slider position) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentCase.beforeImg}
                alt="Before"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%', height: '100%' }}
              />
            </div>

            {/* Vertical separator line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#ff2a1a] shadow-[0_0_15px_#ff2a1a] pointer-events-none z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Dragging Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black border-2 border-[#ff2a1a] shadow-[0_0_20px_rgba(255,42,26,0.8)] flex items-center justify-center text-[#ff2a1a]">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
            </div>

            {/* Badges on screen */}
            <div className="absolute top-4 left-4 pointer-events-none z-10">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono text-zinc-300 uppercase tracking-widest backdrop-blur-md">
                {currentCase.beforeLabel}
              </span>
            </div>
            <div className="absolute top-4 right-4 pointer-events-none z-10">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-[#ff2a1a]/60 text-[10px] font-mono text-[#ff2a1a] uppercase tracking-widest font-bold backdrop-blur-md">
                {currentCase.afterLabel}
              </span>
            </div>

            {/* Bottom hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
              <span className="px-4 py-1.5 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono text-zinc-400 uppercase tracking-widest backdrop-blur-md">
                Trage stânga / dreapta
              </span>
            </div>
          </div>

          {/* Description bar */}
          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl glass-panel border border-white/10">
            <div>
              <h4 className="font-heading font-black text-base text-white uppercase tracking-tight">
                {currentCase.title}
              </h4>
              <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                {currentCase.desc}
              </p>
            </div>
            <button
              onClick={onOpenBooking}
              className="group px-5 py-2.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,42,26,0.4)] transition-all shrink-0"
            >
              <span>PROGRAMEAZĂ</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </EditorialReveal>

      </div>
    </section>
  );
}
