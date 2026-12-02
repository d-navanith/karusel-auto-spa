import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Navigation, 
  FileText, 
  Send, 
  CheckCircle2, 
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Calendar
} from 'lucide-react';

export default function ContactPage({ onOpenFacturare, onOpenBooking }) {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'general',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. HEADER */}
      <section className="px-6 max-w-7xl mx-auto mb-14 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-xs font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
          <MapPin className="w-4 h-4 text-[#ff2a1a]" />
          <span>CONTACT & LOCAȚIE OFICIALĂ</span>
        </div>
        <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-4">
          Suntem Aici Pentru Tine.
        </h1>
        <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto">
          Centrul integrat Karusel Auto Spa te așteaptă pe Calea Șagului 203 în Timișoara. Fără cozi interminabile, cu acces direct și servicii de top.
        </p>

        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-mono text-xs mt-6 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold">DESCHIS ACUM</span>
          <span className="text-zinc-500">|</span>
          <span className="text-zinc-300">Timp de intrare la tunel: ~2 minute</span>
        </div>
      </section>

      {/* 2. CONTACT CHANNELS & SCHEDULE GRID */}
      <section className="px-6 max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Telefon Direct */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 flex items-center justify-center text-[#ff2a1a] mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                DISPECERAT & RECEPȚIE
              </span>
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
                0738 749 439
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Răspundem prompt pentru programări detailing, informații pachete sau asistență la pistele de spălare.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/10">
              <a 
                href="tel:+40738749439" 
                className="text-xs font-mono font-bold text-[#ff2a1a] hover:underline flex items-center gap-1"
              >
                <span>Apelează Acum</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp Dispatch */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                CHAT WHATSAPP RAPID
              </span>
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
                Mesaj Direct
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Trimite poze cu mașina ta pentru o estimare rapidă de timp și preț la polish sau retapițare.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/10">
              <a 
                href="https://wa.me/40738749439" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-mono font-bold text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>Deschide WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Adresă & Locație */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 flex items-center justify-center text-[#ff2a1a] mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                TIMIȘOARA, ROMÂNIA
              </span>
              <h3 className="font-heading font-black text-lg text-white uppercase tracking-tight mb-2">
                Calea Șagului 203
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                În incinta parcului auto Autoglobus, vizavi de Metro și Dedeman. Coordonate: 45.75° N, 21.22° E.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/10">
              <a 
                href="https://maps.google.com/?q=Karusel+Auto+Spa+Timisoara" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-mono font-bold text-[#ff2a1a] hover:underline flex items-center gap-1"
              >
                <span>Google Maps Direct</span>
                <Navigation className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: Program Detaliat */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-white mb-4">
                <Clock className="w-5 h-5 text-[#ff2a1a]" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                PROGRAM DE LUCRU
              </span>
              <div className="space-y-1.5 text-xs font-mono">
                <div>
                  <span className="text-zinc-400 block text-[10px]">Tunel WashTec & SpaHub:</span>
                  <span className="text-white font-bold">L-V: 08:00 - 20:00</span>
                  <span className="text-zinc-400 block">S-D: 09:00 - 20:00</span>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <span className="text-zinc-400 block text-[10px]">Piste Self-Service:</span>
                  <span className="text-[#ff2a1a] font-black">NON-STOP 24/7</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE MAP & ROUTE ACCESS */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="rounded-3xl glass-panel border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          
          {/* Map Info Sidebar */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-black/60 border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-wider mb-4">
                INDICAȚII RUTIERE DE ACCES
              </div>
              <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mb-4">
                Cum Ajungi la Karusel Auto Spa
              </h3>
              
              <div className="space-y-4 text-xs text-zinc-300 leading-relaxed">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <strong className="text-white block font-heading uppercase text-xs mb-1">Dinspre Centrul Timișoarei:</strong>
                  Urmează Calea Șagului spre ieșirea din oraș. După sensul giratoriu de la Shopping City / Dedeman, intră pe banda de decelerare în incinta Autoglobus.
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <strong className="text-white block font-heading uppercase text-xs mb-1">Dinspre Centura Timișoara Sud / Șag:</strong>
                  Intră pe DN59 spre oraș, menține banda dreaptă imediat după pasajul de cale ferată.
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=Karusel+Auto+Spa+Calea+Sagului+203+Timisoara"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,42,26,0.6)] transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>
              <a
                href="https://waze.com/ul?q=Karusel+Auto+Spa+Timisoara"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full glass-panel border border-white/15 text-white font-heading font-bold text-xs uppercase tracking-wider hover:border-[#ff2a1a] transition-colors flex items-center gap-1.5"
              >
                <span>Waze</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Embed */}
          <div className="lg:col-span-7 h-96 sm:h-[480px] w-full relative bg-zinc-950">
            <iframe
              title="Karusel Auto Spa Timisoara Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2785.4579178303213!2d21.196328!3d45.719875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47455d3cf4c4c9e7%3A0xb351f0c2ef36a8e7!2sAutoglobus!5e0!3m2!1sro!2sro!4v1711800000000!5m2!1sro!2sro"
              className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-85"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* 4. RAPID MESSAGE FORM & INVOICING TRIGGER */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl glass-panel border border-white/10">
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mb-2">
            Trimite-ne un Mesaj Direct
          </h3>
          <p className="text-xs text-zinc-400 mb-6">
            Răspundem de obicei în mai puțin de 2 ore în timpul programului de lucru.
          </p>

          {formSent ? (
            <div className="p-8 rounded-2xl bg-[#150403] border border-[#ff2a1a]/40 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#ff2a1a] mx-auto mb-3" />
              <h4 className="font-heading font-black text-xl text-white uppercase">
                Mesaj Transmis cu Succes!
              </h4>
              <p className="text-xs text-zinc-300 mt-2 max-w-md mx-auto">
                Echipa Karusel a recepționat mesajul tău și te va contacta în cel mai scurt timp.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Nume Complet *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ion Popescu"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Număr de Telefon *</label>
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
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ion@exemplu.ro"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Subiect</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                  >
                    <option value="general">Informații Generale Servicii</option>
                    <option value="detailing">Programare Detailing / Polish</option>
                    <option value="flota">Contract Flotă B2B</option>
                    <option value="card">Card Karusel VIP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Mesaj / Detalii Vehicul</label>
                <textarea
                  rows="3"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Scrie-ne detalii despre mașina ta și tratamentul dorit..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-[#ff2a1a]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,42,26,0.6)] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Trimite Mesajul</span>
              </button>
            </form>
          )}
        </div>

        {/* Invoicing Callout Card */}
        <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-3xl glass-panel border border-[#ff2a1a]/30 bg-gradient-to-br from-zinc-950 to-[#150403]">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#ff2a1a] text-white flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,42,26,0.5)]">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-2">
              DECONTARE FISCALĂ PERSOANE JURIDICE
            </span>
            <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight mb-3">
              Ai spălat mașina și ai nevoie de Factură Fiscală?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
              La Karusel Auto Spa poți solicita emiterea facturii fiscale direct online. Introduci datele bonului fiscal și CUI-ul companiei, iar factura se generează conform legislației în vigoare.
            </p>
          </div>

          <button
            onClick={onOpenFacturare}
            className="w-full py-3.5 rounded-2xl glass-panel border border-[#ff2a1a] hover:bg-[#ff2a1a] hover:text-black text-[#ff2a1a] font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(255,42,26,0.2)]"
          >
            <FileText className="w-4 h-4" />
            <span>Deschide Formular Factură Fiscală</span>
          </button>
        </div>

      </section>
    </div>
  );
}
