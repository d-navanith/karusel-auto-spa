import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  X, 
  Sparkles, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck, 
  Car, 
  FileText, 
  Zap, 
  Droplets,
  CreditCard,
  Percent
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CAR_CLASSES = [
  { id: 's', label: 'Clasa S', sub: 'Mini & Compact', examples: 'ex: VW Polo, Renault Clio, Mini Cooper' },
  { id: 'm', label: 'Clasa M', sub: 'Sedan & Break', examples: 'ex: Skoda Octavia, VW Passat, BMW Seria 3' },
  { id: 'l', label: 'Clasa L', sub: 'SUV & Crossover', examples: 'ex: VW Tiguan, BMW X3/X5, Audi Q5' },
  { id: 'xl', label: 'Clasa XL', sub: 'Van & 4x4 Mare', examples: 'ex: Mercedes V-Class, Ford Ranger, Dubă' }
];

const TUNNEL_PROGRAMS = [
  {
    id: 1,
    name: 'Program 1 • Basic Wash',
    badge: 'RAPID • 3 MIN',
    desc: 'Spălare de întreținere pentru îndepărtarea prafului de suprafață.',
    prices: { s: 35, m: 40, l: 45, xl: 55 },
    features: [
      { text: 'Prespălare automată de joasă presiune', inc: true },
      { text: 'Spălare perii textile SofTecs WashTec', inc: true },
      { text: 'Clătire cu apă pură osmozată (fără pete)', inc: true },
      { text: 'Uscare automată profilată contur', inc: true },
      { text: 'Spălare jante și roți cu perii rotative', inc: false },
      { text: 'Spălare inferioară de înaltă presiune pe șasiu', inc: false },
      { text: 'Polish de luciu intens RainTecs', inc: false },
      { text: 'Ceară caldă hidrofobă de conservare', inc: false }
    ]
  },
  {
    id: 2,
    name: 'Program 2 • Super Clean',
    badge: 'POPULAR',
    desc: 'Adaugă curățarea jantelor și ceară de protecție împotriva ploii.',
    prices: { s: 45, m: 50, l: 58, xl: 70 },
    features: [
      { text: 'Prespălare automată de joasă presiune', inc: true },
      { text: 'Spălare perii textile SofTecs WashTec', inc: true },
      { text: 'Clătire cu apă pură osmozată (fără pete)', inc: true },
      { text: 'Uscare automată profilată contur', inc: true },
      { text: 'Spălare jante și roți cu perii rotative', inc: true },
      { text: 'Spălare inferioară de înaltă presiune pe șasiu', inc: false },
      { text: 'Polish de luciu intens RainTecs', inc: false },
      { text: 'Ceară caldă hidrofobă de conservare', inc: true }
    ]
  },
  {
    id: 3,
    name: 'Program 3 • All-Round Care',
    badge: 'RECOMANDAT SEZON',
    desc: 'Protejează trenul de rulare și șasiul împotriva sării și coroziunii.',
    prices: { s: 55, m: 60, l: 70, xl: 85 },
    popular: true,
    features: [
      { text: 'Prespălare automată de înaltă presiune', inc: true },
      { text: 'Spălare perii textile SofTecs WashTec', inc: true },
      { text: 'Clătire cu apă pură osmozată (fără pete)', inc: true },
      { text: 'Uscare automată profilată contur', inc: true },
      { text: 'Spălare jante și roți cu perii rotative', inc: true },
      { text: 'Spălare inferioară de înaltă presiune pe șasiu', inc: true },
      { text: 'Polish de luciu intens RainTecs', inc: false },
      { text: 'Ceară caldă hidrofobă de conservare', inc: true }
    ]
  },
  {
    id: 4,
    name: 'Program 4 • RainTecs Polish',
    badge: 'STRĂLUCIRE OGLINDĂ',
    desc: 'Include tratamentul revoluționar de lustruire cu nano-polimeri.',
    prices: { s: 70, m: 75, l: 85, xl: 105 },
    features: [
      { text: 'Prespălare automată de înaltă presiune', inc: true },
      { text: 'Spălare perii textile SofTecs WashTec', inc: true },
      { text: 'Clătire cu apă pură osmozată (fără pete)', inc: true },
      { text: 'Uscare automată profilată contur', inc: true },
      { text: 'Spălare jante și roți cu perii rotative', inc: true },
      { text: 'Spălare inferioară de înaltă presiune pe șasiu', inc: true },
      { text: 'Polish de luciu intens RainTecs', inc: true },
      { text: 'Ceară caldă hidrofobă de conservare', inc: true }
    ]
  },
  {
    id: 5,
    name: 'Program 5 • Platinum Shield',
    badge: 'PACHET SUPREM',
    desc: 'Cel mai complet tratament automatizat disponibil în vestul țării.',
    prices: { s: 85, m: 95, l: 110, xl: 130 },
    features: [
      { text: 'Prespălare dublă chimică & înaltă presiune', inc: true },
      { text: 'Spălare perii textile SofTecs WashTec', inc: true },
      { text: 'Clătire cu apă pură osmozată (fără pete)', inc: true },
      { text: 'Dublă uscare robotizată profilată contur', inc: true },
      { text: 'Spălare intensivă jante și degresare anvelope', inc: true },
      { text: 'Spălare inferioară de înaltă presiune pe șasiu', inc: true },
      { text: 'Polish de luciu intens RainTecs', inc: true },
      { text: 'Armură nanotehnologică cu efect lotus', inc: true }
    ]
  }
];

