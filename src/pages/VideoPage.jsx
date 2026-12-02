import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Shield, 
  Clock, 
  ArrowUpRight,
  Tv,
  Film
} from 'lucide-react';

const CHAPTERS = [
  { time: 0, label: '00:00', title: 'Inspecție Studio & Iluminare Multispectrală' },
  { time: 5, label: '00:05', title: 'Prespălare & Spumă Activă WashTec' },
  { time: 10, label: '00:10', title: 'Perii Textile SofTecs & Spălare Șasiu' },
  { time: 15, label: '00:15', title: 'Curățare Interior în Hala SpaHub 600mp' },
  { time: 20, label: '00:20', title: 'Polish Orbital & Aplicare Ceară RainTecs' }
];

const SPOTLIGHTS = [
  {
    id: 1,
    title: 'Tunelul German WashTec 32 Metri',
    category: 'EXTERIOR AUTOMATION',
    desc: 'Urmărirea conturului caroseriei prin senzori optici 3D și perii din micro-fibre SofTecs ce protejează lacul.',
    duration: '0:25',
    thumbnail: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
    videoSrc: '/videos/studio-action-red.mp4'
  },
  {
    id: 2,
    title: 'SpaHub – Lucru Sincronizat 2-3 Operatori',
    category: 'INTERIOR SANITIZATION',
    desc: 'Hala încălzită de 600mp permite lucrul simultan pe habitaclu: aspirare, igienizare și hidratare materiale.',
    duration: '0:25',
    thumbnail: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
    videoSrc: '/videos/studio-action-red.mp4'
  },
  {
    id: 3,
    title: 'Piste Self-Service cu Spumă Frișcă 24/7',
    category: 'NON-STOP JET WASH',
    desc: 'Lance dedicată cu spumă densă cu timp mare de contact și clătire cu apă 100% demineralizată prin osmoză.',
    duration: '0:25',
    thumbnail: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
    videoSrc: '/videos/studio-action-red.mp4'
  },
  {
    id: 4,
    title: 'Corecție Lac & Detailing Studio',
    category: 'PAINT RESTORATION',
    desc: 'Restaurarea culorii originale prin polish mecanic în 3 pași și aplicare de protecție ceramică cuarț 9H.',
    duration: '0:25',
    thumbnail: '/images/red_theme/Gemini_Generated_Image_ukxiquukxiquukxi.jpg',
    videoSrc: '/videos/studio-action-red.mp4'
  }
];

const VIDEO_CHANNELS = [
  {
    id: 0,
    tag: 'STUDIO & TEHNOLOGIE',
    title: 'Detailing Studio Karusel în Acțiune',
    subtitle: 'Proces complet de îngrijire auto și tratament cosmetic în hala climatizată Karusel Auto Spa',
    videoSrc: '/videos/studio-action-red.mp4',
    poster: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg'
  }
];

