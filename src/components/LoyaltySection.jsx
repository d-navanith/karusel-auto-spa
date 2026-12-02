import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Gift, ArrowUpRight, CheckCircle2, Percent, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LoyaltySection({ onOpenBooking }) {
  const perks = [
    'Bonus instant de până la 20% la fiecare reîncărcare',
    'Plată rapidă contactless la pistele Self-Service 24/7',
    'Prioritate la recepția din hala încălzită SpaHub',
    'Factură fiscală lunară centralizată pentru companii și flote'
  ];

  return (
    <section id="card" className="py-24 bg-[#050608] relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="rounded-3xl glass-panel border border-[#ff2a1a]/30 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-gradient-to-br from-[#0c0d12] via-[#050608] to-[#120707]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Left Content (Matching Mockup Slice 6) */}
            <div className="lg:col-span-7 p-8 sm:p-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
                <Gift className="w-3.5 h-3.5 text-[#ff2a1a]" />
                <span>PROGRAM OFICIAL DE FIDELIZARE</span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4 leading-tight">
                Karusel Card – Exclusive Privileges & Instant Benefits
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl mb-6">
                Cardul Karusel este cheia ta de acces inteligent la toate facilitățile complexului din Timișoara. Reîncarci cu bonus până la 20% la fiecare alimentare și scapi complet de grija fiselor sau a banilor mărunți.
              </p>

              {/* Perks list */}
              <div className="space-y-2.5 mb-8">
                {perks.map((p, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#ff2a1a] shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/vip-card"
                  className="px-8 py-3.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.5)] transition-all"
                >
                  <span>GET YOUR CARD</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/prices"
                  className="px-6 py-3.5 rounded-full glass-panel border border-white/20 text-xs font-mono font-bold text-zinc-300 hover:text-white hover:border-[#ff2a1a] transition-colors"
                >
                  Vezi Toate Tarifele
                </Link>
              </div>
            </div>

            {/* Right Card Image (Matching Mockup Slice 6) */}
            <div className="lg:col-span-5 relative h-80 sm:h-96 lg:h-full min-h-[380px] w-full bg-black overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10">
              <img 
                src="/images/red_theme/Gemini_Generated_Image_5d5owq5d5owq5d5o.jpg" 
                alt="Karusel VIP Card Hand" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover filter brightness-95 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
