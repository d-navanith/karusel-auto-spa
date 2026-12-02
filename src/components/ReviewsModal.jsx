import React from 'react';
import { X, Star, ExternalLink } from 'lucide-react';

export default function ReviewsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const reviews = [
    {
      author: 'Mihai D.',
      car: 'Porsche Panamera',
      text: 'Cea mai performantă spălătorie din Timișoara. Tunelul WashTec nu zgârie deloc lacul, iar la interior băieții din SpaHub curăță impecabil în sub 15 minute.',
      rating: 5,
      date: 'Acum 2 săptămâni'
    },
    {
      author: 'Cristina V.',
      car: 'BMW X5',
      text: 'Am făcut tratamentul cu ceară manuală înainte de iarnă. Apa fuge pur și simplu de pe mașină, iar luciul este incredibil.',
      rating: 5,
      date: 'Acum o lună'
    },
    {
      author: 'Radu M.',
      car: 'Mercedes-Benz E-Class',
      text: 'Profesionalism desăvârșit. Recomand cu încredere și abonamentul cu Card Karusel pentru reduceri constante.',
      rating: 5,
      date: 'Acum 3 săptămâni'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-panel-red rounded-3xl p-6 sm:p-8 border border-[#ff2a1a]/30 text-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-heading font-black text-white">4.9</span>
            <div className="flex text-[#ff2a1a]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#ff2a1a]" />
              ))}
            </div>
            <span className="text-xs text-zinc-400 ml-1 font-mono">din peste 1,200 recenzii Google</span>
          </div>
          <h2 className="font-heading font-black text-2xl uppercase tracking-wide text-white">
            Părerea Clienților Noștri
          </h2>
        </div>

        <div className="space-y-4 mb-6">
          {reviews.map((r, idx) => (
            <div key={idx} className="p-4 rounded-2xl glass-panel border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">{r.author} <span className="text-zinc-500 font-normal">({r.car})</span></span>
                <span className="text-zinc-500 text-[10px]">{r.date}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed italic">"{r.text}"</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white"
          >
            Închide
          </button>
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJN7BaYK9dRUcRbsq4tOG7Tmc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full gold-button font-bold uppercase text-[11px] tracking-wider"
          >
            <span>Lasă o Recenzie pe Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
