import React from 'react';
import { Droplet, Sparkles, Shield, Disc } from 'lucide-react';

export default function QuickDock({ onSelectService }) {
  const cards = [
    {
      id: 'tunel',
      icon: Droplet,
      title: 'SPĂLĂTORIE TUNEL & PORTAL',
      desc: 'Spălare automată WashTec în 5 min, uscare și protecție caroserie.'
    },
    {
      id: 'interior',
      icon: Sparkles,
      title: 'CURĂȚARE INTERIOARĂ SPAHUB',
      desc: 'Hală încălzită 600mp, echipă dedicată de 2-3 operatori specializați.'
    },
    {
      id: 'ceara',
      icon: Shield,
      title: 'TRATAMENT PREMIUM CEARĂ',
      desc: 'Protecție hidrofobă avansată cu luciu profund de durată până la 6 luni.'
    },
    {
      id: 'detailing',
      icon: Disc,
      title: 'DETAILING & RECONDIȚIONARE',
      desc: 'Corecție lac 1-3 pași, polish faruri, compartiment motor & igienizare ozon.'
    }
  ];

  return (
    <div className="w-full z-30">
      <div className="bg-[#0c0d12]/80 backdrop-blur-xl p-2.5 sm:p-3.5 rounded-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div 
                key={card.id}
                onClick={() => onSelectService(card.id)}
                className="p-2 sm:p-2.5 group cursor-pointer hover:bg-white/[0.04] rounded-xl transition-all duration-300 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#ff2a1a]/15 border border-[#ff2a1a]/40 flex items-center justify-center text-[#ff2a1a] group-hover:scale-105 group-hover:bg-[#ff2a1a] group-hover:text-white transition-all shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-[11px] tracking-wider text-white group-hover:text-[#ff2a1a] transition-colors uppercase">
                    {card.title}
                  </h4>
                  <p className="text-[10px] text-zinc-300 leading-relaxed mt-0.5 line-clamp-2 font-normal">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