export default function VideoPage({ onOpenBooking }) {
  const videoRef = useRef(null);
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(25);

  const currentChannel = VIDEO_CHANNELS[activeChannelIdx];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration || 25);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [currentChannel.videoSrc]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const jumpToTime = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      setCurrentTime(seconds);
      if (!isPlaying) {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const selectVideo = (spotlight) => {
    const foundIdx = VIDEO_CHANNELS.findIndex(c => c.videoSrc === spotlight.videoSrc);
    if (foundIdx !== -1) {
      setActiveChannelIdx(foundIdx);
    }
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. CINEMA HEADER (Single Video) */}
      <section className="px-6 max-w-7xl mx-auto mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#ff2a1a]" />
            <span>EXPERIENȚA VIZUALĂ KARUSEL</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
            STUDIO & TEHNOLOGIE ÎN ACȚIUNE
          </h1>
          <p className="text-xs text-zinc-400 mt-2 max-w-lg">
            Descoperă culisele celui mai mare complex de spălătorie și cosmetică auto din vestul României prin materiale video de înaltă rezoluție.
          </p>
        </div>
      </section>

      {/* 2. MASTER VIDEO PLAYER MATCHING ATTACHMENT 2 */}
      <section className="px-6 max-w-7xl mx-auto mb-14">
        <div className="rounded-3xl glass-panel border border-white/15 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative bg-black">
          
          {/* Main Video Viewport */}
          <div className="relative aspect-video sm:aspect-[21/9] w-full bg-black flex items-center justify-center group">
            <video
              ref={videoRef}
              key={currentChannel.videoSrc}
              src={currentChannel.videoSrc}
              poster={currentChannel.poster}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

            {/* Center Big Play/Pause Glowing Lime Button matching Attachment 2 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                onClick={togglePlay}
                className="pointer-events-auto w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#ff2a1a] text-white flex items-center justify-center shadow-[0_0_40px_rgba(255,42,26,0.7)] hover:scale-110 hover:shadow-[0_0_60px_rgba(255,42,26,0.9)] transition-all duration-300"
              >
                {isPlaying ? (
                  <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-white" />
                ) : (
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                )}
              </button>
            </div>

            {/* Top Video HUD Bar matching Attachment 2 */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                <span className="px-3 py-1 rounded-full bg-black/70 border border-white/20 text-[#ff2a1a] font-bold uppercase tracking-wider text-[11px] backdrop-blur-md">
                  REC LIVE • 4K 60FPS
                </span>
                <span className="hidden sm:inline-block text-zinc-300 font-bold">
                  {currentChannel.tag}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:text-[#ff2a1a] hover:border-[#ff2a1a] transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleFullscreen}
                  className="w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:text-[#ff2a1a] hover:border-[#ff2a1a] transition-colors"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Info inside Player (Desktop md+) */}
            <div className="hidden md:flex absolute bottom-6 left-6 right-6 items-end justify-between gap-4">
              <div className="max-w-xl">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#ff2a1a] font-bold">
                  {currentChannel.tag}
                </span>
                <h3 className="font-heading font-black text-2xl lg:text-3xl text-white uppercase tracking-tight mt-1">
                  {currentChannel.title}
                </h3>
                <p className="text-xs text-zinc-300 mt-1 line-clamp-2">
                  {currentChannel.subtitle}
                </p>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.6)] transition-all shrink-0"
              >
                <span>Programează Vizită</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Info cleanly stacked below video */}
          <div className="md:hidden p-5 bg-[#0a0b0f] border-t border-white/10 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#ff2a1a] font-bold">
              {currentChannel.tag}
            </span>
            <h3 className="font-heading font-black text-lg text-white uppercase tracking-tight">
              {currentChannel.title}
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {currentChannel.subtitle}
            </p>
            <button
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full bg-[#ff2a1a] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,42,26,0.5)]"
            >
              <span>Programează Vizită</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Chapters Bar below player */}
          <div className="p-4 bg-zinc-950/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <Sparkles className="w-4 h-4 text-[#ff2a1a]" />
              <span>CAPITOLE VIDEO DIRECT ACCESIBILE:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={idx}
                  onClick={() => jumpToTime(ch.time)}
                  className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-zinc-300 hover:text-[#ff2a1a] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#ff2a1a] font-mono font-bold">{ch.label}</span>
                  <span className="hidden sm:inline">{ch.title}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. TECHNOLOGY SPOTLIGHTS PLAYLIST */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              PLAYLIST TEHNOLOGIC
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Demonstrații & Capitole Detaliate
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPOTLIGHTS.map(item => (
            <div
              key={item.id}
              onClick={() => selectVideo(item)}
              className="rounded-2xl glass-panel border border-white/10 hover:border-[#ff2a1a]/50 overflow-hidden cursor-pointer group transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              <div className="relative h-44 w-full bg-black overflow-hidden">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-85 group-hover:brightness-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Play hover pill */}
                <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/75 border border-[#ff2a1a] flex items-center justify-center text-[#ff2a1a] group-hover:scale-110 group-hover:bg-[#ff2a1a] group-hover:text-white transition-all">
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </div>

                <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#ff2a1a]" />
                  <span>{item.duration}</span>
                </div>
              </div>

              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-mono font-bold text-[#ff2a1a] uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-white uppercase tracking-tight group-hover:text-[#ff2a1a] transition-colors mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 mt-4 flex items-center justify-between text-[11px] font-mono text-zinc-300 group-hover:text-[#ff2a1a]">
                  <span>Vizionează Clip</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BEHIND-THE-SCENES TECHNICAL RIG SPECS */}
      <section className="px-6 max-w-7xl mx-auto mb-16">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-2">
              FIȘĂ TEHNICĂ COMPLEXĂ
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-white">
              Performanța Echipamentelor din Video
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-black/60 border border-white/10">
              <Zap className="w-6 h-6 text-[#ff2a1a] mb-3" />
              <div className="font-heading font-black text-2xl text-white">85 - 140 BAR</div>
              <div className="text-xs font-mono text-[#ff2a1a] uppercase tracking-wider mt-1">Presiune Înaltă Jeturi</div>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Presiune calculată optim pentru îndepărtarea particulelor fără afectarea stratului de protecție sau vopselei.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-black/60 border border-white/10">
              <Shield className="w-6 h-6 text-[#ff2a1a] mb-3" />
              <div className="font-heading font-black text-2xl text-white">85% RECICLARE</div>
              <div className="text-xs font-mono text-[#ff2a1a] uppercase tracking-wider mt-1">Sistem Eco Filtrare</div>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Instalație biologică de epurare și refolosire a apei industriale pentru o amprentă minimă ecologică.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-black/60 border border-white/10">
              <Sparkles className="w-6 h-6 text-[#ff2a1a] mb-3" />
              <div className="font-heading font-black text-2xl text-white">0 PPM IMPURITĂȚI</div>
              <div className="text-xs font-mono text-[#ff2a1a] uppercase tracking-wider mt-1">Filtrare Osmoză Inversă</div>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Demineralizare totală a apei utilizate la clătirea finală: 0 pete de calcar la uscarea pe suprafață.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-black/60 border border-white/10">
              <Tv className="w-6 h-6 text-[#ff2a1a] mb-3" />
              <div className="font-heading font-black text-2xl text-white">CRI 98+ STUDIO</div>
              <div className="text-xs font-mono text-[#ff2a1a] uppercase tracking-wider mt-1">Iluminare Multispectrală</div>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Spectru luminos dublu calibrat pentru evidențierea oricărei imperfecțiuni sau micro-zgârieturi înainte de predare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="px-6 max-w-7xl mx-auto text-center">
        <div className="p-8 rounded-3xl glass-panel border border-[#ff2a1a]/30 max-w-3xl mx-auto">
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
            Vrei să experimentezi tratamentul pe propria mașină?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6">
            Te așteptăm la Karusel Auto Spa în Calea Șagului 203 Timișoara, sau rezervă o sesiune de detailing în SpaHub.
          </p>
          <button
            onClick={onOpenBooking}
            className="px-8 py-3.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.5)] transition-all"
          >
            <span>Rezervă o Programare</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
