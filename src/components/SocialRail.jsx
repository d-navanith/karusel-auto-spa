import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, YoutubeIcon, TikTokIcon } from './Icons';

export default function SocialRail() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }

    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 450);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  if (isHome && !scrolledPastHero) {
    return null;
  }

  return (
    <aside className="fixed left-6 bottom-32 z-40 hidden xl:flex flex-col items-center space-y-6">
      {/* Social Icons */}
      <div className="flex flex-col items-center space-y-4">
        <a
          href="https://www.instagram.com/karusel.auto.spa/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a]/60 hover:scale-110 transition-all"
        >
          <InstagramIcon className="w-4 h-4" />
        </a>
        <a
          href="https://www.facebook.com/karuselautospa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a]/60 hover:scale-110 transition-all"
        >
          <FacebookIcon className="w-4 h-4" />
        </a>
        <a
          href="https://www.youtube.com/@KaruselAutoSpa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a]/60 hover:scale-110 transition-all"
        >
          <YoutubeIcon className="w-4 h-4" />
        </a>
        <a
          href="https://www.tiktok.com/@karuselautospa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a]/60 hover:scale-110 transition-all"
        >
          <TikTokIcon className="w-4 h-4" />
        </a>
      </div>

      {/* Vertical line and rotated text */}
      <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
      <div className="[writing-mode:vertical-lr] rotate-180 text-[10px] uppercase font-mono font-bold tracking-[0.3em] text-zinc-400 select-none">
        URMĂREȘTE-NE
      </div>
    </aside>
  );
}
