import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  Check, 
  Droplets, 
  Sparkles, 
  Shield, 
  Disc, 
  Plus, 
  Minus,
  CheckCircle2,
  Clock,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MaskedLineReveal, EditorialReveal, CinematicImageMask } from './MotionPrimitives';

export default function ServicesSection({ onOpenBooking }) {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const services = [
    {
      id: 'foam-wash',
      idx: '01',
      title: 'Active Foam Wash',
      subtitle: 'Prespălare activă de înaltă densitate & Tunel WashTec 32m',
      desc: 'Spumă densă cu pH neutru ce desprinde particulele abrazive fără contact mecanic, urmată de spălare cu perii textile SofTecs ce protejează lacul.',
      duration: '5 MIN',
      img: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
      specs: ['Presiune jeturi: 85 Bar', 'Perii SofTecs fără zgârieturi', 'Clătire apă osmozată 100%', 'Uscare robotizată profilată']
    },
    {
      id: 'paint-correction',
      idx: '02',
      title: 'Paint Correction',
      subtitle: 'Corecție profesională a lacului în 1-3 pași cu pastă Menzerna',
      desc: 'Eliminarea pânzei de păianjen (swirls), a zgârieturilor superficiale și a oxidării. Restaurăm adâncimea culorii și oferim claritate oglindă caroseriei.',
      duration: '4-8 ORE',
      img: '/images/red_theme/Gemini_Generated_Image_ukxiquukxiquukxi.jpg',
      specs: ['Eliminare defecte 95%+', 'Măsurare ultrasonică lac', 'Mașini orbitale Rupes', 'Fără halouri sau holograme']
    },
    {
      id: 'spahub-interior',
      idx: '03',
      title: 'SpaHub Interior Cleaning',
      subtitle: 'Hală încălzită 600mp • Echipă sincronizată 2-3 operatori',
      desc: 'Aspirare meticuloasă, decontaminare plastice bord cu soluții antistatice mate, degresare geamuri și curățare covorașe cu automate dedicate.',
      duration: '20 MIN',
      img: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
      specs: ['Hală închisă praf 0%', 'Soluții profesionale Koch Chemie', 'Zonă lounge cu Wi-Fi & cafea', 'Igienizare habitaclu cu ozon']
    },
    {
      id: 'ceramic-coating',
      idx: '04',
      title: 'Ceramic Coating',
      subtitle: 'Armură protectoare din dioxid de siliciu cu duritate 9H',
      desc: 'Legătură moleculară cu lacul vopselei pentru un efect hidrofob spectaculos de respingere a apei, murdăriei, sării și razelor ultraviolete timp de 2-5 ani.',
      duration: '24 ORE',
      img: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
      specs: ['Duritate extremă 9H', 'Unghi de contact apă 115°', 'Garanție scrisă certificată', 'Rezistență chimică pH 2-12']
    },
    {
      id: 'wheel-brake',
      idx: '05',
      title: 'Interior Upholstery & Extraction',
      subtitle: 'Injecție-extracție profesională scaune, mochetă & tapițerie',
      desc: 'Curățare profundă cu soluții enzimatice și extracție cu abur cald pentru îndepărtarea petelor, bacteriilor și mirosurilor neplăcute.',
      duration: '2-3 ORE',
      img: '/images/red_theme/Gemini_Generated_Image_78jsjx78jsjx78js.jpg',
      specs: ['Soluții pH-neutre enzimatice', 'Extracție adâncă fibre', 'Igienizare abur & ozon', 'Uscare rapidă controlată']
    }
  ];

  return (
    <section id="servicii" className="py-24 bg-[#050608] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. THREE FEATURE CARDS SECTION (Matching Mockup Slice 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-24">
          {/* Left Intro Text */}
          <EditorialReveal direction="left" distance={28} className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
              EXPERIENȚĂ & MAIESTRIE
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight leading-tight mb-4">
              <MaskedLineReveal delay={0.05}>Precision Car Care</MaskedLineReveal>
              <MaskedLineReveal delay={0.16}>& Detailing</MaskedLineReveal>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
              Advanced wash technology & detailing mastery crafted for automotive perfection. De la tunelul automat de ultimă generație până la tratamente ceramice avansate.
            </p>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-xs font-mono font-bold text-[#ff2a1a] hover:underline uppercase tracking-wider"
            >
              <span>Explorează Toate Serviciile</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </EditorialReveal>

          {/* Right 3 Visual Feature Cards with Klausen-Style Masked Image Reveals */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                img: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
                alt: 'Active Foam Wash',
                tag: '01 • EXTERIOR',
                title: 'Active Foam Wash',
                delay: 0.06,
              },
              {
                img: '/images/red_theme/Gemini_Generated_Image_ukxiquukxiquukxi.jpg',
                alt: 'Paint Correction & Detailing',
                tag: '02 • PAINT & POLISH',
                title: 'Paint Correction',
                delay: 0.18,
              },
              {
                img: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
                alt: 'SpaHub Interior',
                tag: '03 • SPAHUB CABIN',
                title: 'Deep Interior Spa',
                delay: 0.3,
              },
            ].map((card) => (
              <div
                key={card.tag}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] border border-white/10 hover:border-[#ff2a1a]/50 transition-all duration-500 shadow-xl bg-black"
              >
                <CinematicImageMask direction="up" delay={card.delay} duration={0.95} className="w-full h-full">
                  <img 
                    src={card.img} 
                    alt={card.alt} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  />
                </CinematicImageMask>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                <EditorialReveal direction="up" delay={card.delay + 0.22} distance={14} className="absolute bottom-4 left-4 right-4 pointer-events-none">
                  <span className="text-[9px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
                    {card.tag}
                  </span>
                  <h4 className="font-heading font-black text-base text-white uppercase tracking-tight transition-colors duration-300 group-hover:text-[#ff2a1a]">
                    {card.title}
                  </h4>
                </EditorialReveal>
              </div>
            ))}
          </div>
        </div>

        {/* 2. BIG WALL BANNER: "DETAILING DONE RIGHT." (Opposite-Direction Editorial Split + Desktop Parallax) */}
        <div className="rounded-3xl overflow-hidden border border-white/15 mb-24 relative shadow-[0_25px_60px_rgba(0,0,0,0.9)] bg-zinc-950">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Glowing Red Neon Karusel Logo on Wall */}
            <CinematicImageMask
              direction="left"
              parallax
              parallaxStrength={7}
              duration={1.0}
              className="md:col-span-5 h-64 sm:h-80 w-full bg-black"
            >
              <img 
                src="/images/red_theme/Gemini_Generated_Image_rb53jhrb53jhrb53.jpg" 
                alt="Karusel Neon Red Studio Sign" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover filter brightness-105 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-zinc-950/80 md:block hidden pointer-events-none" />
            </CinematicImageMask>

            {/* Big Typography Banner */}
            <EditorialReveal direction="right" distance={30} delay={0.12} className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-[0.3em] block mb-2">
                OFFICIAL SLOGAN & PHILOSOPHY
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight leading-tight mb-4">
                <MaskedLineReveal delay={0.14}>
                  DETAILING <span className="text-red-gradient">DONE RIGHT.</span>
                </MaskedLineReveal>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-md leading-relaxed mb-6">
                Nu este doar o spălătorie auto. Este un ecosistem complet de îngrijire dedicat celor care își respectă vehiculul.
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={onOpenBooking}
                  className="group px-6 py-3 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] hover:-translate-y-0.5 text-white font-heading font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,42,26,0.5)] transition-all flex items-center gap-2"
                >
                  <span>PROGRAMEAZĂ ACUM</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* 3. NUMBERED SERVICES ACCORDION / LIST (Matching Mockup Slice 3) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <EditorialReveal direction="up" distance={16}>
              <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-1">
                GAMA DE SERVICII DISPONIBILE
              </span>
            </EditorialReveal>
            <h2 className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-white">
              <MaskedLineReveal delay={0.08}>Servicii Meticuloase de Îngrijire</MaskedLineReveal>
            </h2>
          </div>

          <div className="space-y-4 max-w-5xl mx-auto">
            {services.map((item, idx) => {
              const isOpen = activeAccordion === idx;

              return (
                <EditorialReveal
                  key={item.id}
                  direction="up"
                  delay={idx * 0.06}
                  distance={22}
                >
                  <div 
                    className={`rounded-2xl glass-panel transition-all duration-300 overflow-hidden border ${
                      isOpen 
                        ? 'border-[#ff2a1a] bg-[#0c0d11] shadow-[0_0_30px_rgba(255,42,26,0.15)]' 
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    {/* Header Row */}
                    <button
                      onClick={() => setActiveAccordion(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 select-none"
                    >
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span className={`font-mono text-xl sm:text-2xl font-black transition-colors duration-300 ${isOpen ? 'text-[#ff2a1a]' : 'text-zinc-500'}`}>
                          {item.idx}
                        </span>
                        <div>
                          <h4 className="font-heading font-black text-lg sm:text-xl text-white uppercase tracking-tight">
                            {item.title}
                          </h4>
                          <span className="text-xs text-zinc-400 font-normal line-clamp-1">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-zinc-300">
                          {item.duration}
                        </span>
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen ? 'bg-[#ff2a1a] border-[#ff2a1a] text-white' : 'border-white/20 text-zinc-400'
                        }`}>
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </div>
                      </div>
                    </button>

                    {/* Expandable Body */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="border-t border-white/10 px-6 py-6 bg-black/40"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                            <div className="md:col-span-7">
                              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed mb-6 font-normal">
                                {item.desc}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                                {item.specs.map((sp, i) => (
                                  <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                                    <CheckCircle2 className="w-4 h-4 text-[#ff2a1a] shrink-0" />
                                    <span>{sp}</span>
                                  </div>
                                ))}
                              </div>

                              <button
                                onClick={onOpenBooking}
                                className="group px-6 py-2.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_15px_rgba(255,42,26,0.4)] transition-all"
                              >
                                <span>PROGRAMEAZĂ ACEST SERVICIU</span>
                                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </button>
                            </div>

                            <div className="md:col-span-5 h-48 sm:h-56 rounded-xl overflow-hidden border border-white/10 bg-black">
                              <img 
                                src={item.img} 
                                alt={item.title} 
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover filter brightness-90 contrast-105"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
