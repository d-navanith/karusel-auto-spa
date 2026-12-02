import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, ArrowUpRight } from 'lucide-react';
import { MaskedLineReveal, EditorialReveal, LUXURY_EASE } from './MotionPrimitives';

export default function PackagesSection({ onOpenBooking }) {
  const [vehicleType, setVehicleType] = useState('turism');
  const prefersReduced = useReducedMotion();

  const packages = [
    {
      name: 'PROG 3 • RAPID WASH',
      badge: 'Zilnic',
      price: vehicleType === 'turism' ? '35 Lei' : vehicleType === 'suv' ? '45 Lei' : '55 Lei',
      desc: 'Spălare automată de întreținere pentru îndepărtarea prafului și a impurităților ușoare.',
      features: [
        'Prespălare activă de înaltă presiune',
        'Spălare cu șampon spumă activă',
        'Spălare roți și jante',
        'Uscare automată profilată contur'
      ],
      highlight: false
    },
    {
      name: 'PROG 2 • CURAT & PROTEJAT',
      badge: 'Popular',
      price: vehicleType === 'turism' ? '50 Lei' : vehicleType === 'suv' ? '60 Lei' : '75 Lei',
      desc: 'Tratament complet cu spălare sub presiune a șasiului și ceară lichidă de protecție.',
      features: [
        'Tot ce include Programul 3',
        'Spălare șasiu pe sub mașină de înaltă presiune',
        'Aplicare ceară lichidă hidrofobă de protecție',
        'Curățare intensivă jante cu presiune oscilantă',
        'Uscare superioară cu suflante duble'
      ],
      highlight: true
    },
    {
      name: 'PROG 1 • ALL INCLUSIVE SHINE',
      badge: 'Recomandat',
      price: vehicleType === 'turism' ? '65 Lei' : vehicleType === 'suv' ? '80 Lei' : '95 Lei',
      desc: 'Pachetul de vârf cu polish de luciu înalt RainTecs și tratament hidrofob total.',
      features: [
        'Tot ce include Programul 2',
        'Tratament polish luciu intens RainTecs',
        'Efect hidrofob de respingere a apei pe parbriz',
        'Protecție UV de lungă durată împotriva decolorării',
        'Inspecție finală manuală a conturului'
      ],
      highlight: false
    }
  ];

  return (
    <section id="pachete" className="py-24 bg-[#040507] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header with Editorial Masked Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <EditorialReveal direction="up" distance={16}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/40 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
              PACHETE SPĂLĂTORIE TUNEL & PORTAL
            </div>
          </EditorialReveal>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
            <MaskedLineReveal delay={0.08}>Tarife Transparente, Rezultate Impecabile</MaskedLineReveal>
          </h2>
          <EditorialReveal direction="up" delay={0.16} distance={14}>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
              Alege categoria autovehiculului tău pentru a vizualiza prețurile exacte.
            </p>
          </EditorialReveal>

          {/* Happy Hours Banner Highlight */}
          <EditorialReveal direction="up" delay={0.22} distance={14}>
            <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl glass-panel border border-[#ff2a1a]/30 text-xs">
              <Clock className="w-4 h-4 text-[#ff2a1a] shrink-0" />
              <span className="text-zinc-200">
                <strong className="text-[#ff2a1a]">HAPPY HOURS:</strong> Luni - Vineri între <strong>08:00 - 11:00</strong> & <strong>19:00 - 22:00</strong> beneficiezi de <strong>-10 LEI reducere</strong> la spălările automate!
              </span>
            </div>
          </EditorialReveal>

          {/* Vehicle Category Switcher */}
          <EditorialReveal direction="up" delay={0.28} distance={14} className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'turism', label: 'Autoturism' },
              { id: 'suv', label: 'SUV / Crossover / 4x4' },
              { id: 'van', label: 'Dube / Microbuze' }
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setVehicleType(v.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  vehicleType === v.id
                    ? 'bg-[#ff2a1a] text-white font-black shadow-[0_0_20px_rgba(255,42,26,0.6)] scale-105'
                    : 'glass-panel text-zinc-400 hover:text-white hover:border-[#ff2a1a]/40'
                }`}
              >
                {v.label}
              </button>
            ))}
          </EditorialReveal>
        </div>

        {/* Pricing Cards with Choreographed Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={prefersReduced ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.78, delay: idx * 0.14, ease: LUXURY_EASE }}
              whileHover={prefersReduced ? undefined : { y: -6, transition: { duration: 0.28, ease: LUXURY_EASE } }}
              className={`group rounded-3xl p-8 transition-colors flex flex-col justify-between ${
                pkg.highlight
                  ? 'glass-panel-red border-2 border-[#ff2a1a] shadow-[0_0_50px_rgba(255,42,26,0.25)] md:scale-105 z-10'
                  : 'glass-panel border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#ff2a1a]">
                    {pkg.name}
                  </span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider ${
                    pkg.highlight ? 'bg-[#ff2a1a] text-white shadow-md shadow-[#ff2a1a]/40' : 'bg-white/10 text-zinc-300'
                  }`}>
                    {pkg.badge}
                  </span>
                </div>

                <div className="my-6">
                  <motion.span
                    key={pkg.price}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className="inline-block font-heading font-black text-4xl sm:text-5xl text-white tabular-nums"
                  >
                    {pkg.price}
                  </motion.span>
                  <span className="text-zinc-500 text-xs ml-2">/ spălare cu TVA</span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                  {pkg.desc}
                </p>

                <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                  {pkg.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="w-4 h-4 text-[#ff2a1a] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className={`w-full py-3.5 rounded-full font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  pkg.highlight
                    ? 'bg-[#ff2a1a] hover:bg-[#ff3b30] text-white shadow-xl hover:shadow-[0_0_35px_rgba(255,42,26,0.8)]'
                    : 'glass-panel hover:bg-white/10 text-white border border-white/20 hover:border-[#ff2a1a]'
                }`}
              >
                <span>Alege Acest Pachet</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