const SPAHUB_PACKAGES = [
  {
    id: 'spahub-std',
    name: 'Curățare Interior Standard SpaHub',
    duration: '15-20 min',
    desc: 'Echipă de 2 operatori: aspirare habitaclu, degresare geamuri, curățare covorașe, ștergere praf.',
    prices: { s: 50, m: 55, l: 65, xl: 80 }
  },
  {
    id: 'spahub-premium',
    name: 'Curățare Interior Detaliată + Tratament Plastice',
    duration: '30-40 min',
    desc: 'Echipă 2-3 operatori: aspirare profundă inclusiv portbagaj, decontaminare plastice bord cu soluții antistatice mate, parfumare.',
    prices: { s: 80, m: 90, l: 105, xl: 130 },
    popular: true
  },
  {
    id: 'spahub-vip',
    name: 'Pachet VIP: Detailing Interior, Extracție & Ozon',
    duration: '2-3 ore',
    desc: 'Injecție-extracție scaune și banchetă, curățare și hidratare piele cu lanolină, sterilizare habitaclu cu generator de ozon.',
    prices: { s: 280, m: 320, l: 380, xl: 460 }
  }
];

const ALACARTE_SERVICES = [
  { name: 'Igienizare cu Ozon & Sterilizare Climatizare (15 min)', price: '50 RON', desc: 'Elimină mirosurile de tutun și mucegai din instalația A/C' },
  { name: 'Curățare & Hidratare Tapițerie Piele (per scaun)', price: '45 RON', desc: 'Balsam profesional cu filtru UV și efect mat' },
  { name: 'Curățare Tapițerie Textilă cu Injecție-Extracție (per scaun)', price: '50 RON', desc: 'Extrage petele de cafea, sucuri și murdărie veche' },
  { name: 'Decontaminare Chimică Feroasă Jante Aliaj (set 4 buc)', price: '60 RON', desc: 'Dizolvă praful de frână ars pe lacul jantelor' },
  { name: 'Tratament Hidrofob Parbriz & Geamuri Față (Rain Shield)', price: '70 RON', desc: 'Vizibilitate excelentă pe ploaie la viteze de peste 60 km/h' },
  { name: 'Recondiționare & Polimerizare Faruri Mătuite (pereche)', price: '150 RON', desc: 'Restaurare claritate optică și etanșare cu polimer lichid' },
  { name: 'Curățare Uscată Compartiment Motor cu Abur', price: '120 RON', desc: 'Fără jet de apă pe componentele electronice' },
  { name: 'Spălare Covorașe Suplimentare cu Automatul Dedicat (set)', price: '10 RON', desc: 'Spălare și stoarcere mecanică rapidă' }
];

