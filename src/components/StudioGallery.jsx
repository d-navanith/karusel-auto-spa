import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MaskedLineReveal, EditorialReveal, CinematicImageMask } from './MotionPrimitives';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Neon Karusel Wall Emblem',
    category: 'STUDIO SIGNAGE',
    desc: 'Semnalistică neon roșie Karusel pe perete din beton industrial în studioul de detailing.',
    img: '/images/red_theme/Gemini_Generated_Image_rb53jhrb53jhrb53.jpg',
    span: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    id: 2,
    title: 'Complexul Karusel – Nocturnă',
    category: 'FACILITY EXTERIOR',
    desc: 'Iluminare de înaltă intensitate și semnalistică LED vizibilă pe Calea Șagului 203.',
    img: '/images/red_theme/Gemini_Generated_Image_oshvdboshvdboshv.jpg',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 3,
    title: 'Ansamblu Autoglobus & Piste',
    category: 'AERIAL VIEW',
    desc: 'Platforma integrată de 6.000 mp găzduind tunelul, pistele self-service și hala SpaHub.',
    img: '/images/red_theme/Gemini_Generated_Image_v6vo0yv6vo0yv6vo.jpg',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 4,
    title: 'Hala SpaHub & Piste Spălare',
    category: 'ACTIVE BAYS',
    desc: 'Lucru simultan pe mai multe vehicule sub lumini de inspecție și spumă activă.',
    img: '/images/red_theme/Gemini_Generated_Image_m1l625m1l625m1l6.jpg',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 5,
    title: 'Studio Detailing & Polish',
    category: 'PAINT PERFECTION',
    desc: 'Corecție a vopselei și aplicare ceramică în mediu controlat termic.',
    img: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
    span: 'col-span-1 md:col-span-1 row-span-1'
  }
];

export default function StudioGallery({ onOpenBooking }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section id="galerie" className="py-24 bg-[#050608] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <EditorialReveal direction="up" distance={16}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#ff2a1a]" />
                <span>FACILITATE & ATMOSFERĂ</span>
              </div>
            </EditorialReveal>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
              <MaskedLineReveal delay={0.08}>Studio & Technology in Action</MaskedLineReveal>
            </h2>
            <EditorialReveal direction="up" delay={0.18} distance={14}>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xl">
                Real-time insight into our Timișoara automotive spa. Echipamente germane WashTec și atmosferă industrială de studio.
              </p>
            </EditorialReveal>
          </div>

          <EditorialReveal direction="right" delay={0.15} distance={20}>
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-white/15 text-xs font-mono font-bold text-zinc-300 hover:text-white hover:border-[#ff2a1a] transition-colors"
            >
              <span>Vezi Toată Galeria</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ff2a1a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </EditorialReveal>
        </div>

        {/* 5-Photo Mosaic Grid with Editorial Masked Reveals & Featured Tile Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#ff2a1a]/60 cursor-pointer transition-all duration-500 bg-black ${item.span}`}
            >
              <CinematicImageMask
                direction={idx === 0 ? 'left' : 'up'}
                delay={idx * 0.09}
                duration={0.95}
                parallax={idx === 0}
                parallaxStrength={6}
                className="w-full h-full"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-85 group-hover:brightness-100"
                />
              </CinematicImageMask>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

              {/* Hover Inspect Icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="p-2 rounded-full bg-[#ff2a1a] text-white shadow-lg">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Caption revealed smoothly after photo mask settles */}
              <EditorialReveal
                direction="up"
                delay={idx * 0.09 + 0.24}
                distance={14}
                className="absolute bottom-4 left-4 right-4 pointer-events-none"
              >
                <span className="text-[9px] font-mono font-bold text-[#ff2a1a] uppercase tracking-wider block mb-1">
                  {item.category}
                </span>
                <h4 className="font-heading font-black text-base sm:text-lg text-white uppercase tracking-tight group-hover:text-[#ff2a1a] transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-zinc-300 line-clamp-1 mt-0.5">
                  {item.desc}
                </p>
              </EditorialReveal>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 select-none"
          >
            <div className="w-full max-w-6xl flex items-center justify-between z-10">
              <span className="px-3 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 font-mono text-xs font-bold text-[#ff2a1a]">
                {GALLERY_ITEMS[lightboxIndex].category}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#ff2a1a] hover:text-white text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-w-5xl flex-grow flex items-center justify-center my-4">
              <img 
                src={GALLERY_ITEMS[lightboxIndex].img} 
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10" 
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
                }}
                className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#ff2a1a] hover:text-[#ff2a1a] transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
                }}
                className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#ff2a1a] hover:text-[#ff2a1a] transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="w-full max-w-2xl text-center z-10">
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h3>
              <p className="text-xs text-zinc-300 mt-1">
                {GALLERY_ITEMS[lightboxIndex].desc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
