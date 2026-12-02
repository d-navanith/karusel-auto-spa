import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Sparkles, 
  Check, 
  Zap, 
  ShieldCheck, 
  Building2, 
  TrendingUp, 
  ArrowUpRight, 
  Send, 
  CheckCircle2,
  Gift,
  FileText
} from 'lucide-react';

const TIERS = [
  {
    id: 'silver',
    name: 'SILVER VIP',
    badge: 'ACCES RAPID',
    recharge: 100,
    credit: 110,
    bonusPct: '+10%',
    desc: 'Ideal pentru șoferii care își spală mașina de 2-3 ori pe lună.',
    perks: [
      'Credit bonus 10% la fiecare reîncărcare',
      'Plată contactless direct la pistele Self-Service',
      'Acces facil la automatele de spălat covorașe',
      'Fără nevoie de fise sau bani mărunți'
    ]
  },
  {
    id: 'gold',
    name: 'GOLD VIP',
    badge: 'CEL MAI POPULAR',
    recharge: 250,
    credit: 290,
    bonusPct: '+15%',
    popular: true,
    desc: 'Alegerea optimă pentru pasionații auto și familii cu 2 mașini.',
    perks: [
      'Credit bonus 15% (40 RON gratuiți la fiecare reîncărcare)',
      'Valabil la Tunelul WashTec, Piste Self și SpaHub',
      'Prioritate la recepția din hala încălzită SpaHub',
      'Cafea de specialitate inclusă la lounge-ul Karusel',
      'Suport dedicat WhatsApp pentru programări'
    ]
  },
  {
    id: 'platinum',
    name: 'PLATINUM VIP',
    badge: 'AVANTAJ MAXIM',
    recharge: 500,
    credit: 600,
    bonusPct: '+20%',
    desc: 'Pentru flote mici, vehicule premium sau utilizatori zilnici.',
    perks: [
      'Credit bonus 20% (100 RON gratuiți la fiecare 500 RON)',
      '1 Spălare completă gratuită la fiecare 3 luni',
      '10% reducere la orice pachet de detailing sau ceramică',
      'Facturare lunară centralizată pe persoană juridică',
      'Card suplimentar gratuit pentru al doilea șofer'
    ]
  }
];

