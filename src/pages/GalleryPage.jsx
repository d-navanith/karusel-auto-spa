import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Eye, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sliders, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight,
  Maximize2
} from 'lucide-react';

const BEFORE_AFTER_CASES = [
  {
    id: 'suv-mud',
    title: 'Decontaminare Chimică & Detailing Complet SUV',
    category: 'DETAILING EXTERIOR SUV',
    beforeImg: '/images/red_theme/Gemini_Generated_Image_nf38lgnf38lgnf38.jpg',
    afterImg: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
    beforeLabel: 'ÎNAINTE: NOROI & MIZERIE RUTIERĂ',
    afterLabel: 'DUPĂ: DECONTAMINAT & LUCIU CERAMIC',
    desc: 'Spălare decontaminantă a șasiului și caroseriei, îndepărtarea completă a peliculei abrazive de trafic, curățare jante forjate și tratament hidrofob total.'
  },
  {
    id: 'paint-correction',
    title: 'Corecție Lac 2 Pași & Eliminare Zgârieturi',
    category: 'PAINT CORRECTION',
    beforeImg: '/images/paint_swirls_before.jpg',
    afterImg: '/images/paint_mirror_after.jpg',
    beforeLabel: 'ÎNAINTE: MICRO-ZGÂRIETURI & MĂTUIRE',
    afterLabel: 'DUPĂ: LUCIU OGLINDĂ & CERAMICĂ',
    desc: 'Polish orbital în pași multipli cu paste abrazive de precizie. Peste 95% din pânza de păianjen și holograme au fost eliminate complet.'
  },
  {
    id: 'interior-spa',
    title: 'Curățare Interior • Tapițerie Piele & Habitaclu',
    category: 'SPA INTERIOR',
    beforeImg: '/images/interior_worn_before.jpg',
    afterImg: '/images/interior_clean_after.jpg',
    beforeLabel: 'ÎNAINTE: PIELE UZATĂ & MURDĂRIE',
    afterLabel: 'DUPĂ: ASPECT MAT ORIGINAL & OZON',
    desc: 'Degresare profundă a porilor pielii, hidratare cu balsam cu lanolină și sterilizare a climatizării cu generator de ozon.'
  }
];

const GALLERY_PHOTOS = [
  {
    id: 1,
    title: 'Complexul Karusel – Vedere Nocturnă',
    category: 'exterior',
    categoryName: 'Complex Exterior',
    img: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
    desc: 'Semnalistică neon roșie Karusel și iluminare de înaltă intensitate pe Calea Șagului 203.'
  },
  {
    id: 2,
    title: 'Piste Spălare & Tunel cu Spumă Activă',
    category: 'tunel',
    categoryName: 'Tunel & Piste',
    img: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
    desc: 'Atmosferă nocturnă industrială cu tuburi LED roșii și aplicare spumă frișcă densă.'
  },
  {
    id: 3,
    title: 'Cardul Karusel VIP în Acțiune',
    category: 'exterior',
    categoryName: 'Card VIP',
    img: '/images/red_theme/Gemini_Generated_Image_5d5owq5d5owq5d5o.jpg',
    desc: 'Cardul contactless oficial pentru acces rapid și până la +20% credit bonus la reîncărcare.'
  },
  {
    id: 4,
    title: 'Hala SpaHub & Detailing Tehnician',
    category: 'interior',
    categoryName: 'SpaHub & Detailing',
    img: '/images/red_theme/Gemini_Generated_Image_nf38lgnf38lgnf38.jpg',
    desc: 'Detailing specialist inspectând caroseria sub iluminare LED multispectrală.'
  },
  {
    id: 5,
    title: 'Detailing Jante & Etriere Roșii de Frână',
    category: 'detailing',
    categoryName: 'Detailing & Polish',
    img: '/images/red_theme/Gemini_Generated_Image_rb53jhrb53jhrb53.jpg',
    desc: 'Decontaminare chimică feroasă a jantelor și tratament hidrofob termorezistent pe etriere.'
  },
  {
    id: 6,
    title: 'Curățare Tapițerie Piele & Interior SpaHub',
    category: 'interior',
    categoryName: 'SpaHub Interior',
    img: '/images/red_theme/Gemini_Generated_Image_ukxiquukxiquukxi.jpg',
    desc: 'Igienizare profundă cu abur și loțiuni speciale de hidratare a pielii cu finisaj mat.'
  },
  {
    id: 7,
    title: 'Piste Self-Service Non-Stop 24/7',
    category: 'tunel',
    categoryName: 'Piste Self-Service',
    img: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
    desc: 'Piste acoperite cu brațe rotative la 360 de grade și jeturi de înaltă presiune 140 Bar.'
  },
  {
    id: 8,
    title: 'Detailing Studio & Polish Caroserie',
    category: 'detailing',
    categoryName: 'Detailing & Polish',
    img: '/images/red_theme/Gemini_Generated_Image_m1l625m1l625m1l6.jpg',
    desc: 'Corecție a vopselei și aplicare de acoperire ceramică 9H în hală climatizată.'
  },
  {
    id: 9,
    title: 'Recepție & Intrare Nocturnă Karusel',
    category: 'exterior',
    categoryName: 'Complex Exterior',
    img: '/images/red_theme/Gemini_Generated_Image_oshvdboshvdboshv.jpg',
    desc: 'Fațada modernă a complexului Karusel Auto Spa Timișoara noaptea.'
  }
];