const VEHICLE_CATEGORIES = [
  { id: 'turism', label: 'Autoturism', sub: 'Hatch / Sedan / Coupe' },
  { id: 'suv', label: 'SUV / Crossover / 4x4', sub: 'Compact & Full-size SUV' },
  { id: 'van', label: 'Dube / Microbuze', sub: 'Transport Marfă / Pasageri' }
];

const MAIN_PACKAGES = [
  {
    id: 'prog3',
    name: 'PROG 3 • RAPID WASH',
    badge: 'ZILNIC',
    prices: { turism: '35 Lei', suv: '45 Lei', van: '55 Lei' },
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
    id: 'prog2',
    name: 'PROG 2 • CURAT & PROTEJAT',
    badge: 'POPULAR',
    prices: { turism: '50 Lei', suv: '60 Lei', van: '75 Lei' },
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
    id: 'prog1',
    name: 'PROG 1 • ALL INCLUSIVE SHINE',
    badge: 'RECOMANDAT',
    prices: { turism: '65 Lei', suv: '80 Lei', van: '95 Lei' },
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

export default function PricesPage({ onOpenBooking, onOpenFacturare }) {
  const [vehicleCat, setVehicleCat] = useState('turism');
  const [selectedClass, setSelectedClass] = useState('m');

  const currentClass = CAR_CLASSES.find(c => c.id === selectedClass) || CAR_CLASSES[1];

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. ATTACHMENT 4 PRIMARY HEADER & 3 SHOWCASE CARDS */}
      <section className="px-6 max-w-7xl mx-auto mb-20 text-center">
        {/* Eyebrow badge matching Attachment 4 */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
          PACHETE SPĂLĂTORIE TUNEL & PORTAL
        </div>

        {/* Title & Subtitle matching Attachment 4 */}
        <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-3">
          TARIFE TRANSPARENTE, REZULTATE IMPECABILE
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl mx-auto mb-6">
          Alege categoria autovehiculului tău pentru a vizualiza prețurile exacte.
        </p>

        {/* Happy Hours Banner matching Attachment 4 */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl glass-panel border border-[#ff2a1a]/30 text-xs mb-8">
          <Clock className="w-4 h-4 text-[#ff2a1a] shrink-0" />
          <span className="text-zinc-200">
            <strong className="text-[#ff2a1a]">HAPPY HOURS:</strong> Luni - Vineri între <strong>08:00 - 11:00</strong> & <strong>19:00 - 22:00</strong> beneficiezi de <strong>-10 LEI reducere</strong> la spălările automate!
          </span>
        </div>

        {/* Vehicle Category Switcher matching Attachment 4 */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {VEHICLE_CATEGORIES.map((v) => (
            <button
              key={v.id}
              onClick={() => setVehicleCat(v.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                vehicleCat === v.id
                  ? 'bg-[#ff2a1a] text-white font-black shadow-[0_0_20px_rgba(255,42,26,0.5)] scale-105'
                  : 'glass-panel text-zinc-400 hover:text-white hover:border-[#ff2a1a]/40'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* 3 Main Pricing Cards matching Attachment 4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch text-left">
          {MAIN_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.highlight
                  ? 'glass-panel-red border-2 border-[#ff2a1a] shadow-[0_0_50px_rgba(255,42,26,0.22)] md:scale-105 z-10'
                  : 'glass-panel border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#ff2a1a]">
                    {pkg.name}
                  </span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider ${
                    pkg.highlight 
                      ? 'bg-[#ff2a1a] text-white shadow-md shadow-[#ff2a1a]/40' 
                      : 'bg-white/10 text-zinc-300'
                  }`}>
                    {pkg.badge}
                  </span>
                </div>

                <div className="my-6">
                  <span className="font-heading font-black text-4xl sm:text-5xl text-white">
                    {pkg.prices[vehicleCat]}
                  </span>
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
                className={`w-full py-3 rounded-full text-xs font-heading font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md ${
                  pkg.highlight
                    ? 'bg-[#ff2a1a] hover:bg-[#ff3b30] text-white shadow-[0_0_20px_rgba(255,42,26,0.6)]'
                    : 'glass-panel border border-white/15 text-white hover:border-[#ff2a1a] hover:text-[#ff2a1a]'
                }`}
              >
                <span>Alege Program</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. TUNEL WASHTEC 5-PROGRAM MATRIX */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              TEHNOLOGIE AUTOMATIZATĂ GERMANĂ
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Programe Spălătorie Tunel WashTec 32m
            </h2>
          </div>
          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-zinc-400">
            Fără programare • Timp mediu: 3-5 minute
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {TUNNEL_PROGRAMS.map(prog => {
            const price = prog.prices[selectedClass];

            return (
              <div
                key={prog.id}
                className={`rounded-3xl glass-panel p-5 flex flex-col justify-between transition-all duration-300 relative ${
                  prog.popular 
                    ? 'border-2 border-[#ff2a1a] shadow-[0_0_30px_rgba(255,42,26,0.2)] bg-[#100606]' 
                    : 'border border-white/10 hover:border-white/20'
                }`}
              >
                {prog.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#ff2a1a] text-white font-mono text-[9px] font-black uppercase tracking-wider shadow-md">
                    CEL MAI ALES
                  </div>
                )}

                <div>
                  <div className="text-[10px] font-mono text-[#ff2a1a] font-bold uppercase tracking-wider mb-1">
                    {prog.badge}
                  </div>
                  <h3 className="font-heading font-black text-lg text-white uppercase tracking-tight mb-2">
                    {prog.name.split('•')[1] || prog.name}
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed mb-4 min-h-[32px]">
                    {prog.desc}
                  </p>

                  <div className="p-3 rounded-2xl bg-black/60 border border-white/5 mb-4 text-center">
                    <span className="block text-[9px] font-mono uppercase text-zinc-400">Tarif {currentClass.label}</span>
                    <div className="flex items-baseline justify-center gap-1 mt-0.5">
                      <span className="font-heading font-black text-3xl text-[#ff2a1a]">{price}</span>
                      <span className="font-mono text-xs font-bold text-zinc-300">RON</span>
                    </div>
                  </div>

                  {/* Feature checklist */}
                  <div className="space-y-2 mb-6">
                    {prog.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] leading-snug">
                        {f.inc ? (
                          <Check className="w-3.5 h-3.5 text-[#ff2a1a] shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-zinc-600 shrink-0 mt-0.5" />
                        )}
                        <span className={f.inc ? 'text-zinc-200' : 'text-zinc-600 line-through'}>
                          {f.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className={`w-full py-2.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 ${
                    prog.popular
                      ? 'bg-[#ff2a1a] hover:bg-[#ff3b30] text-white shadow-md'
                      : 'glass-panel border border-white/15 text-white hover:border-[#ff2a1a]'
                  }`}
                >
                  <span>Alege Program</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SPAHUB INTERIOR PACKAGES */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              HALĂ CLIMATIZATĂ 600 MP • 2-3 OPERATORI
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Pachete Curățare Interioară în SpaHub
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPAHUB_PACKAGES.map(pkg => {
            const price = pkg.prices[selectedClass];

            return (
              <div
                key={pkg.id}
                className={`p-6 rounded-3xl glass-panel flex flex-col justify-between transition-all duration-300 ${
                  pkg.popular
                    ? 'border-2 border-[#ff2a1a] bg-[#100606] shadow-[0_0_30px_rgba(255,42,26,0.15)]'
                    : 'border border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#ff2a1a]" />
                      <span>{pkg.duration}</span>
                    </span>
                    {pkg.popular && (
                      <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase">
                        RECOMANDAT
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    {pkg.desc}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase mr-1">Tarif:</span>
                    <span className="font-heading font-black text-3xl text-[#ff2a1a]">{price}</span>
                    <span className="font-mono text-xs font-bold text-zinc-300">RON</span>
                    <span className="text-[10px] font-mono text-zinc-500 ml-1">/ {currentClass.label}</span>
                  </div>

                  <button
                    onClick={onOpenBooking}
                    className="w-full py-3 rounded-2xl bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,42,26,0.5)] transition-all"
                  >
                    <span>Programează în SpaHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. À-LA-CARTE SERVICES TABLE */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10">
          <div className="mb-8">
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              OPȚIUNI SUPLIMENTARE & COSMETICĂ
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Servicii À-la-Carte & Tratamente Speciale
            </h2>
          </div>

          <div className="divide-y divide-white/10">
            {ALACARTE_SERVICES.map((srv, idx) => (
              <div 
                key={idx}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/5 px-3 rounded-xl transition-colors"
              >
                <div>
                  <h4 className="font-heading font-bold text-sm text-white uppercase tracking-tight">
                    {srv.name}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {srv.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                  <span className="font-heading font-black text-base text-[#ff2a1a]">
                    {srv.price}
                  </span>
                  <button
                    onClick={onOpenBooking}
                    className="px-3 py-1.5 rounded-full glass-panel border border-white/15 text-[11px] font-mono font-bold text-zinc-300 hover:text-white hover:border-[#ff2a1a] transition-colors"
                  >
                    Adaugă
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELF SERVICE & VIP CARD SAVINGS CALLOUT */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Self Service Info */}
        <div className="p-8 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 flex items-center justify-center text-[#ff2a1a] mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
              Tarife Piste Self-Service 24/7
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Plătești exact cât consumi prin fise sau direct cu cardul bancar contactless / Card Karusel VIP.
            </p>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-zinc-300">1 Fisă / Impuls (Spumă sau Presiune)</span>
                <span className="text-[#ff2a1a] font-bold">5 RON / 2.5 min</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-zinc-300">Aspirare Industrială Puternică</span>
                <span className="text-[#ff2a1a] font-bold">5 RON / 5 min</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-zinc-300">Automat Spălat Covorașe</span>
                <span className="text-[#ff2a1a] font-bold">5 RON / 3 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* VIP Card Savings Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#150403] to-[#040507] border border-[#ff2a1a]/30 flex flex-col justify-between shadow-[0_0_30px_rgba(255,42,26,0.1)]">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-[#ff2a1a] text-white flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(255,42,26,0.5)]">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
              Economisește până la 20% cu Cardul VIP
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              La fiecare reîncărcare primești credit bonus instant. Fără fise, fără mărunțiș, direct la pistă sau la recepție.
            </p>
            <div className="p-3 rounded-2xl bg-black/60 border border-[#ff2a1a]/20 font-mono text-xs text-zinc-300 flex items-center gap-3">
              <Percent className="w-5 h-5 text-[#ff2a1a]" />
              <span>Încarci 250 RON, primești 290 RON credit disponibil.</span>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
            <Link
              to="/vip-card"
              className="text-xs font-heading font-bold text-[#ff2a1a] uppercase tracking-wider flex items-center gap-1 hover:underline"
            >
              <span>Detalii Card VIP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={onOpenFacturare}
              className="px-4 py-2 rounded-full glass-panel border border-white/20 text-xs font-mono text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#ff2a1a]" />
              <span>Factură Flote / B2B</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}
