import React, { useState } from 'react';
import { X, Calendar, Clock, Car, CheckCircle2 } from 'lucide-react';

export default function BookingModal({ isOpen, onClose }) {
  const [done, setDone] = useState(false);
  const [service, setService] = useState('tunel-premium');
  const [vehicle, setVehicle] = useState('turism');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-panel-red rounded-3xl p-6 sm:p-8 border border-[#ff2a1a]/30 text-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {done ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#ff2a1a]/20 border border-[#ff2a1a]/60 flex items-center justify-center text-[#ff2a1a] mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-white">Programare Înregistrată!</h3>
            <p className="text-sm text-zinc-300 max-w-sm mx-auto">
              Te așteptăm pe Calea Șagului 203 în data aleasă. Te vom contacta la {phone} pentru confirmare dacă este necesar.
            </p>
            <button
              onClick={() => { setDone(false); onClose(); }}
              className="mt-4 px-8 py-2.5 rounded-full red-button font-black text-xs uppercase"
            >
              Închide
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <img src="/images/logo-karusel.png" alt="Karusel Auto Spa" className="h-8 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(255,42,26,0.45)]" />
              </div>
              <h2 className="font-heading font-black text-2xl uppercase tracking-wide text-white mt-1">
                Programare Servicii Premium
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Serviciu Dorit</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white focus:outline-none focus:border-gold-400"
                >
                  <option value="tunel-premium">Spălătorie Tunel WashTec - Program 1 (All Inclusive)</option>
                  <option value="portal-comercial">Spălătorie Portal Vehicule Comerciale & Microbuze</option>
                  <option value="spahub-interior">Curățare Interioară SpaHub cu Operatori</option>
                  <option value="ceara-manuala">Tratament Premium cu Ceară Aplicată Manual</option>
                  <option value="quick-detailing">Quick Detailing Auto (Interior & Exterior)</option>
                  <option value="tapiterie">Curățare Profesională Tapițerie Textil & Piele</option>
                  <option value="detailing-motor">Detailing Compartiment Motor & Ozon</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Tip Vehicul</label>
                <div className="grid grid-cols-3 gap-2">
                  {['turism', 'suv', 'van'].map((v) => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setVehicle(v)}
                      className={`py-2 px-3 rounded-xl border text-center font-bold uppercase text-[11px] transition-all ${
                        vehicle === v 
                          ? 'border-gold-400 bg-gold-500/20 text-gold-300' 
                          : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/30'
                      }`}
                    >
                      {v === 'turism' ? 'Autoturism' : v === 'suv' ? 'SUV / 4x4' : 'Microbuz'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1">Data</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Ora Estimată</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white focus:outline-none focus:border-gold-400"
                  >
                    {['08:30', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1">Nume & Prenume *</label>
                  <input
                    type="text"
                    required
                    placeholder="Popescu Andrei"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Număr Telefon *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0738 749 439"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-zinc-400 hover:text-white"
                >
                  Anulează
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-wider"
                >
                  Confirmă Programarea
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