export default function GalleryPage({ onOpenBooking }) {
  // Before / After State
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Gallery Filter State
  const [filter, setFilter] = useState('all');

  // Lightbox Modal State
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  const filteredPhotos = filter === 'all'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(p => p.category === filter);

  // Dragging logic for slider
  const handleMove = (clientX, rect) => {
    const x = clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(pos);
  };

  const handleTouchMove = (e) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e) => {
    if (!isDragging && e.buttons !== 1) return;
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. HEADER */}
      <section className="px-6 max-w-7xl mx-auto mb-14 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-xs font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
          <Sparkles className="w-4 h-4 text-[#ff2a1a]" />
          <span>GALERIE FOTO & TRANSFORMARE DETAILING</span>
        </div>
        <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-4">
          Rezultate Reale. Strălucire de Studio.
        </h1>
        <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto">
          Explorează transformările spectaculoase realizate în centrul Karusel Auto Spa Timișoara: comparații interactive înainte/după și imagini de detaliu.
        </p>
      </section>

      {/* 2. INTERACTIVE BEFORE & AFTER SLIDER SHOWCASE */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <div className="p-6 sm:p-10 rounded-3xl glass-panel border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          
          {/* Case Selector Tabs matching Attachment 3 */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
                TRANSFORMĂRI VIZIBILE
              </span>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                {activeCase.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {BEFORE_AFTER_CASES.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveCaseIndex(idx);
                    setSliderPosition(50);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeCaseIndex === idx
                      ? 'bg-[#ff2a1a] text-white shadow-[0_0_20px_rgba(255,42,26,0.6)]'
                      : 'glass-panel text-zinc-400 hover:text-white hover:border-[#ff2a1a]/40'
                  }`}
                >
                  {c.category}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Split Viewport matching Attachment 3 */}
          <div 
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/15 bg-black"
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Full Background) */}
            <img 
              src={activeCase.afterImg} 
              alt={activeCase.afterLabel}
              className="absolute inset-0 w-full h-full object-cover" 
            />

            {/* Before Image (Clipped by slider position) */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img 
                src={activeCase.beforeImg} 
                alt={activeCase.beforeLabel}
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Glowing Red Divider Line matching Attachment 3 */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-[#ff2a1a] shadow-[0_0_15px_#ff2a1a] cursor-ew-resize z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle Disc */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black border-2 border-[#ff2a1a] shadow-[0_0_20px_rgba(255,42,26,0.8)] flex items-center justify-center text-[#ff2a1a]">
                <Sliders className="w-4 h-4" />
              </div>
            </div>

            {/* Badges on screen matching Attachment 3 */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 text-[10px] font-mono text-zinc-300 uppercase tracking-widest backdrop-blur-md">
                {activeCase.beforeLabel}
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10 pointer-events-none">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-[#ff2a1a]/60 text-[10px] font-mono text-[#ff2a1a] uppercase tracking-widest font-bold backdrop-blur-md">
                {activeCase.afterLabel}
              </span>
            </div>

            {/* Bottom drag hint matching Attachment 3 */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <span className="px-4 py-1.5 rounded-full bg-black/80 border border-white/20 text-[10px] font-mono text-zinc-300 backdrop-blur-md uppercase tracking-wider">
                TRAGE STÂNGA / DREAPTA
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 mt-4 leading-relaxed font-normal">
            <span className="text-[#ff2a1a] font-bold uppercase font-mono mr-2">DETALII TRATAMENT:</span>
            {activeCase.desc}
          </p>

        </div>
      </section>

      {/* 3. PHOTO GALLERY SECTION WITH FILTERS */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              FOTOGRAFII DE PREZENTARE
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Studio, Hală & Tehnologie
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Toate' },
              { id: 'tunel', label: 'Tunel & Piste' },
              { id: 'interior', label: 'SpaHub & Interior' },
              { id: 'detailing', label: 'Detailing & Polish' },
              { id: 'exterior', label: 'Complex Exterior' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
                  filter === f.id
                    ? 'bg-[#ff2a1a] text-black shadow-sm'
                    : 'glass-panel text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              onClick={() => setLightboxIndex(idx)}
              className="rounded-2xl glass-panel border border-white/10 hover:border-[#ff2a1a]/50 overflow-hidden cursor-pointer group flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full bg-black overflow-hidden">
                <img 
                  src={photo.img} 
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Category Pill */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-[9px] font-mono text-[#ff2a1a] uppercase font-bold backdrop-blur-md">
                    {photo.categoryName}
                  </span>
                </div>

                {/* Inspect Button on hover */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 rounded-full bg-[#ff2a1a] text-black shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-3 left-4 right-4">
                  <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight group-hover:text-[#ff2a1a] transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-[11px] text-zinc-300 mt-1 line-clamp-1">
                    {photo.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 select-none"
          >
            {/* Top Toolbar */}
            <div className="w-full max-w-6xl flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 font-mono text-xs font-bold text-[#ff2a1a]">
                  {filteredPhotos[lightboxIndex].categoryName}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#ff2a1a] hover:text-black text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image Viewport */}
            <div className="relative w-full max-w-5xl flex-grow flex items-center justify-center my-4">
              <img 
                src={filteredPhotos[lightboxIndex].img} 
                alt={filteredPhotos[lightboxIndex].title}
                className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10" 
              />

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
                }}
                className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#ff2a1a] hover:text-[#ff2a1a] transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
                }}
                className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#ff2a1a] hover:text-[#ff2a1a] transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Details Info */}
            <div className="w-full max-w-3xl text-center z-10">
              <h3 className="font-heading font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                {filteredPhotos[lightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-xl mx-auto">
                {filteredPhotos[lightboxIndex].desc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. CTA CALLOUT */}
      <section className="px-6 max-w-7xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-[#ff2a1a]/30 max-w-3xl mx-auto">
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
            Dorești o transformare similară pentru mașina ta?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6">
            Te așteptăm la Karusel Auto Spa în Timișoara, sau rezervă o sesiune de detailing în SpaHub.
          </p>
          <button
            onClick={onOpenBooking}
            className="px-8 py-3.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.6)] transition-all"
          >
            <span>Rezervă O Programare</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