export default function VipCardPage({ onOpenFacturare }) {
  // 3D Tilt Card State
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  // Calculator State
  const [washesPerMonth, setWashesPerMonth] = useState(4);
  const [avgSpend, setAvgSpend] = useState(60);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    tier: 'gold',
    notes: ''
  });

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -12;
    const rY = ((x - centerX) / centerX) * 12;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleCardMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Calculations
  const monthlyCostStandard = washesPerMonth * avgSpend;
  const yearlyCostStandard = monthlyCostStandard * 12;
  const yearlySavings = Math.round(yearlyCostStandard * 0.16); // average 16% bonus
  const yearlyEffectiveCost = yearlyCostStandard - yearlySavings;

  const handleSubmitForm = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. HEADER & 3D HOLOGRAPHIC CARD SHOWCASE */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-xs font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
              <Gift className="w-4 h-4 text-[#ff2a1a]" />
              <span>PROGRAM OFICIAL DE FIDELIZARE</span>
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">
              Card Karusel VIP. Speli Mai Mult, Plătești Mai Puțin.
            </h1>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              Cardul Karusel este cheia ta de acces inteligent la toate facilitățile complexului: tunelul WashTec, pistele Self-Service 24/7 și hala SpaHub. Reîncarci cu bonus până la 20% la fiecare alimentare.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="p-4 rounded-2xl glass-panel border border-white/10">
                <div className="font-heading font-black text-2xl text-[#ff2a1a]">+20%</div>
                <div className="font-mono text-xs text-zinc-300 mt-1 uppercase">Bonus Maxim Credit</div>
              </div>
              <div className="p-4 rounded-2xl glass-panel border border-white/10">
                <div className="font-heading font-black text-2xl text-white">ZERO FISE</div>
                <div className="font-mono text-xs text-zinc-300 mt-1 uppercase">Contactless la Pistă</div>
              </div>
            </div>
          </div>

          {/* Right: 3D Interactive Tilt Holographic Card & Real Card Photo */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex justify-center perspective-[1000px] w-full">
              <motion.div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                animate={{ rotateX, rotateY }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full max-w-md aspect-[1.586/1] rounded-3xl p-7 flex flex-col justify-between shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_50px_rgba(255,42,26,0.35)] border-2 border-[#ff2a1a]/50 overflow-hidden cursor-pointer select-none bg-gradient-to-br from-zinc-900 via-black to-[#150403]"
              >
                {/* Holographic light reflection sheen */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${50 + rotateY * 3}% ${50 - rotateX * 3}%, rgba(255,42,26,0.8), transparent 70%)`
                  }}
                />

                {/* Card Top: Logo & Contactless */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <img 
                      src="/images/logo-karusel-white.png" 
                      alt="KARUSEL" 
                      className="h-9 w-auto filter drop-shadow-[0_0_12px_rgba(255,42,26,0.6)]" 
                    />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#ff2a1a] font-bold border-l border-white/20 pl-2">
                      VIP PASS
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#ff2a1a]">
                    <CreditCard className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Middle: Platinum Chip & Wave */}
                <div className="flex items-center justify-between z-10 my-auto">
                  <div className="w-12 h-9 rounded-lg bg-gradient-to-tr from-zinc-300 via-zinc-100 to-zinc-400 border border-zinc-400/80 shadow-md relative overflow-hidden">
                    <div className="absolute inset-0 border border-black/20 grid grid-cols-2 grid-rows-2" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400 tracking-[0.25em]">
                    RFID CONTACTLESS
                  </span>
                </div>

                {/* Card Bottom: Number & Name */}
                <div className="z-10">
                  <div className="font-mono text-sm sm:text-base tracking-[0.2em] text-white font-black drop-shadow">
                    7494 •••• •••• 2026
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                    <span>KARUSEL AUTO SPA TIMIȘOARA</span>
                    <span className="text-[#ff2a1a] font-bold">PLATINUM MEMBER</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Real Card Photography Badge matching Attachment 5 slice 7 */}
            <div className="flex items-center gap-4 p-3.5 rounded-2xl glass-panel border border-white/10 max-w-md w-full">
              <img 
                src="/images/red_theme/Gemini_Generated_Image_5d5owq5d5owq5d5o.jpg" 
                alt="Karusel VIP Card Hand"
                className="w-20 h-14 object-cover rounded-xl border border-white/15"
              />
              <div>
                <span className="text-[10px] font-mono text-[#ff2a1a] font-bold uppercase tracking-wider block">
                  CARD FIZIC PREMIUM
                </span>
                <p className="text-xs text-zinc-300 font-medium">
                  Finisaj mat catifelat, cip RFID securizat & acces instant la toate facilitățile
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. TIERED RECHARGE BONUS MATRIX */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
            NIVELURI DE REÎNCĂRCARE
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-white">
            Alege Bonusul Care Ți Se Potrivește
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map(tier => (
            <div
              key={tier.id}
              className={`rounded-3xl glass-panel p-7 flex flex-col justify-between transition-all duration-300 relative ${
                tier.popular
                  ? 'border-2 border-[#ff2a1a] bg-[#150403] shadow-[0_0_40px_rgba(255,42,26,0.2)]'
                  : 'border border-white/10'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#ff2a1a] text-white font-mono text-[9px] font-black uppercase tracking-wider shadow-md">
                  RECOMANDAT
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-heading font-black text-lg text-white uppercase tracking-tight">
                    {tier.name}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/40 text-[#ff2a1a] font-mono font-bold text-xs">
                    {tier.bonusPct} BONUS
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  {tier.desc}
                </p>

                {/* Pricing comparison */}
                <div className="p-4 rounded-2xl bg-black/60 border border-white/5 mb-6 text-center">
                  <span className="block text-[10px] font-mono uppercase text-zinc-400">Plătești {tier.recharge} RON și Primești:</span>
                  <div className="flex items-baseline justify-center gap-1.5 mt-1">
                    <span className="font-heading font-black text-3xl text-[#ff2a1a]">{tier.credit}</span>
                    <span className="font-mono text-xs font-bold text-zinc-300">RON CREDIT</span>
                  </div>
                  <span className="block text-[10px] font-mono text-emerald-400 mt-1 font-bold">
                    +{tier.credit - tier.recharge} RON credit cadou
                  </span>
                </div>

                {/* Perks checklist */}
                <div className="space-y-2.5 mb-8">
                  {tier.perks.map((p, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-[#ff2a1a] shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#solicita-card"
                className={`w-full py-3 rounded-2xl text-xs font-heading font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  tier.popular
                    ? 'bg-[#ff2a1a] hover:bg-[#ff3b30] text-white shadow-md'
                    : 'glass-panel border border-white/15 text-white hover:border-[#ff2a1a]'
                }`}
              >
                <span>Solicită Cardul {tier.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE SAVINGS CALCULATOR */}
      <section className="px-6 max-w-5xl mx-auto mb-20">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/10 relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
              SIMULATOR DE RENTABILITATE
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Cât Economisești pe An cu Cardul VIP?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Sliders */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-zinc-300 uppercase">Spălări pe lună:</span>
                  <span className="text-[#ff2a1a] font-bold text-sm">{washesPerMonth} vizite / lună</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={washesPerMonth}
                  onChange={(e) => setWashesPerMonth(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#ff2a1a]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-zinc-300 uppercase">Cost mediu per spălare:</span>
                  <span className="text-[#ff2a1a] font-bold text-sm">{avgSpend} RON</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="150"
                  step="5"
                  value={avgSpend}
                  onChange={(e) => setAvgSpend(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#ff2a1a]"
                />
              </div>
            </div>

            {/* Savings Display Board */}
            <div className="p-6 rounded-2xl bg-black/70 border border-[#ff2a1a]/30 text-center">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                ECONOMIE ANUALĂ ESTIMATĂ
              </span>
              <div className="font-heading font-black text-4xl sm:text-5xl text-[#ff2a1a] tracking-tight">
                {yearlySavings} RON
              </div>
              <p className="text-xs text-zinc-400 mt-2">
                Cost standard: {yearlyCostStandard} RON • Cu Card VIP: <strong className="text-white">{yearlyEffectiveCost} RON/an</strong>
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 text-[11px] font-mono text-emerald-400">
                Echivalentul a ~{Math.round(yearlySavings / avgSpend)} spălări complet gratuite!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FLEET & B2B PERKS */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-[#070b04] to-zinc-950 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300 uppercase tracking-widest mb-3">
              <Building2 className="w-3.5 h-3.5 text-[#ff2a1a]" />
              <span>SOLUȚII FLOTE & PERSOANE JURIDICE</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
              Ai o flotă de vehicule în Timișoara?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
              Oferim contracte personalizate pentru companii: carduri individuale pentru fiecare șofer sau număr de înmatriculare, raport detaliat lunar și factură fiscală unică cu deducere 100%.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={onOpenFacturare}
              className="px-6 py-3.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(255,42,26,0.6)] transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Solicită Ofertă Flotă B2B</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. REQUEST CARD ONLINE FORM */}
      <section id="solicita-card" className="px-6 max-w-3xl mx-auto">
        <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/15">
          <div className="text-center mb-8">
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
              Solicită Cardul Tău Karusel VIP
            </h3>
            <p className="text-xs text-zinc-400">
              Completează formularul și cardul tău va fi emis și pregătit pentru ridicare la recepția Karusel (Calea Șagului 203) sau livrat prin curier.
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-8 rounded-2xl bg-[#150403] border border-[#ff2a1a]/40 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#ff2a1a] mx-auto mb-3" />
              <h4 className="font-heading font-black text-xl text-white uppercase">
                Cerere Înregistrată cu Succes!
              </h4>
              <p className="text-xs text-zinc-300 mt-2 max-w-md mx-auto">
                Te vom contacta în cel mai scurt timp pentru confirmarea emiterii cardului VIP. Îți mulțumim că alegi Karusel Auto Spa!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">
                    Nume și Prenume *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ex: Alex Popescu"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">
                    Telefon de Contact *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="07xx xxx xxx"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">
                    Adresă de Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nume@exemplu.ro"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">
                    Nivel Card Dorit
                  </label>
                  <select
                    value={formData.tier}
                    onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  >
                    <option value="silver">Silver VIP (+10% Bonus / 100 RON)</option>
                    <option value="gold">Gold VIP (+15% Bonus / 250 RON)</option>
                    <option value="platinum">Platinum VIP (+20% Bonus / 500 RON)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">
                  Mențiuni / Număr Înmatriculare Auto
                </label>
                <textarea
                  rows="2"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="ex: TM 01 KRS - doresc ridicare din recepție"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.6)] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Trimite Solicitarea de Card</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
