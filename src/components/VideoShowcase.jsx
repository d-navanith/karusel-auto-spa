import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, ArrowUpRight } from 'lucide-react';
import { MaskedLineReveal, EditorialReveal, CinematicImageMask } from './MotionPrimitives';

export default function VideoShowcase({ onOpenBooking }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  // Only start downloading & playing the studio video when approaching the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          if (videoRef.current && isPlaying) {
            videoRef.current.play().catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlaying]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 bg-[#030406] relative border-t border-white/5 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#ff2a1a]/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Clean Section Title (Single Video) with Editorial Masked Headline */}
        <div className="mb-8 sm:mb-10">
          <EditorialReveal direction="up" distance={16}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/40 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#ff2a1a]" />
              <span>EXPERIENȚA VIZUALĂ KARUSEL</span>
            </div>
          </EditorialReveal>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
            <MaskedLineReveal delay={0.08}>Studio & Tehnologie în Acțiune</MaskedLineReveal>
          </h2>
          <EditorialReveal direction="up" delay={0.18} distance={16}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xl">
              Descoperă culisele celui mai mare complex de spălătorie și cosmetică auto din vestul României prin materiale video de înaltă rezoluție.
            </p>
          </EditorialReveal>
        </div>

        {/* Single Video Player Display Container with Centered Cinematic Mask Reveal */}
        <CinematicImageMask
          direction="center"
          duration={1.0}
          className="rounded-2xl sm:rounded-3xl glass-panel border border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.8)]"
        >
          <div className="relative aspect-video md:aspect-[21/9] w-full bg-black group">
            {/* Single Studio Action Video (lazy-loaded on scroll proximity) */}
            <video
              ref={videoRef}
              src={shouldLoadVideo ? '/videos/studio-action-red.mp4' : undefined}
              poster="/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg"
              preload={shouldLoadVideo ? 'metadata' : 'none'}
              autoPlay={shouldLoadVideo}
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover object-center brightness-95 contrast-105 transition-all duration-700"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45 pointer-events-none"></div>

            {/* Top Bar inside Player */}
            <div className="absolute top-3 left-3 right-3 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500 animate-ping"></span>
                <span className="px-2.5 py-1 sm:px-3 rounded-full bg-black/70 border border-white/20 text-[#ff2a1a] font-bold uppercase tracking-wider text-[10px] sm:text-[11px]">
                  REC LIVE • 4K 60FPS
                </span>
                <span className="hidden sm:inline-block text-zinc-300 font-bold">
                  STUDIO & TEHNOLOGIE
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:text-[#ff2a1a] hover:border-[#ff2a1a] transition-colors"
                  aria-label="Toggle Mute"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                </button>
              </div>
            </div>

            {/* Center Play/Pause Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                onClick={togglePlay}
                className="pointer-events-auto w-13 h-13 p-3.5 sm:p-0 sm:w-20 sm:h-20 rounded-full bg-[#ff2a1a] text-white flex items-center justify-center shadow-[0_0_40px_rgba(255,42,26,0.8)] hover:scale-110 hover:shadow-[0_0_60px_rgba(255,42,26,1)] transition-all duration-300"
                aria-label="Play or Pause Video"
              >
                {isPlaying ? <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-white" /> : <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-white ml-0.5" />}
              </button>
            </div>

            {/* Desktop Overlay Info Bar (md+ stays overlaid inside video) */}
            <div className="hidden md:flex absolute bottom-6 left-6 right-6 items-end justify-between gap-4">
              <div className="max-w-xl">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#ff2a1a] font-bold">
                  STUDIO & TEHNOLOGIE
                </span>
                <h3 className="font-heading font-black text-2xl lg:text-3xl text-white uppercase tracking-tight mt-1">
                  Detailing Studio Karusel în Acțiune
                </h3>
                <p className="text-xs text-zinc-300 mt-1 line-clamp-2">
                  Proces complet de îngrijire auto și tratament cosmetic în hala climatizată Karusel Auto Spa
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="bg-black/70 border border-white/20 px-4 py-2.5 rounded-2xl text-right font-mono">
                  <div className="text-lg font-black text-[#ff2a1a]">Karusel Studio</div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-400">Locație Timișoara</div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3 rounded-2xl red-button font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
                >
                  <span>Programează</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Info Bar cleanly stacked BELOW video (Zero Overlap!) */}
          <div className="md:hidden p-5 bg-[#0a0b0f] border-t border-white/10 space-y-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#ff2a1a] font-bold">
                STUDIO & TEHNOLOGIE
              </span>
              <h3 className="font-heading font-black text-lg sm:text-xl text-white uppercase tracking-tight mt-1">
                Detailing Studio Karusel în Acțiune
              </h3>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                Proces complet de îngrijire auto și tratament cosmetic în hala climatizată Karusel Auto Spa
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="bg-black/60 border border-white/15 px-3.5 py-2 rounded-xl font-mono">
                <div className="text-sm font-black text-[#ff2a1a]">Karusel Studio</div>
                <div className="text-[9px] uppercase tracking-wider text-zinc-400">Locație Timișoara</div>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-5 py-3 rounded-xl red-button font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shrink-0"
              >
                <span>Programează</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </CinematicImageMask>
      </div>
    </section>
  );
}
