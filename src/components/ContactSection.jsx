import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Send, 
  CheckCircle2, 
  FileText
} from 'lucide-react';
import { MaskedLineReveal, EditorialReveal, CinematicImageMask } from './MotionPrimitives';

export default function ContactSection({ onOpenFacturare }) {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'foam-wash',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#050608] relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header matching mockup slice 7 */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <EditorialReveal direction="up" distance={16}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#ff2a1a]" />
              <span>LOCAȚIE & DISPECERAT</span>
            </div>
          </EditorialReveal>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-2">
            <MaskedLineReveal delay={0.08}>Connect with Karusel Auto Spa</MaskedLineReveal>
          </h2>
          <EditorialReveal direction="up" delay={0.16} distance={14}>
            <p className="text-xs sm:text-sm text-zinc-400">
              Find us in Timișoara, Calea Șagului 203 or send us a quick inquiry below.
            </p>
          </EditorialReveal>
        </div>

        {/* Two-Column Layout matching mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Night Photo & Fast Contact Info */}
          <EditorialReveal direction="left" distance={26} className="lg:col-span-6 flex flex-col justify-between rounded-3xl overflow-hidden glass-panel border border-white/10 bg-black">
            {/* Night Exterior Photo with Masked Reveal & Restrained Desktop Parallax */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden">
              <CinematicImageMask
                direction="up"
                parallax
                parallaxStrength={6}
                duration={1.0}
                className="w-full h-full"
              >
                <img 
                  src="/images/red_theme/Gemini_Generated_Image_oshvdboshvdboshv.jpg" 
                  alt="Karusel Complex Night" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter brightness-95 contrast-105"
                />
              </CinematicImageMask>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute top-4 left-4 pointer-events-none z-10">
                <span className="px-3 py-1 rounded-full bg-black/80 border border-[#ff2a1a]/50 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-wider backdrop-blur-md">
                  CALEA ȘAGULUI 203 • TIMIȘOARA
                </span>
              </div>
            </div>

            {/* Address & Working Hours Details */}
            <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className="block font-mono text-[10px] text-zinc-400 uppercase mb-1">ADRESĂ COMPLETĂ</span>
                  <p className="text-white font-heading font-bold">
                    Calea Șagului 203, Timișoara
                  </p>
                  <p className="text-zinc-400 text-[11px] mt-0.5">
                    În incinta Autoglobus, vizavi de Dedeman / METRO
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className="block font-mono text-[10px] text-zinc-400 uppercase mb-1">PROGRAM DE LUCRU</span>
                  <p className="text-white font-heading font-bold">
                    L-V: 08:00 - 20:00
                  </p>
                  <p className="text-[#ff2a1a] font-mono text-[11px] font-bold mt-0.5">
                    SELF-SERVICE: NON-STOP 24/7
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <a
                  href="tel:+40738749439"
                  className="inline-flex items-center gap-2 text-white hover:text-[#ff2a1a] font-heading font-black text-sm uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#ff2a1a]" />
                  <span>0738 749 439</span>
                </a>

                <button
                  onClick={onOpenFacturare}
                  className="px-4 py-2 rounded-full glass-panel border border-[#ff2a1a]/40 text-xs font-mono font-bold text-[#ff2a1a] hover:bg-[#ff2a1a] hover:text-white transition-all flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>FACTURĂ FISCALĂ</span>
                </button>
              </div>
            </div>
          </EditorialReveal>

          {/* Right Column: Sleek Modern Contact Form */}
          <EditorialReveal direction="right" distance={26} delay={0.12} className="lg:col-span-6 p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mb-1">
                Trimite o Solicitare Rapidă
              </h3>
              <p className="text-xs text-zinc-400 mb-6">
                Completează formularul pentru programare, ofertă flotă sau informații detaliate.
              </p>

              {formSent ? (
                <div className="p-8 rounded-2xl bg-[#120808] border border-[#ff2a1a]/40 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#ff2a1a] mx-auto mb-3" />
                  <h4 className="font-heading font-black text-xl text-white uppercase">
                    Mesaj Trimis cu Succes!
                  </h4>
                  <p className="text-xs text-zinc-300 mt-2">
                    Te vom contacta în cel mai scurt timp posibil.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Nume Complet *</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Popescu"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="nume@exemplu.ro"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Telefon *</label>
                      <input
                        type="tel"
                        required
                        placeholder="07xx xxx xxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Serviciu Preferat</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                    >
                      <option value="foam-wash">01 Active Foam Wash (Tunel WashTec)</option>
                      <option value="paint-correction">02 Paint Correction & Polish</option>
                      <option value="spahub-interior">03 SpaHub Interior Cleaning</option>
                      <option value="ceramic-coating">04 Ceramic Coating 9H</option>
                      <option value="wheel-brake">05 Wheel & Brake Detail</option>
                      <option value="fleet">Contract Flotă B2B</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Mesaj / Detalii Vehicul</label>
                    <textarea
                      rows="3"
                      placeholder="Menționează modelul mașinii și cerințele specifice..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-[#ff2a1a] hover:bg-[#ff3b30] hover:-translate-y-0.5 text-white font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,42,26,0.5)] transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>SEND MESSAGE</span>
                  </button>
                </form>
              )}
            </div>
          </EditorialReveal>

        </div>

      </div>
    </section>
  );
}
