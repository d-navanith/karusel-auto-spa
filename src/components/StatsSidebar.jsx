import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Award, ShieldCheck, Star } from 'lucide-react';

export default function StatsSidebar({ onOpenReviews }) {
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
    <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end space-y-4 select-none animate-fadeIn">
      {/* 10+ Years / WashTec */}
      <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3.5 border border-white/10 hover:border-[#ff2a1a]/60 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(255,42,26,0.2)]">
        <div className="text-right">
          <div className="font-heading font-black text-lg text-white group-hover:text-[#ff2a1a] transition-colors">10+ ANI</div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 font-medium">EXPERIENȚĂ & CALITATE</div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 flex items-center justify-center text-[#ff2a1a]">
          <Award className="w-5 h-5" />
        </div>
      </div>

      {/* 50000+ Vehicles */}
      <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3.5 border border-white/10 hover:border-[#ff2a1a]/60 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(255,42,26,0.2)]">
        <div className="text-right">
          <div className="font-heading font-black text-lg text-white group-hover:text-[#ff2a1a] transition-colors">50,000+</div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 font-medium">MAȘINI CURĂȚATE</div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 flex items-center justify-center text-[#ff2a1a]">
          <ShieldCheck className="w-5 h-5" />
        </div>
      </div>

      {/* 4.9 Rating */}
      <div 
        onClick={onOpenReviews}
        className="glass-panel p-3.5 rounded-2xl flex items-center gap-3.5 border border-white/10 hover:border-[#ff2a1a] cursor-pointer transition-all duration-300 group hover:scale-105 hover:shadow-[0_0_25px_rgba(255,42,26,0.3)]"
      >
        <div className="text-right">
          <div className="font-heading font-black text-lg text-white group-hover:text-[#ff2a1a] transition-colors flex items-center justify-end gap-1">
            <span>4.9</span>
            <span className="text-xs text-[#ff2a1a]">★</span>
          </div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 font-medium">GOOGLE REVIEWS</div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-[#ff2a1a]/15 border border-[#ff2a1a]/40 flex items-center justify-center text-[#ff2a1a]">
          <Star className="w-5 h-5 fill-[#ff2a1a]" />
        </div>
      </div>
    </aside>
  );
}
